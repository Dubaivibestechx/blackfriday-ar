// Netlify Function (v2, ESM) — crea un PaymentIntent en Stripe para el checkout del ttshop-arg.
// Cobro EN EL PROPIO CHECKOUT (Payment Element), sin redirect. Cargo en ARS.
// La clave SECRETA vive solo aquí (env STRIPE_SECRET_KEY), NUNCA en el navegador.
// Sin dependencias npm: usa la API REST de Stripe vía fetch.
//
// Endpoint: /.netlify/functions/create-payment-intent
// Requisito: Netlify → Environment variables → STRIPE_SECRET_KEY = sk_live_...
//
// El monto es AUTORITATIVO del servidor: el cliente manda slug + offer y el servidor
// resuelve el precio de esta tabla. El cliente NUNCA manda el precio.

// Precios en CENTAVOS de ARS (peso × 100). Solo productos con tarjeta habilitada.
const PRICES = {
  'sofa-plegable-kivenjaja': { '1': 1790000, '2': 2790000, '3': 3790000 }, // $17.900 / $27.900 / $37.900
  'mesa-plegable-fold':      { '1': 2990000, '2': 4990000, '3': 7490000 }, // $29.900 / $49.900 / $74.900
};
const CURRENCY = 'ars';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
function meta(v) { return String(v == null ? '' : v).slice(0, 500); }
function cryptoRandom() { try { return crypto.randomUUID(); } catch { return 'k_' + Date.now() + '_' + Math.random().toString(36).slice(2); } }

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return json({ error: 'Falta STRIPE_SECRET_KEY en el servidor' }, 500);

  let d = {};
  try { d = await req.json(); } catch { d = {}; }

  // Monto AUTORITATIVO: tabla de precios por slug + offer (nunca del cliente).
  const slug = meta(d.slug);
  const offer = String(d.offer == null ? '' : d.offer).trim();
  const bySlug = PRICES[slug];
  const amount = bySlug ? (bySlug[offer] || bySlug['1']) : null;
  if (!amount) return json({ error: 'Producto no disponible para pago con tarjeta.' }, 400);

  const PRODUCT = meta(d.producto || slug || 'Pedido Black Friday Arg');

  const p = new URLSearchParams();
  p.append('amount', String(amount));
  p.append('currency', CURRENCY);
  // Dynamic payment methods (nuevo modelo Stripe): métodos gestionados en el Dashboard.
  // allow_redirects=never excluye métodos con redirect → queda tarjeta (3DS inline, sin salir de la página).
  p.append('automatic_payment_methods[enabled]', 'true');
  p.append('automatic_payment_methods[allow_redirects]', 'never');
  p.append('description', PRODUCT + (d.color ? ' · ' + d.color : ''));
  if (d.email) p.append('receipt_email', String(d.email).slice(0, 200));
  p.append('metadata[producto]', PRODUCT);
  p.append('metadata[slug]', slug);
  p.append('metadata[offer]', meta(offer));
  p.append('metadata[color]', meta(d.color));
  p.append('metadata[nombre]', meta(d.nombre));
  p.append('metadata[telefono]', meta(d.telefono));
  p.append('metadata[direccion]', meta(d.direccion));
  p.append('metadata[ciudad]', meta(d.ciudad));
  p.append('metadata[estado]', meta(d.estado));
  p.append('metadata[codigo_postal]', meta(d.codigoPostal));
  if (d.extRef) p.append('metadata[ext_ref]', meta(d.extRef));
  if (d.utm_source) p.append('metadata[utm_source]', meta(d.utm_source));
  if (d.utm_campaign) p.append('metadata[utm_campaign]', meta(d.utm_campaign));

  let res, pi;
  try {
    res = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + secret,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Idempotency-Key': (d.idempotencyKey || cryptoRandom()),
      },
      body: p.toString(),
    });
    pi = await res.json();
  } catch (e) {
    return json({ error: 'No se pudo contactar con Stripe' }, 502);
  }

  if (!res.ok) {
    return json({ error: (pi && pi.error && pi.error.message) || 'Error de Stripe' }, res.status);
  }

  return json({ clientSecret: pi.client_secret, amount, currency: CURRENCY });
};
