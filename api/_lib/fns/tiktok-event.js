// TikTok Events API 2.0 (server-side) — envía CompletePayment (Purchase) a los pixels de TikTok.
// SOLO compra BASE (tarjeta + transferencia), no upsells. Igual que meta-capi. NUNCA desde el browser.
// Pixel ID = público (fallback hardcodeado). Access Token = SECRETO, SOLO en env var.
// Soporta MÚLTIPLES pixels: cada pixel va con SU propio access token (cada uno de su cuenta/BC).
//   env: TIKTOK_ACCESS_TOKEN (pixel 1) · TIKTOK_ACCESS_TOKEN_2 (pixel 2) · TIKTOK_ACCESS_TOKEN_3 (pixel 3)   [obligatorios para enviar]
//        TIKTOK_PIXEL_CODE / TIKTOK_PIXEL_CODE_2 / TIKTOK_PIXEL_CODE_3  (opcional, override del ID público)
// PII (email/phone/external_id) hasheado SHA-256. ttclid/ttp NO se hashean (matching de clic).
const crypto = require('crypto');

// Lista de pixels server-side. Cada entrada = { pixel público, token secreto de ESE pixel }.
const PIXELS = [
  { pixel: process.env.TIKTOK_PIXEL_CODE   || 'DBDSC53C77UFNF30H3Q0', token: process.env.TIKTOK_ACCESS_TOKEN },
  { pixel: process.env.TIKTOK_PIXEL_CODE_2 || 'D8LL40JC77U12CTGT9EG', token: process.env.TIKTOK_ACCESS_TOKEN_2 },
  { pixel: process.env.TIKTOK_PIXEL_CODE_3 || 'DCBG2KRC77UFGDHDNPOG', token: process.env.TIKTOK_ACCESS_TOKEN_3 },
];
const ENDPOINT = 'https://business-api.tiktok.com/open_api/v1.3/event/track/';

const sha256 = (v) => {
  const n = String(v == null ? '' : v).trim().toLowerCase();
  return n ? crypto.createHash('sha256').update(n).digest('hex') : undefined;
};
// Teléfono a E.164 antes de hashear (AR = +54). TikTok exige formato internacional.
function e164AR(v) {
  let d = String(v == null ? '' : v).replace(/\D/g, '');
  if (!d) return '';
  if (d.slice(0, 2) !== '54') d = '54' + d;
  return '+' + d;
}

// --- Catálogo TikTok (DPA): el content_id DEBE ser un Product ID (OuterID) que EXISTA en el catálogo
// del PRODUCTO comprado, si no el match es 0%. Hay VARIOS catálogos en el MISMO pixel (1 por producto),
// cada uno con sus UUIDs filler. Elegimos el catálogo por el slug del pedido (el slug NO se envía; solo
// decide de qué catálogo sale el UUID). Dentro del catálogo, UUID por hash del pedido (estable, mismo
// pedido -> mismo UUID). Producto sin catálogo -> manda el slug crudo (no matchea nada, es lo correcto).
// Mapa { claveCatalogo: [uuids] } en tiktok-catalogs.json. Re-exportar si se regeneran (AdsPower perfil 7821).
let CATALOGS = {};
try { CATALOGS = require('./tiktok-catalogs.json') || {}; } catch (e) { CATALOGS = {}; }
// Palabra en el slug -> catálogo (lo define el anunciante). Primera regla que matchea gana.
const SLUG_RULES = [
  { cat: 'patin',   kw: ['patin'] },                                             // patin + patinete
  { cat: 'SOFA',    kw: ['sofa'] },
  { cat: 'COCINA',  kw: ['bateria', 'ollas', 'cocina'] },
  { cat: 'TALADRO', kw: ['taladro', 'motosierra', 'compresor', 'hidrolavadora', 'total'] },
  { cat: 'mesita',  kw: ['mesa', 'silla'] },
];
function catListFor(slug) {
  const s = String(slug || '').toLowerCase();
  for (const r of SLUG_RULES) {
    if (r.kw.some((k) => s.includes(k))) {
      const list = CATALOGS[r.cat];
      if (Array.isArray(list) && list.length) return list;
    }
  }
  return null;                                           // producto sin catálogo
}
function catalogId(slug, eventId, fallback) {
  const list = catListFor(slug);
  if (!list || !list.length) return fallback;            // sin catálogo -> slug crudo
  const s = String(eventId || '') || String(fallback || '');
  let h = 2166136261;                                    // FNV-1a 32-bit (mismo pedido -> mismo UUID)
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return list[(h >>> 0) % list.length];
}
const CATALOG_COUNT = Object.keys(CATALOGS).reduce((n, k) => n + ((CATALOGS[k] || []).length), 0);

exports.handler = async (event) => {
  const CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Content-Type': 'application/json',
  };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: CORS, body: '' };

  // Pixels con token presente = los que efectivamente envían.
  const active = PIXELS.filter((p) => p.pixel && p.token);
  const status = PIXELS.map((p) => ({ pixel: p.pixel, hasToken: !!p.token }));

  // GET = health-check (no expone tokens, solo si están presentes). Útil para verificar el deploy.
  if (event.httpMethod === 'GET') {
    return { statusCode: 200, headers: CORS, body: JSON.stringify({ ok: true, pixels: status, catalogs: Object.keys(CATALOGS).reduce((o, k) => { o[k] = (CATALOGS[k] || []).length; return o; }, {}), catalog_ids: CATALOG_COUNT }) };
  }
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: CORS, body: JSON.stringify({ error: 'Method not allowed' }) };

  if (!active.length) {
    // Sin ningún token aún: no rompe el funil, solo no envía.
    return { statusCode: 200, headers: CORS, body: JSON.stringify({ ok: false, skipped: 'missing_env', pixels: status }) };
  }

  let b = {};
  try { b = JSON.parse(event.body || '{}'); } catch (e) {}

  const h = event.headers || {};
  const ip = String(h['x-nf-client-connection-ip'] || (h['x-forwarded-for'] || '').split(',')[0] || '').trim() || undefined;
  const ua = String(b.user_agent || h['user-agent'] || '').slice(0, 500) || undefined;

  const value = Number(b.value) || 0;
  const currency = b.currency || 'ARS';
  const eventId = b.event_id || ('ttk-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8));

  const user = {};
  if (ip) user.ip = ip;
  if (ua) user.user_agent = ua;
  const em = sha256(b.email); if (em) user.email = em;
  const ph = b.phone ? sha256(e164AR(b.phone)) : undefined; if (ph) user.phone = ph;
  const ex = sha256(b.external_id); if (ex) user.external_id = ex;
  if (b.ttclid) user.ttclid = String(b.ttclid);   // TikTok click id (sin hashear)
  if (b.ttp) user.ttp = String(b.ttp);             // cookie _ttp del pixel (sin hashear)

  const rawId = b.content_id || b.slug || 'pedido';   // slug del producto (= order.slug)
  const contents = [{
    // content_id = UUID del catálogo DEL PRODUCTO (rotado por pedido); sin catálogo -> slug crudo.
    content_id: String(catalogId(rawId, eventId, rawId)),
    content_type: 'product',
    content_name: String(b.content_name || b.producto || 'Pedido Black Friday Arg'),
    quantity: 1,
    price: value,
  }];

  // Mismo event (incl. event_id) para los 2 pixels; cambia solo event_source_id + Access-Token por pixel.
  const data = [{
    event: b.event || 'CompletePayment',
    event_time: Math.floor(Date.now() / 1000),
    event_id: eventId,
    user,
    properties: { currency, value, content_type: 'product', contents },
    page: { url: b.url || h.referer || h.referrer || '' },
  }];

  const results = await Promise.all(active.map(async (p) => {
    const payload = { event_source: 'web', event_source_id: p.pixel, data };
    if (b.test_event_code) payload.test_event_code = String(b.test_event_code);
    try {
      const resp = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Access-Token': p.token, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const out = await resp.json().catch(() => ({}));
      if (!out || out.code !== 0) console.log('[tiktok-event]', p.pixel, JSON.stringify(out).slice(0, 300));
      return { pixel: p.pixel, ok: !!(out && out.code === 0), tiktok: out };
    } catch (e) {
      return { pixel: p.pixel, ok: false, error: String(e) };
    }
  }));

  return { statusCode: 200, headers: CORS, body: JSON.stringify({ ok: results.some((r) => r.ok), event_id: eventId, results }) };
};
