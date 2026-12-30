/* Meta Pixel (client) — base + PageView + external_id persistente.
   O Purchase continua SERVER-SIDE (Conversions API / netlify/functions/meta-capi.js);
   aqui NAO disparamos Purchase (evita duplicar). Funcoes deste arquivo:
     (1) setar o cookie _fbp (usado como "fbp" no CAPI) -> Event Match Quality +13%
     (2) gerar/persistir um external_id de visitante (localStorage) -> +13%
     (3) PageView browser-side. */
(function () {
  var EX = '';
  try {
    EX = localStorage.getItem('meta_ext_id') || '';
    if (!EX) {
      EX = 'ex.' + Date.now().toString(36) + '.' + Math.random().toString(36).slice(2, 12);
      localStorage.setItem('meta_ext_id', EX);
    }
  } catch (e) { EX = ''; }
  window.__extId = EX;

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', '1128512716567232'); /* BM DXZ */
  fbq('init', '1034605279283948'); /* BM 534634 */
  fbq('track', 'PageView');
})();
