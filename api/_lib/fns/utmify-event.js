/* Utmify Orders API — registra el pedido como 'paid' en Utmify.
   Recibe el payload guardado en el pedido (utmify_event) o del checkout (tarjeta), y lo reenvía a Utmify.
   - Tarjeta: lo llama el checkout inmediatamente (no hay fake que cancelar).
   - SPEI/transferencia: lo llama el cron spei-pixel-cron ~5 min después del comprobante (si no fue cancelado).
   Token SÓLO en env var UTMIFY_API_TOKEN. La cuenta Utmify opera en BRL → convierte MXN/ARS → BRL.
   Cotizaciones en env (ajustables): UTMIFY_MXN_PER_BRL (def 3.28), UTMIFY_ARS_PER_BRL (def 303). */
const H = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST,OPTIONS', 'Cache-Control': 'no-store' };
const j = (s, o) => ({ statusCode: s, headers: H, body: JSON.stringify(o) });

const MXN_PER_BRL = Number(process.env.UTMIFY_MXN_PER_BRL || 3.28); // 1 BRL ≈ 3.28 MXN (mid-market ago/2026)
const ARS_PER_BRL = Number(process.env.UTMIFY_ARS_PER_BRL || 303);  // 1 BRL ≈ 303 ARS (mid-market ago/2026)
const UTMIFY_ENDPOINT = 'https://api.utmify.com.br/api-credentials/orders';

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: H, body: '' };
  if (event.httpMethod !== 'POST') return j(405, { ok: false, error: 'method' });

  let body; try { body = JSON.parse(event.body || '{}'); } catch (e) { return j(400, { ok: false, error: 'json' }); }

  const token = process.env.UTMIFY_API_TOKEN;
  if (!token) { console.error('[utmify] UTMIFY_API_TOKEN no configurado'); return j(200, { ok: false, error: 'token not configured' }); }

  const { orderId, createdAt, customer, products, totalInCentavos, trackingParameters, currency, paymentMethod, isTest } = body;
  if (!orderId) return j(400, { ok: false, error: 'orderId requerido' });

  const cur = String(currency || 'MXN').toUpperCase();
  const perBrl = cur === 'ARS' ? ARS_PER_BRL : MXN_PER_BRL;
  const country = cur === 'ARS' ? 'AR' : 'MX';
  const toBrlCents = (localCents) => Math.round((Number(localCents) || 0) / perBrl);
  const nowUtc = () => new Date().toISOString().replace('T', ' ').slice(0, 19);
  const created = createdAt || nowUtc();
  const totalBrlCents = toBrlCents(totalInCentavos);

  const payload = {
    isTest: isTest === true,
    status: 'paid',
    orderId: String(orderId),
    platform: 'TikTokShop',
    paymentMethod: paymentMethod === 'credit_card' ? 'credit_card' : 'pix', // SPEI/transferencia ≈ pix en el enum de Utmify
    createdAt: created,
    approvedDate: created,
    refundedAt: null,
    customer: {
      name: (customer && customer.name) || '',
      email: (customer && customer.email) || '',
      phone: (customer && customer.phone) || '',
      country: country,
      document: '',
    },
    products: (products || []).map((p) => ({
      id: String(p.id || ''),
      name: p.name || 'Producto',
      planId: String(p.id || ''),
      planName: p.name || 'Producto',
      quantity: Number(p.quantity) || 1,
      priceInCents: toBrlCents(p.priceInCentavos),
    })),
    commission: {
      totalPriceInCents: totalBrlCents,
      gatewayFeeInCents: 0,
      userCommissionInCents: totalBrlCents,
    },
    trackingParameters: {
      sck: (trackingParameters && trackingParameters.sck) || null,
      src: (trackingParameters && trackingParameters.src) || null,
      utm_source:   (trackingParameters && trackingParameters.utm_source)   || null,
      utm_medium:   (trackingParameters && trackingParameters.utm_medium)   || null,
      utm_campaign: (trackingParameters && trackingParameters.utm_campaign) || null,
      utm_content:  (trackingParameters && trackingParameters.utm_content)  || null,
      utm_term:     (trackingParameters && trackingParameters.utm_term)     || null,
      utm_id:       (trackingParameters && trackingParameters.utm_id)       || null,
    },
  };

  try {
    const res = await fetch(UTMIFY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-token': token },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    console.log('[utmify] response:', res.status, cur, 'brlCents:', totalBrlCents, 'perBrl:', perBrl, JSON.stringify(data));
    return j(res.ok ? 200 : 502, { ok: res.ok, status: res.status, currency: cur, perBrl, totalBrlCents, utmify: data });
  } catch (err) {
    console.error('[utmify] error:', err);
    return j(502, { ok: false, error: String((err && err.message) || err) });
  }
};
