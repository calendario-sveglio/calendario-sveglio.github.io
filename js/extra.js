/* Contenuti in più di alcune sere (grafiche nell'app), mostrati dopo il compito */
var EXTRA = (function () {
  var css = '<style>.lx{margin:18px 0;text-align:left}.lx h2{font:600 22px Fredoka,Nunito,sans-serif;color:var(--oro,#E7B54A);margin:0 0 12px;text-align:center}' +
    '.lx-s{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.06);border-radius:16px;padding:12px;margin:10px 0}' +
    '.lx-s svg{flex:0 0 132px;width:132px;height:auto}.lx-s p{margin:0;font-size:16px;line-height:1.35}.lx-s b.n{display:inline-block;width:26px;height:26px;border-radius:50%;background:var(--oro,#E7B54A);color:#3d2a05;text-align:center;font:700 16px/26px Nunito;margin-right:6px}' +
    '.lx-a{background:#F4E6C6;color:#2b2112;border-radius:14px;padding:14px 16px;margin:12px 0 4px;font:700 17px/1.4 "Courier New",monospace;text-align:center;letter-spacing:.3px}' +
    '.lx-a small{display:block;font:600 13px Nunito,sans-serif;color:#7a5d2a;letter-spacing:1px;text-transform:uppercase;margin-bottom:6px}</style>';
  var B = '#E9D3A8', BS = '#C9AE7C', INK = '#5a4422';
  function busta(inner, retro) {
    return '<svg viewBox="0 0 140 96" aria-hidden="true"><rect x="4" y="10" width="132" height="80" rx="6" fill="' + B + '" stroke="' + BS + '" stroke-width="2"/>' +
      (retro ? '<path d="M4 16 L70 58 L136 16" fill="#DCC394" stroke="' + BS + '" stroke-width="2" stroke-linejoin="round"/>' : '') + inner + '</svg>';
  }
  var righe = function (x, y, w, n, col) { var s = ''; for (var i = 0; i < n; i++) s += '<rect x="' + x + '" y="' + (y + i * 8) + '" width="' + (w - i * 6) + '" height="3.2" rx="1.6" fill="' + (col || INK) + '"/>'; return s; };
  var LETT = '<svg viewBox="0 0 140 96" aria-hidden="true"><rect x="10" y="38" width="120" height="52" rx="6" fill="' + B + '" stroke="' + BS + '" stroke-width="2"/>' +
    '<path d="M10 44 L70 74 L130 44" fill="none" stroke="' + BS + '" stroke-width="2"/>' +
    '<g transform="rotate(-8 70 30)"><rect x="40" y="4" width="60" height="42" rx="3" fill="#fff" stroke="#d9d2c4" stroke-width="1.5"/>' + righe(48, 12, 44, 4, '#c9b9a0') + '</g>' +
    '<path d="M70 50 v14 m-6 -6 l6 6 l6 -6" stroke="#E7B54A" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var FRONTE = busta('<rect x="40" y="38" width="62" height="34" rx="4" fill="none" stroke="#E7B54A" stroke-width="2.5" stroke-dasharray="5 4"/>' + righe(47, 45, 48, 4));
  var RETRO = busta('<g>' + righe(48, 22, 44, 3) + '</g>', true);
  var FRANCO = busta('<rect x="104" y="16" width="24" height="28" rx="2" fill="#fff" stroke="#E7B54A" stroke-width="2.5" stroke-dasharray="3 2.5"/>' +
    '<path d="M110 30 l4 4 l8 -9" stroke="#c0392b" stroke-width="2.5" fill="none" stroke-linecap="round"/>' + righe(44, 50, 48, 4));
  function passo(n, svg, testo) { return '<div class="lx-s">' + svg + '<p><b class="n">' + n + '</b>' + testo + '</p></div>'; }
  var LETTERINE = css + '<div class="lx"><h2>Come si spedisce una letterina</h2>' +
    passo(1, LETT, 'Piegate la letterina e mettetela <b>dentro la busta</b>. Ognuno la sua.') +
    passo(2, FRONTE, '<b>Davanti, al centro</b>, scrivete l’indirizzo di Babbo Natale, in stampatello e bello grande. Eccolo qui sotto da copiare.') +
    '<div class="lx-a"><small>Indirizzo da copiare</small>SANTA CLAUS<br>SANTA CLAUS’ MAIN POST OFFICE<br>TÄHTIKUJA 1<br>96930 ARCTIC CIRCLE<br>FINLAND</div>' +
    passo(3, RETRO, '<b>Dietro, sulla linguetta che si chiude</b>, scrivete chi siete: nome, cognome e indirizzo di casa. È il mittente.') +
    passo(4, FRANCO, 'Chiudete la busta. <b>Il francobollo</b> va in alto a destra: ci pensa papà. Poi lasciate le buste <b>vicino al calendario</b>.') +
    '</div>';
  var X = { 6: LETTERINE };
  return { per: function (n) { return X[n] || ''; } };
})();
