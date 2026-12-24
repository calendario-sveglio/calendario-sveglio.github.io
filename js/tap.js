/* Pagina dell'adesivo: /t/<codice>/ */
(function () {
  var code = location.pathname.split('/').filter(Boolean)[1] || '';
  var stage = document.getElementById('stage'), out = document.getElementById('out'), num = document.getElementById('num'), dr = document.getElementById('drawer');
  var TESSERE = { ukrvxb: 'valentina' }, MAMMA_B = '/b/vlmqtn/';
  if (!CS.chi() && TESSERE[code]) { try { localStorage.setItem('calendario_chi', TESSERE[code]); } catch (e) {} }
  var who = CS.chi(), H = CS.esc;
  CS.snow(document.getElementById('snow'));
  if (!who) { chiedi(); return; }
  stage.className = 'stage go';
  var t0 = Date.now();
  CS.api({ a: 'tap', k: code, p: who, dev: CS.dev() }).then(function (r) {
    var wait = Math.max(0, 750 - (Date.now() - t0));
    setTimeout(function () { mostra(r); }, wait);
  }).catch(function () {
    stage.className = 'stage sleep';
    out.innerHTML = '<h1>Non riesco a sentirti</h1><p>Controlla che il telefono sia collegato a internet e riprova.</p><button class="btn" onclick="location.reload()">Riprova</button>';
  });

  function casa() { return '<a class="btn sec" href="/a/" style="text-decoration:none">Torna al calendario</a>'; }
  function setNum(n, blu) { num.textContent = n || '★'; if (blu) dr.classList.add('blu'); }

  function mostra(r) {
    var v = r.view, n = r.n;
    if (n) setNum(n, n === 6 || n === 24);
    if (v === 'apri') {
      stage.className = 'stage knock';
      out.innerHTML = '<h1>Bussate per aprirmi!</h1><p>Toccate il cassetto qui sopra.</p><button class="btn pulse" id="knock">Toc toc!</button>';
      var done = false, go = function () { if (done) return; done = true; bussa(n); };
      document.getElementById('knock').onclick = go; stage.onclick = go;
    } else if (v === 'dorme' || v === 'presto') {
      stage.className = 'stage sleep';
      out.innerHTML = '<h1>Shhh… sto ancora dormendo</h1><p>' + (v === 'presto' ? 'Mi sveglio il 1° dicembre alle 21.30.' : 'Mi sveglio alle 21.30.') + '</p><p class="small" style="margin-bottom:0">Mancano</p><p id="cd" style="font:600 34px Fredoka,Nunito,sans-serif;color:var(--oro);margin:2px 0 6px"></p>' + casa();
      var cd = document.getElementById('cd'), tk = function () { cd.textContent = CS.countdown(r.viaAt); }; tk(); setInterval(tk, 1000);
    } else if (v === 'futuro') {
      stage.className = 'stage shake';
      out.innerHTML = '<h1>Non è ancora il mio momento</h1><p>Il cassetto ' + n + ' si apre il ' + n + ' dicembre.</p>' + casa();
    } else if (v === 'passato') {
      stage.className = 'stage soft';
      var img = CS.carta(n);
      out.innerHTML = '<h1>' + H(r.carta || ('Cassetto ' + n)) + '</h1>' + (img ? '<img class="card" src="' + img + '" alt="">' : '') + '<p class="small">Un ricordo del ' + n + ' dicembre.</p>' + (window.EXTRA ? EXTRA.per(n) : '') + casa();
    } else if (v === 'busta_presto') {
      stage.className = 'stage sleep'; setNum('✉');
      out.innerHTML = '<h1>Non è ancora il momento</h1><p>Rimettetelo dov’era e non ditelo a nessuno.</p>' + casa();
    } else if (v === 'trovato') {
      stage.className = 'stage open'; setNum('✉');
      setTimeout(function () {
        var img = CS.carta(n);
        out.innerHTML = '<h1>L’avete trovato!</h1>' + (img ? '<img class="card" src="' + img + '" alt="Carta ' + H(r.carta) + '">' : '') +
          '<p><b style="color:var(--oro)">' + H(r.carta) + '</b></p>' + (r.testo ? '<p>' + H(r.testo) + '</p>' : '') +
          (r.compito ? '<div class="box"><b>Stasera</b>' + H(r.compito) + '</div>' : '') +
          (window.EXTRA ? EXTRA.per(n) : '') +
          '<div class="box"><b>📷 Foto della sera</b>Scattate due foto in verticale: una del calendario e una di voi. Finiranno nei due riquadri della pagina di stasera dell’album.</div>' +
          (r.perdomani ? '<div class="box"><b>Per domani</b>' + H(r.perdomani) + '</div>' : '') +
          '<button class="btn sec" id="again">Ascolta di nuovo</button>' + casa();
        document.getElementById('again').onclick = again;
      }, 1400);
    } else if (v === 'tessera_ok') {
      stage.className = 'stage open'; setNum('★');
      setTimeout(function () {
        out.innerHTML = '<h1>Ciao ' + H(r.nome) + ', ti riconosco</h1><div class="box" style="text-align:center"><b>Scheda di squadra</b><span style="font:600 26px Fredoka;color:#fff">' + H(r.nome) + '</span><br><span class="small">Membro della squadra del calendario</span></div>' +
          (r.squadra ? '<p>Ora siete la mia squadra. A domani.</p>' : '') +
          (who === 'valentina' ? '<div class="box"><b>Benvenuta in squadra!</b>Per avere il calendario sempre a portata di mano:<br>1. tocca il pulsante qui sotto;<br>2. nella pagina che si apre tocca <b style="display:inline;color:#fff;text-transform:none;letter-spacing:0;font-size:inherit">Condividi</b> (il quadrato con la freccia in su);<br>3. scegli «Aggiungi alla schermata Home», poi «Aggiungi».</div><a class="btn" href="' + MAMMA_B + '" style="text-decoration:none">Apri la mia pagina</a>' : '') + casa();
      }, 1400);
    } else if (v === 'tessera_altrui') {
      stage.className = 'stage shake'; setNum('★');
      out.innerHTML = '<h1>Questa tessera non è tua</h1><p>È la tessera di ' + H(r.di) + '. Appoggia il telefono sulla tua.</p>' + casa();
    } else {
      stage.className = 'stage sleep'; setNum('★');
      out.innerHTML = '<h1>Shhh…</h1><p>Questo segreto non si è ancora svegliato.</p>' + casa();
    }
  }
  function aperto(n) {
    curN = n;
    stage.className = 'stage open';
    setTimeout(function () {
      out.innerHTML = (n == 24)
        ? '<h1>L’ultimo cassetto si è aperto!</h1><p>Venite tutti vicino al telefono: tra poco si canta.</p><button class="btn pulse" id="hang">Fatto!</button>'
        : (n == 23)
        ? '<h1>La pallina 23 si è svegliata</h1><p>È di vetro e delicata: lasciatela lì dov’è, nella neve.</p><button class="btn pulse" id="hang">Fatto!</button>'
        : '<h1>Aprite il cassetto ' + n + '</h1><p>Prendete la decorazione e appendetela a un pomello dell’albero.</p><button class="btn pulse" id="hang">Fatto, appesa!</button>';
      document.getElementById('hang').onclick = appesa;
    }, 1500);
  }
  function hapticKit() {
    var w = document.createElement('label'); w.className = 'hap';
    var i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', '');
    w.appendChild(i); document.body.appendChild(w); return function () { try { w.click(); } catch (e) {} };
  }
  function suono(durMs) {
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return function () {};
      var ac = new C(); if (ac.state !== 'running') ac.resume();
      var t = ac.currentTime, d = Math.max(.8, durMs / 1000), master = ac.createGain(); master.gain.setValueAtTime(0.0001, t);
      master.gain.exponentialRampToValueAtTime(0.5, t + d * .9); master.gain.exponentialRampToValueAtTime(0.0001, t + d); master.connect(ac.destination);
      var len = ac.sampleRate * 2, nb = ac.createBuffer(1, len, ac.sampleRate), ch = nb.getChannelData(0);
      for (var k = 0; k < len; k++) ch[k] = Math.random() * 2 - 1;
      var ns = ac.createBufferSource(); ns.buffer = nb; ns.loop = true;
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(120, t); lp.frequency.exponentialRampToValueAtTime(900, t + d);
      var ng = ac.createGain(); ng.gain.value = .55; ns.connect(lp); lp.connect(ng); ng.connect(master); ns.start(t); ns.stop(t + d + .05);
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, j) {
        var o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f;
        var s0 = t + d * (.25 + j * .14); g.gain.setValueAtTime(0.0001, t); g.gain.setValueAtTime(0.0001, s0);
        g.gain.exponentialRampToValueAtTime(.12, s0 + .08); g.gain.exponentialRampToValueAtTime(.03, t + d);
        var lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 7 + j; lg.gain.value = .04; lfo.connect(lg); lg.connect(g.gain);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .05); lfo.start(t); lfo.stop(t + d + .05);
      });
      return function () { try { master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(0.0001, ac.currentTime, .05); } catch (e) {} };
    } catch (e) { return function () {}; }
  }
  function bussa(n) {
    var t0 = Date.now(), at = t0 + 5000, tic = hapticKit(), stop = suono(4900), dr = document.getElementById('drawer'), fine = false;
    tic();
    stage.className = 'stage rumble';
    out.innerHTML = '<h1>Toc toc…</h1><p>Il cassetto si sta aprendo!</p>';
    CS.api({ a: 'bussa', p: who, dev: CS.dev() }).then(function (r) {
      var t1 = Date.now(); if (r && r.ok && r.at && r.ora) { var off = r.ora - (t0 + t1) / 2; at = r.at - off; }
    }).catch(function () {});
    var gap = 520;
    (function hap() { if (fine) return; tic(); gap = Math.max(110, gap * .8); setTimeout(hap, gap); })();
    (function frame() {
      var now = Date.now(), p = Math.min(1, (now - t0) / Math.max(1, at - t0));
      dr.style.setProperty('--a', (1 + p * 7).toFixed(2));
      if (now >= at) { fine = true; stop(); dr.style.removeProperty('--a'); aperto(n); return; }
      requestAnimationFrame(frame);
    })();
  }
  var curN = 0;
  function indizioView(ind) {
    out.innerHTML = '<h1>Ascoltate il calendario</h1>' + (ind ? '<div class="box"><b>L’indizio</b>' + H(ind) + '</div>' : '') +
      '<p class="small">Seguite l’indizio. Quando trovate qualcosa con la mia etichetta, portatelo vicino al calendario e appoggiate il telefono sopra. Potrei avere ancora qualcosa da dirvi.</p><button class="btn sec" id="again">Ascolta di nuovo</button>' + casa();
    document.getElementById('again').onclick = again;
  }
  function regali() {
    out.innerHTML = '<h1>E adesso… i regali!</h1><p>Apriteli con calma. Il calendario vi aspetta qui: quando avrete finito, avrà ancora qualcosa da dirvi.</p>';
  }
  function fineRito() {
    if (curN == 24) { regali(); return; }
    out.innerHTML = '<h1>Ascoltate il calendario…</h1>';
    CS.api({ a: 'rito', p: who, dev: CS.dev() }).then(function (r) { indizioView(r.indizio); })
      .catch(function () { out.innerHTML = '<h1>Non riesco a sentirti</h1><button class="btn" id="rr">Riprova</button>'; document.getElementById('rr').onclick = fineRito; });
  }
  function appesa() {
    var b = document.getElementById('hang'); b.disabled = true; b.textContent = 'Ascoltate il calendario…';
    CS.api({ a: 'hang', p: who, dev: CS.dev() }).then(function (r) {
      if (r.rito) return indizioView(r.indizio);
      stage.className = 'stage soft';
      if (curN == 24) regali();
      if (!(window.RITO && RITO.lancio(out, curN, fineRito, fineRito))) fineRito();
    }).catch(function () { b.disabled = false; b.textContent = (curN == 23 || curN == 24) ? 'Riprova: Fatto!' : 'Riprova: Fatto, appesa!'; });
  }
  function again() {
    var b = document.getElementById('again'); b.disabled = true; b.textContent = 'Il calendario ripete…';
    CS.api({ a: 'again', p: who }).finally(function () { setTimeout(function () { b.disabled = false; b.textContent = 'Ascolta di nuovo'; }, 4000); });
  }
  function chiedi() {
    stage.className = 'stage sleep';
    out.innerHTML = '<h1>Chi sei?</h1><p>Non riconosco questo telefono.</p><button class="btn" data-c="filippo">Sono Filippo</button><button class="btn" data-c="flavia">Sono Flavia</button><button class="btn sec" data-c="valentina">Sono la mamma</button>';
    out.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { try { localStorage.setItem('calendario_chi', b.dataset.c); } catch (e) {} location.reload(); }; });
  }
})();
