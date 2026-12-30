// Adapter Netlify v1 -> Vercel. Dual-mode: suporta as DUAS assinaturas que a Vercel usa.
//  - Node (req, res): req.url é caminho RELATIVO, req.headers é objeto, corpo via stream, resposta via res.
//  - Web  (request) : request.url absoluto, Headers iteráveis, corpo via request.text(), retorna Response.
// Handlers Netlify: exports.handler = async (event) => ({statusCode, headers, body, isBase64Encoded})

function readNodeBody(req) {
  return new Promise((resolve) => {
    try {
      const chunks = [];
      req.on('data', (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)));
      req.on('end', () => resolve(Buffer.concat(chunks)));
      req.on('error', () => resolve(Buffer.alloc(0)));
    } catch (e) { resolve(Buffer.alloc(0)); }
  });
}

export function toVercel(handler) {
  return async function (reqOrRequest, maybeRes) {
    const isNode = !!(maybeRes && typeof maybeRes.end === 'function' && typeof maybeRes.setHeader === 'function');

    // ---- montar o event estilo Netlify ----
    let method = 'GET', rawUrl = '/', headers = {}, body = '';
    if (isNode) {
      const req = reqOrRequest;
      method = (req.method || 'GET').toUpperCase();
      rawUrl = req.url || '/';
      headers = req.headers || {};
      if (method !== 'GET' && method !== 'HEAD') {
        const buf = await readNodeBody(req);                 // RAW body (preserva HMAC) quando o stream está disponível
        if (buf && buf.length) body = buf.toString('utf8');
        else if (typeof req.body === 'string') body = req.body;
        else if (req.body && Buffer.isBuffer(req.body)) body = req.body.toString('utf8');
        else if (req.body && typeof req.body === 'object') body = JSON.stringify(req.body);
      }
    } else {
      const request = reqOrRequest;
      method = (request.method || 'GET').toUpperCase();
      rawUrl = request.url || '/';
      try { for (const [k, v] of request.headers) headers[String(k).toLowerCase()] = v; } catch (e) { headers = {}; }
      if (method !== 'GET' && method !== 'HEAD') {
        try { body = await request.text(); } catch (e) { body = ''; }
      }
    }

    let u;
    try { u = new URL(rawUrl, 'http://localhost'); } catch (e) { u = new URL('http://localhost/'); }
    const qsp = {};
    for (const [k, v] of u.searchParams) qsp[k] = v;

    const event = {
      httpMethod: method,
      headers,
      body,
      isBase64Encoded: false,
      queryStringParameters: qsp,
      path: u.pathname,
      rawUrl,
    };

    // ---- chamar o handler ----
    let result;
    try {
      result = await handler(event, {});
    } catch (e) {
      const msg = 'adapter handler error: ' + ((e && e.message) || e);
      if (isNode) { try { maybeRes.statusCode = 500; maybeRes.setHeader('content-type', 'text/plain'); maybeRes.setHeader('access-control-allow-origin', '*'); maybeRes.end(msg); } catch (_) {} return; }
      return new Response(msg, { status: 500, headers: { 'access-control-allow-origin': '*' } });
    }
    if (result == null) result = { statusCode: 204 };
    const status = result.statusCode || 200;
    const rh = result.headers || {};
    const noBody = (status === 204 || status === 205 || status === 304 || (status >= 100 && status < 200));

    // ---- responder ----
    if (isNode) {
      const res = maybeRes;
      try {
        res.statusCode = status;
        for (const k in rh) { try { res.setHeader(k, rh[k]); } catch (_) {} }
        if (noBody || result.body == null) { res.end(''); return; }
        if (result.isBase64Encoded) { res.end(Buffer.from(result.body, 'base64')); return; }
        res.end(typeof result.body === 'string' ? result.body : String(result.body));
      } catch (e) { try { res.end(); } catch (_) {} }
      return;
    }
    if (noBody || result.body == null) return new Response(null, { status, headers: rh });
    if (result.isBase64Encoded) return new Response(Buffer.from(result.body, 'base64'), { status, headers: rh });
    return new Response(result.body, { status, headers: rh });
  };
}
