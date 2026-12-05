/* Calendario sveglio · Missione delle stelle (sera 5) */
(function () {
  var S = window.STELLA, out = document.getElementById('out');
  try { CS.snow(document.getElementById('snow')); } catch (e) {}
  var prova = /[?&]prova=1/.test(location.search);
  var VIA = Date.UTC(2026, 11, 5, 12, 0, 0); // PROVA: tornare a 20 // sabato 5 dicembre, 21.00 a Roma
  if (!prova && Date.now() < VIA) {
    out.innerHTML = '<div class="star" style="animation:none;opacity:.35">✦</div><h1>Non è ancora il momento</h1><p>Questa stella si accende più tardi.</p>';
    return;
  }
  var TEL = { H: 'Hotel', C: 'Como', I: 'Imola', O: 'Otranto' }, nome = S.l + ' come ' + (TEL[S.l] || S.l);
  var h = '<div class="star">✦</div><div class="cnt">Stella ' + S.n + ' di 5</div>' +
    '<h1>Stella trovata!</h1>' +
    '<p class="small" style="margin:0">La lettera di questa stella è</p><div class="let">' + S.l + '</div><p style="font:600 22px Fredoka,Nunito,sans-serif;color:var(--oro);margin:4px 0 0">' + nome + '</p>' +
    '<p class="radio">Prendi la radio e di’ alla base:<br><b>«Stella ' + S.n + ', lettera ' + nome + '. Passo!»</b></p>';
  h += '<div class="box"><b>Ora</b><p>Aspetta la risposta della base: il prossimo indizio te lo darà lei, via radio.</p></div>';
  out.innerHTML = h;
})();
