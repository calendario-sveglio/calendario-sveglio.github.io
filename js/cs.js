/* Calendario sveglio · codice comune */
var CS = (function () {
  var API = 'https://script.google.com/macros/s/AKfycbyVrY3-h4ZTisO63cJNrVFAp80yTznoG0GS2knP4ylUVb8NPR9e-xhCL2688zLkVcJz/exec';
  var CARTE = {"1": "xbk5tykesa", "2": "td8qszh46q", "3": "cs65ncrucf", "4": "q6qm2atkfh", "5": "qm46mak2db", "6": "v49q2jqgen", "7": "eqkjdx94sh", "8": "k3sqzpe8wv", "9": "f73qyu6tw2", "10": "r7tdxm2qha", "11": "h5vncw9ezu", "12": "x62e8w32bq", "13": "8j2ebmd6e8", "14": "8jaa5d5bhe", "15": "f8uq4u4sck", "16": "fps6zhk85z", "17": "w3xggwtnxh", "18": "phbayb8vky", "19": "", "20": "ge7rkke7r7", "21": "7qu7b7mndr", "22": "33empthmyv", "23": "bqjcqzdzzv", "24": "vu33g3r32t"};
  var NOMI = { filippo: 'Filippo', flavia: 'Flavia', valentina: 'Valentina' };
  function chi() {
    var q = new URLSearchParams(location.search).get('chi');
    if (q === 'nessuno') { try { localStorage.removeItem('calendario_chi'); } catch (e) {} return ''; }
    if (q && NOMI[q]) { try { localStorage.setItem('calendario_chi', q); } catch (e) {} return q; }
    try { return localStorage.getItem('calendario_chi') || ''; } catch (e) { return ''; }
  }
  function dev() {
    try { var d = localStorage.getItem('calendario_dev'); if (!d) { d = Math.random().toString(36).slice(2, 8); localStorage.setItem('calendario_dev', d); } return d; } catch (e) { return 'x'; }
  }
  function api(params, timeout) {
    var u = API + '?' + new URLSearchParams(params).toString() + '&_=' + Date.now();
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { ctl && ctl.abort(); }, timeout || 15000);
    return fetch(u, ctl ? { signal: ctl.signal } : {}).then(function (r) { clearTimeout(t); return r.json(); });
  }
  function carta(n) { return CARTE[n] ? '/carte/' + CARTE[n] + '.jpg' : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(x) { return x < 10 ? '0' + x : '' + x; }
  function countdown(target) {
    var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    return h > 0 ? h + ' h ' + pad(m) + ' min' : pad(m) + ':' + pad(sec);
  }
  function snow(canvas) {
    var x = canvas.getContext('2d'), F = [], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function sz() { var r = devicePixelRatio || 1; canvas.width = innerWidth * r; canvas.height = innerHeight * r; x.setTransform(r, 0, 0, r, 0, 0); F = []; for (var i = 0; i < Math.round(innerWidth / 9); i++) F.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: .6 + Math.random() * 1.7, s: .2 + Math.random() * .5, w: Math.random() * 6 }); }
    function fr() { x.clearRect(0, 0, innerWidth, innerHeight); x.fillStyle = 'rgba(255,255,255,.7)'; F.forEach(function (f) { if (!still) { f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .3; if (f.y > innerHeight) { f.y = -4; f.x = Math.random() * innerWidth; } } x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill(); }); if (!still) requestAnimationFrame(fr); }
    addEventListener('resize', sz); sz(); fr();
  }
  return { api: api, chi: chi, dev: dev, carta: carta, esc: esc, countdown: countdown, snow: snow, NOMI: NOMI };
})();
