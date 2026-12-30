/* Stripe Payment Links → webhook
   Marca el pedido PAGADO en el panel (Supabase, fila status='pago') y dispara las conversiones
   (Meta CAPI + Utmify) para los pagos con TARJETA hechos vía link de Stripe (buy.stripe.com).

   Config en el panel de Stripe (Developers → Webhooks):
     - Endpoint: https://<tu-deploy>.vercel.app/.netlify/functions/stripe-webhook
     - Evento:   checkout.session.completed
   Env vars en Netlify:
     - STRIPE_WEBHOOK_SECRET  (obligatorio — el "Signing secret" del webhook)
     - FN_BASE                (opcional — base para llamar meta-capi/utmify; por defecto el host del request)

   El checkout envía en client_reference_id un JSON base64url con la atribución
   {r,s,o,pn,v,us,uc,um,uco,ut,fb,tt,gc}. Los datos del cliente (nombre/email/tel/dirección) y el
   monto vienen del propio session de Stripe (customer_details + amount_total).
   El event_id de Meta = session.id, para deduplicar con el Pixel del navegador en /gracias. */
const crypto = require('crypto');
const https = require('https');

const SB_URL  = 'https://pztnxxatkpjtwzbmhomb.supabase.co';
const SB_KEY  = 'sb_publishable_08nIDb4ZtuVAfOZkAhJ6VA_4KiKXTr7';
const SB_SITE = 'ttshop-arg';
const FN_BASE_ENV = (process.env.FN_BASE || '').replace(/\/$/, '');

function post(url, body, headers) {
  return new Promise((resolve) => {
    try {
      const u = new URL(url);
      const data = typeof body === 'string' ? body : JSON.stringify(body);
      const req = https.request({
        hostname: u.hostname, path: u.pathname + (u.search || ''), method: 'POST',
        headers: Object.assign({ 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }, headers || {})
      }, (res) => { let d = ''; res.on('data', c => d += c); res.on('end', () => resolve({ status: res.statusCode, body: d })); });
      req.on('error', () => resolve({ status: 0, body: '' }));
      req.write(data); req.end();
    } catch (e) { resolve({ status: 0, body: '' }); }
  });
}

function b64urlDecode(s) {
  try { s = String(s || '').replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Buffer.from(s, 'base64').toString('utf8'); }
  catch (e) { return ''; }
}

/* Verifica la firma de Stripe (Stripe-Signature: t=..,v1=..) con HMAC-SHA256 sobre `${t}.${rawBody}` */
function verifyStripeSig(rawBody, sigHeader, secret) {
  try {
    if (!sigHeader || !secret) return false;
    const parts = {};
    String(sigHeader).split(',').forEach((kv) => { const i = kv.indexOf('='); if (i > 0) parts[kv.slice(0, i).trim()] = kv.slice(i + 1).trim(); });
    const t = parts.t, v1 = parts.v1;
    if (!t || !v1) return false;
    const expected = crypto.createHmac('sha256', secret).update(t + '.' + rawBody, 'utf8').digest('hex');
    const a = Buffer.from(expected, 'utf8'), b = Buffer.from(v1, 'utf8');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch (e) { return false; }
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method not allowed' };

  /* base para llamar funciones hermanas (meta-capi/utmify): FN_BASE si está, si no el propio
     host del request → agnóstico de cuenta/dominio, sin URL hardcodeada. */
  const FN_BASE = FN_BASE_ENV || ('https://' + ((event.headers && (event.headers['x-forwarded-host'] || event.headers['host'])) || ''));

  /* Acepta firmas de VARIAS cuentas Stripe (cada cuenta = su propio signing secret del webhook):
       STRIPE_WEBHOOK_SECRET        → cuenta principal 51UOfsW (tenis, bici, casa-perro, etc.)
       STRIPE_WEBHOOK_SECRET_KAIRO  → cuenta Kairo Academy (SOFÁ, oct/2026, links buy.stripe.com/...0sU0x)
     El resto de la función es agnóstico de cuenta (lee el session + client_reference_id). */
  const secrets = [process.env.STRIPE_WEBHOOK_SECRET, process.env.STRIPE_WEBHOOK_SECRET_KAIRO].filter(Boolean);
  const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '');
  const sig = (event.headers && (event.headers['stripe-signature'] || event.headers['Stripe-Signature'])) || '';
  if (!secrets.length || !secrets.some(function (sec) { return verifyStripeSig(raw, sig, sec); })) return { statusCode: 400, body: 'invalid signature' };

  let evt = {};
  try { evt = JSON.parse(raw); } catch (e) { return { statusCode: 400, body: 'bad json' }; }

  /* Solo nos interesa el checkout completado y pagado */
  if (evt.type !== 'checkout.session.completed') return { statusCode: 200, body: 'ignored' };
  const s = (evt.data && evt.data.object) || {};
  if (s.payment_status && s.payment_status !== 'paid') return { statusCode: 200, body: 'not paid' };

  /* Atribución desde client_reference_id (base64url JSON) */
  let ref = {};
  try { ref = JSON.parse(b64urlDecode(s.client_reference_id)) || {}; } catch (e) { ref = {}; }

  const cd = s.customer_details || {};
  const addr = cd.address || {};
  const total = (typeof s.amount_total === 'number') ? (s.amount_total / 100) : (Number(ref.v) || 0);
  const sid = String(s.id || ref.r || ('stripe-' + Date.now()));
  const name = cd.name || '';
  const email = cd.email || '';
  const phone = cd.phone || '';
  const producto = ref.pn || ref.s || 'Pago con tarjeta (Stripe)';

  /* 1) Panel (Supabase): fila status='pago' — igual que el flujo Clip (attempt_number la distingue) */
  await post(SB_URL + '/rest/v1/orders', {
    site: SB_SITE, status: 'pago',
    nombre: name || null, telefono: phone || null, email: email || null,
    direccion: addr.line1 || null, ciudad: addr.city || null, estado: addr.state || null, codigo_postal: addr.postal_code || null,
    metodo_pago: 'card', producto: producto, slug: ref.s || null,
    total: Number(total) || 0, attempt_number: 'stripe-pago',
    utm_source: ref.us || null, utm_medium: ref.um || null, utm_campaign: ref.uc || null,
    utm_content: ref.uco || null, utm_term: ref.ut || null,
    ttclid: ref.tt || null, fbclid: ref.fb || null, gclid: ref.gc || null,
    referrer: null, landing_url: 'stripe:' + sid
  }, { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, Prefer: 'return=minimal' });

  /* 2) Meta CAPI Purchase (event_id = session.id → dedup con el Pixel del navegador en /gracias) */
  const fbc = ref.fb ? ('fb.1.' + Date.now() + '.' + ref.fb) : '';
  await post(FN_BASE + '/.netlify/functions/meta-capi', {
    event_id: sid, event_source_url: FN_BASE + '/gracias/', value: Number(total) || 0, currency: 'ARS',
    email: email, phone: phone, name: name, city: addr.city || '', state: addr.state || '', zip: addr.postal_code || '',
    fbc: fbc, user_agent: (event.headers && (event.headers['user-agent'] || event.headers['User-Agent'])) || ''
  });

  /* 3) Utmify: pedido 'paid' (orderId = session.id → dedup) */
  await post(FN_BASE + '/.netlify/functions/utmify-event', {
    orderId: sid, createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
    currency: 'ARS', paymentMethod: 'credit_card',
    customer: { name: name, email: email, phone: phone },
    products: [{ id: String(ref.s || ''), name: producto, quantity: 1, priceInCentavos: Math.round((Number(total) || 0) * 100) }],
    totalInCentavos: Math.round((Number(total) || 0) * 100),
    trackingParameters: { utm_source: ref.us || null, utm_medium: ref.um || null, utm_campaign: ref.uc || null, utm_content: ref.uco || null, utm_term: ref.ut || null }
  });

  return { statusCode: 200, body: JSON.stringify({ ok: true, sid: sid }) };
};
