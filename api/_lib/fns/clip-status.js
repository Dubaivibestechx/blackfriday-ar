/* Clip — consulta el estado real de un pago (GET /payments/{id}).
   Se usa tras el challenge 3DS para saber si aprobó (AP-PAI01) o fue rechazado. */
const https = require('https');

function clipGet(path) {
  return new Promise((resolve) => {
    const apiKey = process.env.CLIP_API_KEY || '';
    const secret = process.env.CLIP_SECRET_KEY || '';
    const auth = 'Basic ' + Buffer.from(apiKey + ':' + secret).toString('base64');
    const req = https.request('https://api.payclip.com' + path, {
      method: 'GET',
      headers: { 'Authorization': auth, 'Accept': 'application/json' }
    }, (res) => {
      let d = '';
      res.on('data', (c) => d += c);
      res.on('end', () => resolve({ status: res.statusCode, body: d }));
    });
    req.on('error', (e) => resolve({ status: 0, body: JSON.stringify({ error: e.message }) }));
    req.end();
  });
}

exports.handler = async (event) => {
  const H = { 'Content-Type': 'application/json' };
  if (!process.env.CLIP_API_KEY || !process.env.CLIP_SECRET_KEY) return { statusCode: 500, headers: H, body: JSON.stringify({ error: 'Missing Clip credentials' }) };
  const id = (event.queryStringParameters || {}).id;
  if (!id || !/^[\w-]{6,64}$/.test(id)) return { statusCode: 400, headers: H, body: JSON.stringify({ error: 'valid id required' }) };
  const r = await clipGet('/payments/' + encodeURIComponent(id));
  return { statusCode: r.status === 0 ? 502 : r.status, headers: H, body: r.body };
};
