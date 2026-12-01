/* Il rito della sera: schermata TV, pulsante «Fai partire», karaoke o lettura a turno */
var RITO = (function () {
  var S1 = ["Tu scendi dalle stelle,", "o Re del Cielo,", "e vieni in una grotta", "al freddo e al gelo.", "E vieni in una grotta", "al freddo e al gelo.", "O Bambino mio divino,", "io ti vedo qui a tremar;", "o Dio beato!", "Ahi, quanto ti costò", "l'avermi amato!", "Ahi, quanto ti costò", "l'avermi amato!"];
  var S2 = ["A te, che sei del mondo", "il Creatore,", "mancano panni e fuoco,", "o mio Signore!", "Mancano panni e fuoco,", "o mio Signore!", "Caro eletto Pargoletto,", "quanto questa povertà", "più m'innamora,", "giacché ti fece amor", "povero ancora.", "Giacché ti fece amor", "povero ancora."];
  var TUSCENDI = { tipo: 'canto', titolo: 'Tu scendi dalle stelle', audio: '/audio/r/k7tq2m.mp3',
    righe: S1.map(function (t) { return { t: t, v: 1 }; }).concat(S2.map(function (t) { return { t: t, v: 2 }; })),
    tempi: [0.38, 4.26, 8.38, 12.16, 17.13, 20.77, 24.93, 29.28, 34.42, 38.45, 42.17, 47.09, 50.72, 55.79, 60.59, 64.32, 68.19, 73.14, 76.75, 81.26, 85.27, 90.14, 94.41, 98.19, 103.02, 106.7],
    fine: 111.23, strofe: 2 };
  var RITI = { 1: TUSCENDI };
  var ISTR = { canto: 'Stasera cantiamo insieme', leggi: 'Stasera leggiamo a turno', ascolta: 'Stasera ascoltiamo' };

  function css() {
    if (document.getElementById('rito-css')) return;
    var s = document.createElement('style'); s.id = 'rito-css';
    s.textContent = '.rt-ov{position:fixed;inset:0;z-index:40;background:#0C1C41;color:#fff;overflow:hidden;font-family:Nunito,system-ui,sans-serif}' +
      '.rt-st{position:relative;height:100%;display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr);align-items:center;gap:2vw;padding:3vh 4vw 12vh;box-sizing:border-box}' +
      '.rt-pic{position:relative;align-self:end}.rt-pic img{width:100%;display:block;-webkit-mask-image:linear-gradient(to bottom,transparent,#000 10%);mask-image:linear-gradient(to bottom,transparent,#000 10%)}' +
      '.rt-pic .rt-star{position:absolute;left:47.5%;top:2%;width:13%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,227,160,.95),rgba(231,181,74,.5) 40%,transparent 70%);opacity:0;transform:scale(.5);transition:all 1.2s}' +
      '.rt-done .rt-star{opacity:1;transform:scale(2.6)}' +
      '.rt-ly{display:flex;flex-direction:column;justify-content:center;gap:2.2vh;min-height:0;text-align:left}' +
      '.rt-ti{font:600 clamp(16px,2.4vw,30px) Fredoka,Nunito,sans-serif;color:#E7B54A;margin:0}.rt-ve{color:#a9b8e4;font-size:clamp(13px,1.6vw,20px);margin:0 0 1vh}' +
      '.rt-ln{font-family:Fredoka,Nunito,sans-serif;font-weight:600;line-height:1.15;text-wrap:balance;transition:all .45s}' +
      '.rt-pv{font-size:clamp(16px,2.6vw,34px);color:rgba(251,243,226,.35)}.rt-nx{font-size:clamp(16px,2.6vw,34px);color:rgba(251,243,226,.5)}' +
      '.rt-cu{position:relative;font-size:clamp(26px,4.8vw,64px);color:rgba(251,243,226,.92)}' +
      '.rt-cu .rt-f{position:absolute;inset:0;color:#ffe3a0;text-shadow:0 0 18px rgba(255,214,120,.55);clip-path:inset(0 calc(100% - var(--p,0%)) 0 0)}' +
      '.rt-cu.c2{color:#ffe3a0}.rt-bar{position:absolute;left:0;right:0;bottom:0;display:flex;gap:10px;justify-content:center;padding:10px 4vw calc(12px + env(safe-area-inset-bottom));background:linear-gradient(transparent,rgba(6,13,34,.85) 40%)}' +
      '.rt-bar button{border:0;border-radius:999px;padding:12px 22px;font:700 16px Nunito,system-ui;background:#13275a;color:#e8ecf7;min-height:46px}.rt-bar .g{background:#E7B54A;color:#3d2a05;font:600 19px Fredoka,Nunito}' +
      '@media (orientation:portrait){.rt-st{grid-template-columns:1fr;grid-template-rows:auto 1fr;align-items:start;padding:2vh 5vw 18vh;gap:1vh}.rt-pic{width:min(62vw,340px);margin:0 auto}.rt-ly{text-align:center}.rt-cu{font-size:clamp(26px,7.5vw,44px)}.rt-pv,.rt-nx{font-size:clamp(16px,4.6vw,24px)}}';
    document.head.appendChild(s);
  }
  function esc(t) { return String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  /* schermata con le istruzioni per la TV e il pulsante */
  function lancio(el, n, onDone, onSkip) {
    var R = RITI[n];
    if (!R) { onSkip && onSkip(); return false; }
    el.innerHTML = '<h1>Il rito della sera</h1>' +
      '<div class="box"><b>Collegate un telefono alla TV</b>' +
      '1. Attivate <b style="display:inline;color:#fff;text-transform:none;letter-spacing:0;font-size:inherit">Non disturbare</b> dal Centro di Controllo (scorrete dall’angolo in alto a destra).<br>' +
      '2. Sempre dal Centro di Controllo toccate <b style="display:inline;color:#fff;text-transform:none;letter-spacing:0;font-size:inherit">Duplica schermo</b> e scegliete l’Apple TV.<br>' +
      '3. Girate il telefono in orizzontale e alzate il volume.</div>' +
      '<p class="small">Organizzatevi tra voi: potreste, per esempio, fare a turno.</p>' +
      '<p style="font:600 24px Fredoka,Nunito,sans-serif;color:var(--oro);margin:18px 0 0">' + ISTR[R.tipo] + '</p>' +
      '<button class="btn pulse" id="rt-go">▶ Fai partire</button>' +
      '<button class="btn sec" id="rt-skip" style="margin-top:22px;font-size:15px;padding:12px;opacity:.75">Stasera saltiamo il rito</button>';
    document.getElementById('rt-go').onclick = function () { gioca(R, onDone); };
    document.getElementById('rt-skip').onclick = function () { if (confirmSkip()) onDone(true); };
    return true;
  }
  function confirmSkip() { return true; }

  function gioca(R, onDone) {
    css();
    var ov = document.createElement('div'); ov.className = 'rt-ov';
    ov.innerHTML = '<div class="rt-st"><div class="rt-pic"><img src="/img/albero.webp" alt="" onerror="this.src=\'/img/albero.jpg\'"><span class="rt-star"></span></div>' +
      '<section class="rt-ly" aria-live="polite"><div><p class="rt-ti">' + esc(R.titolo) + '</p><p class="rt-ve" id="rt-ve">' + ISTR[R.tipo] + '</p></div>' +
      '<div class="rt-ln rt-pv" id="rt-pv">&nbsp;</div><div class="rt-ln rt-cu" id="rt-cu"><span id="rt-ct"></span><span class="rt-f" id="rt-cf" aria-hidden="true"></span></div><div class="rt-ln rt-nx" id="rt-nx">&nbsp;</div></section></div>' +
      '<div class="rt-bar" id="rt-bar"></div>';
    document.body.appendChild(ov);
    var $ = function (id) { return document.getElementById(id); };
    var L = R.righe, N = R.strofe === 1 ? L.filter(function (r) { return r.v === 1; }).length : L.length;
    var fine = R.strofe === 1 ? R.tempi[N] - 0.2 : R.fine, au = null, raf = 0, ANT = 0.35;
    function show(i, p) {
      $('rt-pv').textContent = i > 0 ? L[i - 1].t : ' ';
      $('rt-ct').textContent = L[i].t; $('rt-cf').textContent = L[i].t;
      $('rt-nx').textContent = i < N - 1 ? L[i + 1].t : ' ';
      $('rt-cu').style.setProperty('--p', (p * 100).toFixed(1) + '%');
      if (R.tipo === 'canto') $('rt-ve').textContent = L[i].v === 1 ? 'Prima strofa' : 'Seconda strofa';
    }
    function finito() {
      cancelAnimationFrame(raf); if (au) { au.pause(); }
      ov.classList.add('rt-done');
      $('rt-pv').textContent = ' '; $('rt-ct').textContent = 'Bravissimi!'; $('rt-cf').textContent = 'Bravissimi!'; $('rt-cu').style.setProperty('--p', '100%');
      $('rt-nx').textContent = 'La stella vi ha sentiti.'; $('rt-ve').textContent = 'Fine del rito';
      $('rt-bar').innerHTML = '<button class="g" id="rt-ok">Fatto! Ascoltiamo l’indizio</button>';
      $('rt-ok').onclick = function () { ov.remove(); onDone(false); };
    }
    $('rt-bar').innerHTML = '<button id="rt-stop">Ferma</button>';
    $('rt-stop').onclick = function () { cancelAnimationFrame(raf); if (au) au.pause(); ov.remove(); };
    if (R.tipo === 'canto') {
      au = new Audio(R.audio); au.preload = 'auto'; au.playsInline = true;
      var unlock = au.play();
      if (unlock && unlock.then) unlock.then(function () { au.pause(); au.currentTime = 0; }).catch(function () {});
      var n = 3; $('rt-ct').textContent = 'Pronti…'; $('rt-nx').textContent = L[0].t;
      (function cd() {
        if (!ov.isConnected) return;
        if (n > 0) { $('rt-ct').textContent = n + '…'; $('rt-cf').textContent = ''; n--; setTimeout(cd, 800); return; }
        au.currentTime = 0; au.play().catch(function () { $('rt-nx').textContent = 'Tocca «Ferma» e riprova.'; });
        (function loop() {
          var t = au.currentTime;
          if (t >= fine + 0.3 || au.ended) { finito(); return; }
          var i = -1; for (var k = 0; k < N; k++) if (t + ANT >= R.tempi[k]) i = k;
          if (i >= 0) { var a = R.tempi[i], b = i + 1 < N ? R.tempi[i + 1] : fine; show(i, Math.max(0, Math.min(1, (t - a) / (b - a)))); }
          raf = requestAnimationFrame(loop);
        })();
      })();
    } else {
      /* lettura a turno: una riga alla volta, colori alternati, avanti con un tocco */
      var i = 0;
      var paint = function () { show(i, 1); $('rt-cu').classList.toggle('c2', i % 2 === 1); $('rt-cf').textContent = ''; };
      paint();
      $('rt-bar').innerHTML = '<button id="rt-back">Indietro</button><button class="g" id="rt-next">Avanti</button>';
      $('rt-back').onclick = function () { if (i > 0) { i--; paint(); } };
      $('rt-next').onclick = function () { if (i < N - 1) { i++; paint(); } else finito(); };
    }
  }
  return { lancio: lancio, ha: function (n) { return !!RITI[n]; } };
})();
