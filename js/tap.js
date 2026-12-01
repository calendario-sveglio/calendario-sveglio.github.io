/* Pagina dell'adesivo: /t/<codice>/ */
(function () {
  var code = location.pathname.split('/').filter(Boolean)[1] || '';
  var stage = document.getElementById('stage'), out = document.getElementById('out'), num = document.getElementById('num'), dr = document.getElementById('drawer');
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
      stage.className = 'stage open';
      setTimeout(function () {
        out.innerHTML = '<h1>Aprite il cassetto ' + n + '</h1><p>Prendete la decorazione e appendetela a un pomello dell’albero.</p><button class="btn pulse" id="hang">Fatto, appesa!</button>';
        document.getElementById('hang').onclick = appesa;
      }, 1500);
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
      out.innerHTML = '<h1>' + H(r.carta || ('Cassetto ' + n)) + '</h1>' + (img ? '<img class="card" src="' + img + '" alt="">' : '') + '<p class="small">Un ricordo del ' + n + ' dicembre.</p>' + casa();
    } else if (v === 'busta_presto') {
      stage.className = 'stage sleep'; setNum('✉');
      out.innerHTML = '<h1>Questa busta non è ancora per voi</h1><p>Rimettetela dov’era e non ditelo a nessuno.</p>' + casa();
    } else if (v === 'trovato') {
      stage.className = 'stage open'; setNum('✉');
      setTimeout(function () {
        var img = CS.carta(n);
        out.innerHTML = '<h1>L’avete trovato!</h1>' + (img ? '<img class="card" src="' + img + '" alt="Carta ' + H(r.carta) + '">' : '') +
          '<p><b style="color:var(--oro)">' + H(r.carta) + '</b></p>' + (r.testo ? '<p>' + H(r.testo) + '</p>' : '') +
          (r.compito ? '<div class="box"><b>Stasera</b>' + H(r.compito) + '</div>' : '') +
          '<div class="box"><b>📷 Foto della sera</b>Scattate due foto in verticale: una del calendario e una di voi. Finiranno nei due riquadri della pagina di stasera dell’album.</div>' +
          (r.perdomani ? '<div class="box"><b>Per domani</b>' + H(r.perdomani) + '</div>' : '') +
          '<button class="btn sec" id="again">Ascolta di nuovo</button>' + casa();
        document.getElementById('again').onclick = again;
      }, 1400);
    } else if (v === 'tessera_ok') {
      stage.className = 'stage open'; setNum('★');
      setTimeout(function () {
        out.innerHTML = '<h1>Ciao ' + H(r.nome) + ', ti riconosco</h1><div class="box" style="text-align:center"><b>Scheda di squadra</b><span style="font:600 26px Fredoka;color:#fff">' + H(r.nome) + '</span><br><span class="small">Membro della squadra del calendario</span></div>' +
          (r.squadra ? '<p>Ora siete la mia squadra. A domani.</p>' : '') + casa();
      }, 1400);
    } else if (v === 'tessera_altrui') {
      stage.className = 'stage shake'; setNum('★');
      out.innerHTML = '<h1>Questa tessera non è tua</h1><p>È la tessera di ' + H(r.di) + '. Appoggia il telefono sulla tua.</p>' + casa();
    } else {
      stage.className = 'stage sleep'; setNum('★');
      out.innerHTML = '<h1>Shhh…</h1><p>Questo segreto non si è ancora svegliato.</p>' + casa();
    }
  }
  function appesa() {
    var b = document.getElementById('hang'); b.disabled = true; b.textContent = 'Ascoltate il calendario…';
    CS.api({ a: 'hang', p: who, dev: CS.dev() }).then(function (r) {
      out.innerHTML = '<h1>Ascoltate il calendario</h1>' + (r.indizio ? '<div class="box"><b>L’indizio</b>' + H(r.indizio) + '</div>' : '') +
        '<p class="small">Quando trovate la busta, appoggiate il telefono sulla sua etichetta.</p><button class="btn sec" id="again">Ascolta di nuovo</button>' + casa();
      document.getElementById('again').onclick = again;
    }).catch(function () { b.disabled = false; b.textContent = 'Riprova: Fatto, appesa!'; });
  }
  function again() {
    var b = document.getElementById('again'); b.disabled = true; b.textContent = 'Il calendario ripete…';
    CS.api({ a: 'again', p: who }).finally(function () { setTimeout(function () { b.disabled = false; b.textContent = 'Ascolta di nuovo'; }, 4000); });
  }
  function chiedi() {
    stage.className = 'stage sleep';
    out.innerHTML = '<h1>Chi sei?</h1><p>Non riconosco questo telefono.</p><button class="btn" data-c="filippo">Sono Filippo</button><button class="btn" data-c="flavia">Sono Flavia</button>';
    out.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { try { localStorage.setItem('calendario_chi', b.dataset.c); } catch (e) {} location.reload(); }; });
  }
})();
