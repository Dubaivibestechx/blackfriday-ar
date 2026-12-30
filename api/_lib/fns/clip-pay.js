/* Clip Checkout Transparente — crea el cobro con el card token (server-side).
   Secret solo en env vars (CLIP_API_KEY / CLIP_SECRET_KEY). Maximiza aprobación:
   envía datos del titular + address (AVS), prevention_data (antifraude), installments (MSI),
   description genérica, y NO usa binary_mode (permite el flujo 3DS en vez de rechazar). */
const CLIP_FN_REV = 'rev-20260731f'; /* bump para forzar cold-start de la Lambda (refresca env vars) */
const https = require('https');

function clipRequest(path, method, bodyObj) {
  return new Promise((resolve) => {
    const body = bodyObj ? JSON.stringify(bodyObj) : '';
    const apiKey = process.env.CLIP_API_KEY || '';
    const secret = process.env.CLIP_SECRET_KEY || '';
    const auth = 'Basic ' + Buffer.from(apiKey + ':' + secret).toString('base64');
    const req = https.request('https://api.payclip.com' + path, {
      method: method,
      headers: {
        'Authorization': auth,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    }, (res) => {
      let d = '';
      res.on('data', (c) => d += c);
      res.on('end', () => resolve({ status: res.statusCode, body: d }));
    });
    req.on('error', (e) => resolve({ status: 0, body: JSON.stringify({ error: e.message }) }));
    if (body) req.write(body);
    req.end();
  });
}

function s(v, max) { return String(v == null ? '' : v).trim().slice(0, max || 255); }

/* Número exterior: corta lo que venga tras un marcador de interior (int/depto/piso...)
   y toma el ÚLTIMO grupo numérico, conservando sufijos tipo "45-A".
   "Av. 5 de Mayo 123" -> 123 | "Juárez 45-A" -> 45-A | "Insurgentes 1602 Piso 4" -> 1602 */
function exteriorNumber(street) {
  const head = String(street || '').split(/\b(?:int\.?|interior|depto\.?|dpto\.?|departamento|piso|casa|edif\.?|edificio|mz\.?|manzana|lote|lt\.?)\b/i)[0];
  const m = head.match(/\d+[A-Za-z]?(?:\s*-\s*[A-Za-z0-9]+)?/g);
  return m && m.length ? m[m.length - 1].replace(/\s+/g, '').slice(0, 10) : '';
}

/* Clip SOLO acepta IPv4 en location.ip; validamos formato + octetos 0–255. */
function isIPv4(v) {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(String(v == null ? '' : v).trim());
  return !!m && m.slice(1).every(function (o) { return Number(o) <= 255; });
}

exports.handler = async (event) => {
  const H = { 'Content-Type': 'application/json' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: H, body: JSON.stringify({ error: 'Method not allowed' }) };
  if (!process.env.CLIP_API_KEY || !process.env.CLIP_SECRET_KEY) return { statusCode: 500, headers: H, body: JSON.stringify({ error: 'Missing Clip credentials' }) };

  let data = {};
  try { data = JSON.parse(event.body || '{}'); } catch (e) { data = {}; }

  const token = data.token;
  const amount = Number(data.amount);
  if (!token || !amount || amount <= 0) return { statusCode: 400, headers: H, body: JSON.stringify({ error: 'token and amount required' }) };

  const payload = {
    amount: Math.round(amount * 100) / 100,
    currency: 'ARS',
    description: 'Compra en linea',                 /* genérico: sin producto ni tienda */
    payment_method: { token: token },
    customer: {
      email: s(data.email, 120) || 'cliente@ttkshopmx.online',
      phone: (s(data.phone, 20).replace(/\D/g, '').slice(-10)) || '5555555555'
    }
    /* binary_mode omitido a propósito (=false): permite el flujo 3DS en vez de rechazar */
  };

  /* referencia interna de conciliación (solo - y _, máx 36) */
  if (data.external_reference) {
    const ref = s(data.external_reference, 60).replace(/[^\w-]/g, '').slice(0, 36);
    if (ref) payload.external_reference = ref;
  }

  /* datos del titular (refuerzan aprobación) */
  if (data.first_name) payload.customer.first_name = s(data.first_name, 60);
  if (data.last_name) payload.customer.last_name = s(data.last_name, 60);

  /* identificación oficial del comprador (INE/CURP) — refuerza aprobación/antifraude.
     OJO: la subclave del número es `id` (NO `number`). Tipos válidos (casing exacto): INE, CURP, pasaporte. */
  if (data.id_number) {
    const idNum = s(data.id_number, 30).replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    const idTypeRaw = s(data.id_type, 12).toUpperCase();
    const idType = idTypeRaw === 'INE' ? 'INE' : (idTypeRaw === 'PASAPORTE' ? 'pasaporte' : 'CURP');
    if (idNum) payload.customer.identification = { id: idNum, type: idType };
  }

  /* address / AVS (postal_code + exterior_number = mayor impacto; AMEX exige postal_code+street+exterior_number).
     OJO: el REQUEST usa exterior_number/interior_number; la RESPONSE los devuelve como
     external_number/internal_number. Hay que mandar la grafía del REQUEST o Clip descarta el dato.
     'colony' NO es campo de customer.address en el request: va en metadata.*_address. */
  const street = s(data.street, 120);
  const postalCode = s(data.postal_code, 20).replace(/\D/g, '').slice(0, 5);  /* "CP 06700" -> "06700" */
  const extNum = exteriorNumber(street);
  const address = {};
  if (postalCode) address.postal_code = postalCode;
  if (street) {
    address.street = street;
    if (extNum) address.exterior_number = extNum;
  }
  if (data.city) address.city = s(data.city, 80);
  if (data.state) address.state = s(data.state, 80);
  if (Object.keys(address).length) { address.country = 'Argentina'; payload.customer.address = address; }

  /* prevention_data (antifraude: device fingerprint del comprador) */
  const hh = event.headers || {};
  const pd = {};
  if (data.session_id) pd.session_id = s(data.session_id, 100);
  const ua = s(data.user_agent, 400) || s(hh['user-agent'] || hh['User-Agent'] || '', 400);
  if (ua) pd.user_agent = ua;
  if (Object.keys(pd).length) payload.prevention_data = pd;

  /* Enriquecimiento antifraude (location.ip + metadata), documentado por Clip en la guía de
     prevención. Va con red de seguridad: si provoca CL2200, se reintenta sin él (ver abajo),
     porque el enriquecimiento suma poco pero perder la venta cuesta todo. */
  const ENRICH_LOCATION = true;
  const ENRICH_METADATA = true;

  if (ENRICH_LOCATION) {
    /* Clip SOLO acepta IPv4. El tráfico móvil (anuncios) suele llegar por IPv6, que Clip
       rechaza con "location.ip is invalid" → CL2200. Preferimos la IPv4 real del cliente
       (obtenida en el navegador y enviada como client_ip); si no, la de Netlify pero solo si
       es IPv4. Nunca enviamos IPv6 ni un valor inválido. */
    const cand = [data.client_ip, hh['x-nf-client-connection-ip'], (hh['x-forwarded-for'] || '').split(',')[0], hh['client-ip']];
    let ipv4 = '';
    for (let i = 0; i < cand.length; i++) { const v = String(cand[i] || '').trim(); if (isIPv4(v)) { ipv4 = v; break; } }
    if (ipv4) payload.location = { ip: ipv4 };
  }
  if (ENRICH_METADATA) {
    const addr = {};
    if (postalCode) addr.postal_code = postalCode;
    if (street) { addr.street = street; if (extNum) addr.exterior_number = extNum; }
    if (data.colony) addr.colony = s(data.colony, 120);
    if (data.city) addr.city = s(data.city, 80);
    if (data.state) addr.state = s(data.state, 80);
    if (Object.keys(addr).length) addr.country = 'Argentina';
    const _wh = hh['x-forwarded-host'] || hh['host'] || '';
    const metadata = _wh ? { website: 'https://' + _wh } : {};
    if (Object.keys(addr).length) { metadata.billing_address = addr; metadata.shipping_address = Object.assign({}, addr); }
    payload.metadata = metadata;
  }

  /* MSI (meses sin intereses) — cuenta acepta hasta 6 */
  const inst = Number(data.installments);
  if (inst && [3, 6].indexOf(inst) !== -1) payload.installments = inst;

  let r = await clipRequest('/payments', 'POST', payload);

  /* Red de seguridad: si el enriquecimiento rompe la validación (CL2200), reintenta UNA vez
     con el payload mínimo conocido-bueno. Un 400 de validación no crea cobro ni consume el
     token, así que no hay riesgo de cobro doble. Mejor cobrar sin metadata que perder la venta. */
  if ((ENRICH_LOCATION || ENRICH_METADATA) && r.status >= 400 && /CL2200/.test(r.body || '')) {
    console.log('[clip-pay] CL2200 con enrichment -> reintento sin location/metadata |', String(r.body).slice(0, 300));
    delete payload.location;
    delete payload.metadata;
    r = await clipRequest('/payments', 'POST', payload);
  }

  /* Diagnóstico: Clip manda el campo culpable en 'detail' — sin esto se vuela a ciegas. */
  if (r.status >= 400) {
    let det = r.body;
    try { const e = JSON.parse(r.body); det = JSON.stringify({ code: e.error_code, message: e.message, detail: e.detail }); } catch (x) {}
    console.log('[clip-pay ERROR ' + r.status + ']', det, '| payload keys:', JSON.stringify(Object.keys(payload)), '| address:', JSON.stringify(payload.customer && payload.customer.address || null), '| installments:', String(payload.installments));
  }
  return { statusCode: r.status === 0 ? 502 : r.status, headers: H, body: r.body };
};
