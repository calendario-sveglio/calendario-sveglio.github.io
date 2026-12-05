/* Calendario sveglio · Missione delle stelle (sera 5) */
(function () {
  var S = window.STELLA, out = document.getElementById('out');
  try { CS.snow(document.getElementById('snow')); } catch (e) {}
  var prova = /[?&]prova=1/.test(location.search);
  var VIA = Date.UTC(2026, 11, 5, 20, 0, 0); // sabato 5 dicembre, 21.00 a Roma
  if (!prova && Date.now() < VIA) {
    out.innerHTML = '<div class="star" style="animation:none;opacity:.35">✦</div><h1>Non è ancora il momento</h1><p>Questa stella si accende più tardi.</p>';
    return;
  }
  var h = '<div class="star">✦</div><div class="cnt">Stella ' + S.n + ' di 5</div>' +
    '<h1>Stella trovata!</h1>' +
    '<p class="small" style="margin:0">La lettera di questa stella è</p><div class="let">' + S.l + '</div>' +
    '<p class="radio">Esploratore, prendi la radio e di’ alla base:<br><b>«Stella ' + S.n + ', lettera ' + S.l + '. Passo!»</b></p>';
  if (S.next) {
    h += '<div class="box"><b>Il prossimo indizio</b><p class="riddle">«' + S.next + '»</p></div>' +
      '<p class="small">Leggetelo anche alla base: due teste pensano meglio di una.</p>';
  } else {
    h += '<div class="box"><b>Messaggio per la base</b><p class="riddle">Ora avete cinque lettere. Mettetele in ordine: la parola vi dice un numero. Quel numero è il piano dove vi aspetta l’ultima cosa.</p></div>' +
      '<div class="box"><b>Messaggio per l’esploratore</b><p>Aspetta la risposta della base via radio, poi vai. Quando trovi quello che ti aspetta, non aprirlo: portalo alla base e appoggiate il telefono sull’etichetta, tutti insieme.</p></div>';
  }
  out.innerHTML = h;
})();
