/* Calendario sveglio · Stazione radio della base (sera 5) */
(function () {
  var out = document.getElementById('out');
  try { CS.snow(document.getElementById('snow')); } catch (e) {}
  var q = location.search, prova = /[?&]prova=1/.test(q);
  var VIA = Date.UTC(2026, 11, 5, 12, 0, 0); // PROVA: tornare a 20
  if (!prova && Date.now() < VIA) {
    out.innerHTML = '<div class="star" style="animation:none;opacity:.35">✦</div><h1>Non è ancora il momento</h1><p>La stazione radio si accende più tardi.</p>';
    return;
  }
  var LET = ['H', 'C', 'I', 'O', 'C'], PAROLA = 'OCCHI';
  var IND = [
    'Ho un tetto, ma non sono una casa. Ho colonne, ma non sono un tempio. Quando piove vi riparo… ma non vi faccio entrare.',
    'Qui la luce del giorno non arriva mai. Dormono le macchine… e le cose dimenticate.',
    'Il mio numero è quello dei Re Magi.',
    'Dove le scale finiscono… e oltre c’è solo il cielo.',
    'Adesso avete tutte e cinque le lettere. Mettetele in ordine e scrivete la parola.'
  ];
  var FINE = 'Ora pensateci bene: quanti sono? Quel numero è il piano dove vi aspetta l’ultima cosa. Ditelo all’esploratore.';
  var KEY = 'stazione5p2' + (prova ? '_prova' : '');
  var st = 0, au = null;
  try { st = parseInt(localStorage.getItem(KEY) || '0', 10) || 0; } catch (e) {}
  if (/[?&]reset=1/.test(q)) { st = 0; salva(); }
  function salva() { try { localStorage.setItem(KEY, String(st)); } catch (e) {} }
  function suona(n) {
    try { if (au) au.pause(); au = new Audio('/audio/s/b' + n + '.mp3?v=1'); au.playsInline = true; au.play().catch(function () {}); } catch (e) {}
  }
  function slots() {
    var h = '<div class="slots">';
    for (var i = 0; i < 5; i++) h += '<span class="' + (i < st ? 'ok' : (i === st ? 'now' : '')) + '">' + (i < st ? LET[i] : '') + '</span>';
    return h + '</div>';
  }
  function ascolta(n, testo) {
    return '<div class="box"><b>Zenzero dice</b><p class="riddle">«' + testo + '»</p></div>' +
      '<button class="btn sec" id="rip">🔁 Ripeti</button>';
  }
  function draw(msg, appena) {
    var h = '<div class="cnt">Stazione radio · Base</div><h1>Caccia alle stelle</h1>' + slots();
    if (st < 5) {
      h += '<p>L’esploratore ha trovato la <b style="color:var(--oro)">stella ' + (st + 1) + '</b>? Scrivi la lettera che ti dice via radio.</p>' +
        '<input class="inp" id="in" maxlength="1" autocomplete="off" autocapitalize="characters" inputmode="text" aria-label="Lettera">' +
        '<div class="msg" id="msg">' + (msg || '') + '</div><button class="btn" id="ok">Fatto</button>';
      if (appena) h += ascolta(appena, IND[appena - 1]);
    } else if (st === 5) {
      if (appena) h += ascolta(5, IND[4]);
      h += '<p>Scrivi la parola:</p><input class="inp" id="in" maxlength="8" autocomplete="off" autocapitalize="characters" aria-label="Parola">' +
        '<div class="msg" id="msg">' + (msg || '') + '</div><button class="btn" id="ok">Fatto</button>';
    } else {
      h += '<div class="star">✦</div><p style="font:600 34px Fredoka,Nunito,sans-serif;color:#fff;letter-spacing:.15em;margin:4px 0">' + PAROLA + '</p>' + ascolta(6, FINE);
    }
    out.innerHTML = h;
    var inp = document.getElementById('in'), ok = document.getElementById('ok'), rip = document.getElementById('rip');
    if (rip) rip.onclick = function () { suona(appena || (st >= 6 ? 6 : st)); };
    if (ok) ok.onclick = function () {
      var v = (inp.value || '').trim().toUpperCase();
      if (!v) { inp.focus(); return; }
      if (st < 5) {
        if (v === LET[st]) { st++; salva(); suona(st); draw('', st); }
        else draw('Mmm, non è questa lettera. Fatevela ripetere: passo!', st || 0);
      } else {
        if (v === PAROLA) { st = 6; salva(); suona(6); draw('', 6); }
        else draw('Non è ancora la parola giusta. Provate un altro ordine!', 5);
      }
    };
    if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok.click(); });
  }
  draw('', st >= 1 && st <= 5 ? st : (st >= 6 ? 6 : 0));
})();
