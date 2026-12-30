function getUrlWithUtm(url) {
  if (typeof window === 'undefined') return url;
  var params = window.location.search;
  if (!params) return url;
  var separator = url.indexOf('?') !== -1 ? '&' : '?';
  return url + separator + params.substring(1);
}
