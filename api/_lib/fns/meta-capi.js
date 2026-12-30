/* Meta Conversions API — envía el evento Purchase server-side a UNO O MÁS pixeles.
   Cada pixel con su propio access token (SOLO en env vars). Solo dispara en compra BASE.
   Hashea el PII con SHA-256 y pasa fbp/fbc/IP/UA para enhanced matching (dedup con event_id). */
const https = require('https');
const crypto = require('crypto');

const API_VERSION = 'v21.0';
/* Pixel id = público (hardcoded ok). Token = secreto SOLO en env var. Para más pixeles, añade filas. */
/* 25/nov/2026 (a pedido): 2 pixeles ofertas-ar — BM DXZ 1128512716567232 (META_ACCESS_TOKEN) + BM 534634 1034605279283948 (META_ACCESS_TOKEN_2). */
const TARGETS = [
  { pixel: process.env.META_PIXEL_ID   || '1128512716567232', token: process.env.META_ACCESS_TOKEN   || '' },
  { pixel: process.env.META_PIXEL_ID_2 || '1034605279283948', token: process.env.META_ACCESS_TOKEN_2 || '' },
].filter(function (t) { return t.pixel && t.token; });

function sha256(v) { return crypto.createHash('sha256').update(String(v)).digest('hex'); }
/* em/fn/ln/zp: trim + minúsculas. */
function hashNorm(v) { const n = String(v == null ? '' : v).trim().toLowerCase(); return n ? [sha256(n)] : null; }
/* ct/st: Meta (y su pixel de browser) normaliza a [a-z0-9] SIN acentos; sin esto 'méxico' no matchea. */
function hashGeo(v) { const n = String(v == null ? '' : v).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, ''); return n ? [sha256(n)] : null; }

function postMeta(pixel, token, payload) {
  return new Promise(function (resolve) {
    const path = '/' + API_VERSION + '/' + pixel + '/events?access_token=' + encodeURIComponent(token);
    const req = https.request('https://graph.facebook.com' + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
    }, function (res) { let b = ''; res.on('data', function (c) { b += c; }); res.on('end', function () { resolve({ pixel: pixel, status: res.statusCode, body: b }); }); });
    req.on('error', function (e) { resolve({ pixel: pixel, status: 0, body: JSON.stringify({ error: e.message }) }); });
    req.write(payload); req.end();
  });
}

exports.handler = async (event) => {
  const H = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: H, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: H, body: JSON.stringify({ error: 'Method not allowed' }) };
  if (!TARGETS.length) return { statusCode: 200, headers: H, body: JSON.stringify({ skipped: 'no meta targets configured' }) };

  let d = {};
  try { d = JSON.parse(event.body || '{}'); } catch (e) { d = {}; }

  const hh = event.headers || {};
  const ua = String(d.user_agent || hh['user-agent'] || hh['User-Agent'] || '').slice(0, 500);
  const ipCands = [d.client_ip, hh['x-nf-client-connection-ip'], (hh['x-forwarded-for'] || '').split(',')[0], hh['client-ip']];
  let ip = '';
  for (let i = 0; i < ipCands.length; i++) { const v = String(ipCands[i] || '').trim(); if (v) { ip = v; break; } }

  /* Teléfono AR a E.164 (solo dígitos, sin '+'): anteponer 54 si falta (mismo criterio que e164AR de tiktok-event.js). */
  let phone = String(d.phone || '').replace(/\D/g, '');
  if (phone && phone.slice(0, 2) !== '54') phone = '54' + phone;

  const parts = String(d.name || '').trim().split(/\s+/).filter(Boolean);
  const first = d.first_name || parts[0] || '';
  const last = d.last_name || (parts.length > 1 ? parts.slice(1).join(' ') : '');

  const ud = {};
  const em = hashNorm(d.email); if (em) ud.em = em;
  if (phone) ud.ph = [sha256(phone)];
  const fn = hashNorm(first); if (fn) ud.fn = fn;
  const ln = hashNorm(last); if (ln) ud.ln = ln;
  const ct = hashGeo(d.city); if (ct) ud.ct = ct;
  const st = hashGeo(d.state); if (st) ud.st = st;
  /* CP argentino: minúsculas sin espacios/guiones (regla general de Meta). AR usa 4 dígitos — no truncar a 5 como MX. */
  const zp = hashNorm(String(d.zip || '').replace(/[\s-]/g, '')); if (zp) ud.zp = zp;
  ud.country = [sha256('ar')];
  if (ip) ud.client_ip_address = ip;
  if (ua) ud.client_user_agent = ua;
  if (d.fbp) ud.fbp = String(d.fbp);
  if (d.fbc) ud.fbc = String(d.fbc);
  if (d.external_id) ud.external_id = [String(d.external_id)];

  const evt = {
    event_name: 'Purchase',
    event_time: Math.floor(Date.now() / 1000),
    action_source: 'website',
    user_data: ud,
    custom_data: { currency: d.currency || 'ARS', value: Number(d.value) || 0 }
  };
  if (d.event_id) evt.event_id = String(d.event_id).slice(0, 100);
  if (d.event_source_url) evt.event_source_url = String(d.event_source_url).slice(0, 500);

  const bodyObj = { data: [evt] };
  if (d.test_event_code) bodyObj.test_event_code = String(d.test_event_code);
  const payload = JSON.stringify(bodyObj);

  const results = await Promise.all(TARGETS.map(function (t) { return postMeta(t.pixel, t.token, payload); }));
  results.forEach(function (r) { if (r.status >= 400) console.log('[meta-capi ERROR ' + r.status + ' pixel ' + r.pixel + ']', String(r.body).slice(0, 200)); });
  const anyOk = results.some(function (r) { return r.status >= 200 && r.status < 300; });
  return { statusCode: anyOk ? 200 : 502, headers: H, body: JSON.stringify({ sent: results.map(function (r) { return { pixel: r.pixel, status: r.status }; }) }) };
};
