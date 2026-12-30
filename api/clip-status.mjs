import { toVercel } from './_lib/netlify-adapter.mjs';
import fn from './_lib/fns/clip-status.js';
const h = (typeof fn === 'function') ? fn : fn.handler;
export default toVercel(h);
