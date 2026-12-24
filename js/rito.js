/* Il rito della sera: schermata TV, pulsante «Fai partire», karaoke o lettura a turno */
var RITO = (function () {
  var S1 = ["Tu scendi dalle stelle,", "o Re del Cielo,", "e vieni in una grotta", "al freddo e al gelo.", "E vieni in una grotta", "al freddo e al gelo.", "O Bambino mio divino,", "io ti vedo qui a tremar;", "o Dio beato!", "Ahi, quanto ti costò", "l'avermi amato!", "Ahi, quanto ti costò", "l'avermi amato!"];
  var S3 = ["Tu lasci il bel gioir", "del divin seno,", "per giungere a penar", "su questo fieno.", "Per giungere a penar", "su questo fieno.", "Dolce amore del mio core,", "dove amor ti trasportò?", "O Gesù mio,", "perché tanto patir?", "Per amor mio!", "Perché tanto patir?", "Per amor mio!"];
  var S2 = ["A te, che sei del mondo", "il Creatore,", "mancano panni e fuoco,", "o mio Signore!", "Mancano panni e fuoco,", "o mio Signore!", "Caro eletto Pargoletto,", "quanto questa povertà", "più m'innamora,", "giacché ti fece amor", "povero ancora.", "Giacché ti fece amor", "povero ancora."];
  var TUSCENDI = { tipo: 'canto', titolo: 'Tu scendi dalle stelle', audio: '/audio/r/k7tq2m.mp3', audioSigla: '/audio/r/k7tq2m_s.mp3', offset: 7.7,
    righe: S1.map(function (t) { return { t: t, v: 1 }; }).concat(S2.map(function (t) { return { t: t, v: 2 }; })),
    tempi: [0.38, 4.26, 8.38, 12.16, 17.13, 20.77, 24.93, 29.28, 34.42, 38.45, 42.17, 47.09, 50.72, 55.79, 60.59, 64.32, 68.19, 73.14, 76.75, 81.26, 85.27, 90.14, 94.41, 98.19, 103.02, 106.7],
    fine: 111.23, strofe: 2 };
  var ELFO = { tipo: 'leggi', titolo: 'L’elfo che guardava dall’alto', strofe: 2, righe: [
    'In cima a un albero di legno, tra i pomelli rossi, viveva un elfo piccolo piccolo.',
    'Aveva una scala tutta sua, e passava le giornate a salire e scendere.',
    'Gli altri elfi lo prendevano in giro: «Perché non stai mai con i piedi per terra?»',
    'Lui sorrideva e rispondeva: «Da quassù si vedono cose che da laggiù non si vedono.»',
    'Vedeva il gatto del vicino che dormiva sul davanzale, arrotolato come una ciambella.',
    'Vedeva la prima stella della sera, prima di tutti.',
    'E vedeva le cose piccole: una briciola, un bottone perso, un foglietto caduto dietro il divano.',
    'Una notte d’inverno il calendario si svegliò, e chiese aiuto proprio a lui.',
    '«Ho bisogno di qualcuno che guardi bene», disse. «Qualcuno che non si accontenti della prima occhiata.»',
    'L’elfo salì sull’ultimo gradino, si sistemò il berretto e guardò giù, nella stanza.',
    'E vide due bambini, con gli occhi curiosi, svegli, pieni di domande.',
    '«Eccoli», sussurrò l’elfo. «Sono loro la squadra giusta.»',
    'Da quella sera l’elfo li guarda dall’alto, e ogni tanto lascia per loro qualcosa da scoprire.',
    'Ma attenzione: le sue sorprese si trovano solo guardando bene, fino all’ultimo dettaglio.',
    'E l’elfo? Ha un solo desiderio: che qualcuno, finalmente, gli regali un nome.'
  ].map(function (t) { return { t: t, v: 1 }; }) };
  var LUCINA = { tipo: 'leggi', titolo: 'La lucina che vedeva l’invisibile', strofe: 2, righe: [
    'In una casa piena di lampade grandi viveva una lucina piccola piccola.',
    'Era così piccola che di giorno nessuno si accorgeva di lei.',
    'Le lampade grandi brillavano forte e dicevano: «Noi sì che siamo importanti!»',
    'La lucina non rispondeva. Aspettava.',
    'Una sera di dicembre, all’improvviso, in tutta la casa andò via la corrente.',
    'Le lampade grandi si spensero tutte insieme, e il buio riempì le stanze.',
    'Nel silenzio qualcuno sussurrò: «E adesso? Non si vede più niente…»',
    'Fu allora che la lucina piccola fece la sua parte: si accese.',
    'Era solo un puntino, ma nel buio si vedeva benissimo.',
    'Illuminò un foglio bianco sul tavolo, e sul foglio comparvero parole che prima non c’erano.',
    'Perché certe cose non si vedono con la luce forte: serve la luce giusta.',
    'Da quella sera, in quella casa, nessuno disse più che le cose piccole non contano.',
    'E quando torna il buio, tutti cercano lei: la lucina che vede l’invisibile.'
  ].map(function (t) { return { t: t, v: 1 }; }) };
  var LUCCIOLE = { tipo: 'leggi', titolo: 'Il sentiero delle lucciole', strofe: 2, righe: [
    'Nel bosco, quando calava la notte, i piccoli animali avevano paura di perdersi.',
    'Il sentiero era lungo, pieno di curve, e al buio sembrava sparire.',
    'Una sera una lucciola ebbe un’idea: «Mettiamoci in fila, una dopo l’altra».',
    'La prima si fermò all’inizio del sentiero, e si accese.',
    'La seconda si fermò un po’ più avanti, proprio dove la strada girava.',
    'E così la terza, la quarta, la quinta: ognuna al suo posto, nell’ordine giusto.',
    'Da lontano sembravano soltanto puntini sparsi.',
    'Ma chi le seguiva una alla volta, senza saltarne nessuna, trovava sempre la strada di casa.',
    'Un giorno un leprotto impaziente provò a correre dritto verso l’ultima luce.',
    'Inciampò nei rovi, girò in tondo, e alla fine dovette tornare indietro dalla prima.',
    '«Ho capito», disse ridendo. «Al buio non conta correre: conta l’ordine.»',
    'Da allora, ogni sera, le lucciole si accendono una dopo l’altra.',
    'E nel bosco nessuno si perde più.'
  ].map(function (t) { return { t: t, v: 1 }; }) };
  var CIARAMELLE = { tipo: 'ascolta', titolo: 'Le ciaramelle', autore: 'Giovanni Pascoli', voce: 'Nonno Ben', audioSigla: '/audio/r/ciaramelle_s.mp3?v=1', offset: 6.15, strofe: 2,
    righe: [
      "Udii tra il sonno le ciaramelle,",
      "ho udito un suono di ninne nanne.",
      "Ci sono in cielo tutte le stelle,",
      "ci sono i lumi nelle capanne.",
      "Sono venute dai monti oscuri",
      "le ciaramelle senza dir niente;",
      "hanno destata ne’ suoi tuguri",
      "tutta la buona povera gente.",
      "Ognuno è sorto dal suo giaciglio;",
      "accende il lume sotto la trave:",
      "sanno quei lumi d’ombra e sbadiglio,",
      "di cauti passi, di voce grave.",
      "Le pie lucerne brillano intorno",
      "là nella casa, qua su la siepe:",
      "sembra la terra, prima del giorno,",
      "un piccoletto grande presepe.",
      "Nel cielo azzurro tutte le stelle",
      "paion restare come in attesa;",
      "ed ecco alzare le ciaramelle",
      "il loro dolce suono di chiesa."
    ].map(function (t) { return { t: t, v: 1 }; }),
    tempi: [18.75, 21.58, 24.57, 27.25, 30.64, 32.53, 35.28, 37.32, 40.42, 43.35, 45.9, 48.59, 51.95, 54.33, 57.34, 59.92, 63.07, 65.4, 68.1, 70.06],
    fine: 77.40 };
  var JINGLE = { tipo: 'canto', titolo: 'Jingle Bells', audioSigla: '/audio/r/jingle_s.mp3?v=2', offset: 8.16,
    etichette: ['Strofa', 'Ritornello'],
    righe: [{"t": "Dashing through the snow,", "v": 1}, {"t": "in a one-horse open sleigh,", "v": 1}, {"t": "o’er the fields we go,", "v": 1}, {"t": "laughing all the way.", "v": 1}, {"t": "Bells on bobtail ring,", "v": 1}, {"t": "making spirits bright,", "v": 1}, {"t": "what fun it is to ride and sing", "v": 1}, {"t": "a sleighing song tonight!", "v": 1}, {"t": "Jingle bells, jingle bells,", "v": 2}, {"t": "jingle all the way!", "v": 2}, {"t": "Oh, what fun it is to ride", "v": 2}, {"t": "in a one-horse open sleigh, hey!", "v": 2}, {"t": "Jingle bells, jingle bells,", "v": 2}, {"t": "jingle all the way!", "v": 2}, {"t": "Oh, what fun it is to ride", "v": 2}, {"t": "in a one-horse open sleigh!", "v": 2}],
    tempi: [0.0, 2.02, 4.62, 6.92, 9.23, 11.54, 13.56, 15.87, 18.46, 20.77, 23.08, 25.1, 27.69, 30.0, 32.31, 34.33],
    fine: 36.92, strofe: 2 };
  var QUADERNO = { tipo: 'leggi', titolo: 'Il quaderno che aspettava i colori', strofe: 2, righe: [
    'In fondo a uno scaffale viveva un quaderno grande, con tante pagine bianche.',
    'Gli altri libri lo guardavano e ridevano: «Che noia, sei vuoto! Non hai niente da raccontare».',
    'Il quaderno non sapeva cosa rispondere. Sfogliava le sue pagine e vedeva solo bianco, bianco, bianco.',
    'Una sera di dicembre, due mani lo presero dallo scaffale e lo aprirono sul tavolo.',
    'Sulla prima pagina comparve una carta, e accanto una foto: due bambini che ridevano vicino a un calendario di legno.',
    'Il quaderno sentì un piccolo solletico, proprio lì, dove avevano attaccato il primo ricordo.',
    'La sera dopo arrivò un’altra carta, poi un’altra ancora, e una pagina alla volta il bianco cominciò a riempirsi.',
    'C’erano nomi scritti con le penne più belle, torce accese nel buio, stelle che parlavano via radio.',
    'Gli altri libri smisero di ridere: «Ma da dove arriva tutta questa roba?», chiesero curiosi.',
    '«Non lo so di preciso», rispose il quaderno. «So solo che ogni sera qualcuno mi regala un pezzetto della sua giornata.»',
    'Una notte, mentre tutti dormivano, il quaderno si sfogliò da solo, piano piano, dall’inizio alla fine.',
    'E capì una cosa importante: non era mai stato vuoto. Stava solo aspettando.',
    'Aspettava le persone giuste, le sere giuste, e i ricordi che solo loro potevano dargli.',
    'Da quella notte il quaderno non vede l’ora che arrivi domani: ci sono ancora tante pagine da colorare.'
  ].map(function (t) { return { t: t, v: 1 }; }) };
  var SEDIA = { tipo: 'leggi', titolo: 'La sedia in più', strofe: 2, righe: [
    'C’era una volta una squadra di esploratori che ogni sera si riuniva attorno a un vecchio tavolo.',
    'Ognuno aveva la sua sedia e il suo compito: chi guardava le mappe, chi accendeva la lanterna.',
    'Ma vicino alla finestra c’era una sedia che nessuno usava mai.',
    '«Di chi è quella sedia?» chiese un giorno il più piccolo.',
    '«Di qualcuno che non sa ancora di essere dei nostri», rispose il capo.',
    'Così ogni sera la squadra lasciava sulla sedia una tazza calda, per sicurezza.',
    'E ogni mattina la tazza era fredda, e la sedia vuota.',
    'Finché una sera, mentre fuori nevicava, qualcuno bussò alla porta.',
    'Era una persona che conoscevano da sempre, ma che non avevano mai invitato al tavolo.',
    '«Siediti», dissero tutti insieme. «Ti stavamo aspettando.»',
    'E da quella sera la squadra fu un po’ più grande, e la lanterna un po’ più luminosa.'
  ].map(function (t) { return { t: t, v: 1 }; }) };
  var DUEMETA = { tipo: 'leggi', titolo: 'Le due metà', strofe: 2, righe: [
    'C’erano una volta due amici che abitavano ai due lati di un fiume.',
    'Un giorno trovarono una vecchia mappa, strappata proprio a metà.',
    'Ognuno ne prese un pezzo e lo portò a casa.',
    'Il primo vedeva un bosco, una collina e una freccia che non portava da nessuna parte.',
    'Il secondo vedeva un ponte, una grotta e una croce rossa in mezzo al nulla.',
    'Per giorni ognuno provò a capire la sua metà, da solo.',
    'Ma da solo nessuno dei due arrivava da qualche parte.',
    'Allora una mattina si incontrarono sul ponte, ognuno con il suo pezzo in mano.',
    'Avvicinarono le due metà, e il bordo strappato combaciava perfettamente.',
    'La freccia del primo arrivava proprio alla croce del secondo.',
    'E capirono che certe cose si vedono intere solo quando si mettono insieme.'
  ].map(function (t) { return { t: t, v: 1 }; }) };
  var PRESEPIO = { tipo: 'ascolta', titolo: 'Il presepio', autore: 'Gabriele D’Annunzio', voce: 'Nonno Ben', audioSigla: '/audio/r/presepio_s.mp3?v=1', offset: 6.15, strofe: 2,
    righe: [
      "A Ceppo si faceva un presepino",
      "con la sua brava stella inargentata,",
      "coi Magi, coi pastori, per benino",
      "e la campagna tutta infarinata.",
      "La sera io recitavo un sermoncino",
      "con una voce da messa cantata,",
      "e per quel mio garbetto birichino",
      "buscavo baci e pezzi di schiacciata.",
      "Poi verso tardi tu m’accompagnavi",
      "alla nonna con dir: «Stanotte l’Angelo",
      "ti porterà chi sa che bei regali!».",
      "E mentre i sogni m’arridean soavi,",
      "tu piano, piano mi venivi a mettere",
      "confetti e soldarelli fra’ i guanciali."
    ].map(function (t) { return { t: t, v: 1 }; }),
    tempi: [18.32, 20.96, 23.6, 26.52, 29.28, 31.84, 34.16, 36.4, 39.48, 42.0, 45.12, 47.92, 50.76, 53.52],
    fine: 57.5 };
  var WEWISH = { tipo: 'canto', titolo: 'We Wish You a Merry Christmas', audioSigla: '/audio/r/wewish_s.mp3?v=1', offset: 8.16,
    righe: [{"t": "We wish you a merry Christmas,", "v": 1}, {"t": "we wish you a merry Christmas,", "v": 1}, {"t": "we wish you a merry Christmas", "v": 1}, {"t": "and a happy New Year!", "v": 1}, {"t": "Good tidings we bring", "v": 1}, {"t": "to you and your kin;", "v": 1}, {"t": "good tidings for Christmas", "v": 1}, {"t": "and a happy New Year!", "v": 1}, {"t": "Oh, bring us some figgy pudding,", "v": 2}, {"t": "oh, bring us some figgy pudding,", "v": 2}, {"t": "oh, bring us some figgy pudding", "v": 2}, {"t": "and bring it right here!", "v": 2}, {"t": "Good tidings we bring", "v": 2}, {"t": "to you and your kin;", "v": 2}, {"t": "good tidings for Christmas", "v": 2}, {"t": "and a happy New Year!", "v": 2}],
    tempi: [0.04, 2.35, 4.66, 6.97, 9.27, 11.59, 13.89, 16.21, 18.52, 20.83, 23.14, 25.45, 27.75, 30.07, 32.37, 34.69],
    fine: 36.9, strofe: 2 };
  var DECK = { tipo: 'canto', titolo: 'Deck the Halls', audioSigla: '/audio/r/deck_s.mp3?v=1', offset: 9.02,
    etichette: ['Prima strofa', 'Seconda strofa', 'Terza strofa'],
    righe: [{"t": "Deck the halls with boughs of holly,", "v": 1}, {"t": "Fa la la la la, la la la la.", "v": 1}, {"t": "’Tis the season to be jolly,", "v": 1}, {"t": "Fa la la la la, la la la la.", "v": 1}, {"t": "Don we now our gay apparel,", "v": 1}, {"t": "Fa la la, la la la, la la la.", "v": 1}, {"t": "Troll the ancient Yuletide carol,", "v": 1}, {"t": "Fa la la la la, la la la la!", "v": 1}, {"t": "See the blazing Yule before us,", "v": 2}, {"t": "Fa la la la la, la la la la.", "v": 2}, {"t": "Strike the harp and join the chorus,", "v": 2}, {"t": "Fa la la la la, la la la la.", "v": 2}, {"t": "Follow me in merry measure,", "v": 2}, {"t": "Fa la la, la la la, la la la.", "v": 2}, {"t": "While I tell of Yuletide treasure,", "v": 2}, {"t": "Fa la la la la, la la la la!", "v": 2}, {"t": "Fast away the old year passes,", "v": 3}, {"t": "Fa la la la la, la la la la.", "v": 3}, {"t": "Hail the new, ye lads and lasses,", "v": 3}, {"t": "Fa la la la la, la la la la.", "v": 3}, {"t": "Sing we joyous, all together,", "v": 3}, {"t": "Fa la la, la la la, la la la.", "v": 3}, {"t": "Heedless of the wind and weather,", "v": 3}, {"t": "Fa la la la la, la la la la!", "v": 3}],
    tempi: [0.04, 3.28, 6.53, 9.77, 13.01, 16.26, 19.5, 22.75, 25.99, 29.23, 32.48, 35.72, 38.96, 42.21, 45.45, 48.7, 51.94, 55.18, 58.43, 61.67, 64.92, 68.16, 71.4, 74.65],
    fine: 78.0, strofe: 3 };
  var TANN = { tipo: 'canto', titolo: 'O Christmas Tree (O Tannenbaum)', audioSigla: '/audio/r/tann_s.mp3?v=1', offset: 9.57,
    etichette: ['Prima strofa', 'Seconda strofa', 'Terza strofa'],
    righe: [{"t": "O Christmas tree, O Christmas tree,", "v": 1}, {"t": "how lovely are thy branches!", "v": 1}, {"t": "Not only green when summer’s here,", "v": 1}, {"t": "but also when ’tis cold and drear.", "v": 1}, {"t": "O Christmas tree, O Christmas tree,", "v": 1}, {"t": "how lovely are thy branches!", "v": 1}, {"t": "O Christmas tree, O Christmas tree,", "v": 2}, {"t": "much pleasure thou can’st give me!", "v": 2}, {"t": "How often has the Christmas tree", "v": 2}, {"t": "afforded me the greatest glee!", "v": 2}, {"t": "O Christmas tree, O Christmas tree,", "v": 2}, {"t": "much pleasure thou can’st give me!", "v": 2}, {"t": "O Christmas tree, O Christmas tree,", "v": 3}, {"t": "thy candles shine out brightly!", "v": 3}, {"t": "Each bough doth hold its tiny light", "v": 3}, {"t": "that makes each toy to sparkle bright.", "v": 3}, {"t": "O Christmas tree, O Christmas tree,", "v": 3}, {"t": "thy candles shine out brightly!", "v": 3}],
    tempi: [0.07, 3.86, 7.3, 11.52, 15.4, 19.18, 23.71, 27.5, 30.94, 35.16, 39.04, 42.82, 47.35, 51.14, 54.58, 58.8, 62.68, 66.46],
    fine: 71.3, strofe: 3 };
  var STANZA = { tipo: 'leggi', titolo: 'La stanza che non voleva dormire', strofe: 2, righe: [
    'C’era una volta una cameretta che, di notte, non riusciva a dormire.',
    'Di giorno era piena di voci, di risate, di zaini buttati per terra e di calzini spaiati.',
    'Ma la sera, quando la luce si spegneva, diventava silenziosa silenziosa.',
    '«Tutti dormono», pensava la cameretta, «e io resto qui, al buio, da sola.»',
    'Le provò tutte: contò i libri sullo scaffale, ascoltò il ticchettio del termosifone, guardò le ombre sul soffitto.',
    'Ma il sonno non arrivava mai.',
    'Una sera, dalla finestra, entrò un piccolo raggio di luna.',
    '«Perché sei ancora sveglia?» le chiese il raggio.',
    '«Perché nessuno mi dà mai la buonanotte», rispose la cameretta.',
    'Il raggio sorrise, e si posò piano sul cuscino dei due bambini che dormivano lì.',
    '«Guarda meglio», le disse. «Ogni sera, prima di chiudere gli occhi, ti respirano accanto. È il loro modo di dirti buonanotte.»',
    'Da quella notte la cameretta imparò ad ascoltare i respiri, uno lento e uno un po’ più veloce.',
    'E si addormentò anche lei, cullata, come la stanza più fortunata del mondo.'
  ].map(function (t) { return { t: t, v: 1 }; }) };
  var NEVE = { tipo: 'leggi', titolo: 'Silenzio di neve', strofe: 2, righe: [{"t": "Quando la neve scende piano piano,", "v": 1}, {"t": "non fa rumore, non tende la mano:", "v": 1}, {"t": "si posa sui tetti, sui rami, sui prati,", "v": 1}, {"t": "e copre di bianco i sentieri passati.", "v": 1}, {"t": "La notte ha una voce sottile sottile,", "v": 1}, {"t": "la sente soltanto chi ha il cuore gentile:", "v": 1}, {"t": "il passo di un gatto, il respiro del mare,", "v": 1}, {"t": "la stella che brilla e non sa di brillare.", "v": 1}, {"t": "Stasera, squadra, teniamo il segreto:", "v": 1}, {"t": "un dito sul naso, un passo più quieto.", "v": 1}, {"t": "Perché nel silenzio, se tendi l’orecchio,", "v": 1}, {"t": "Natale bussa piano, come un amico vecchio.", "v": 1}] };
  var GOZZANO = { tipo: 'ascolta', titolo: 'È nato! Alleluia!', autore: 'Guido Gozzano', voce: 'Nonno Ben', audioSigla: '/audio/r/gozzano_s.mp3?v=1', cervello: 's23_rito', ritardo: 7.5, offset: 6.15, strofe: 2,
    righe: ["È nato il Sovrano Bambino,", "è nato! Alleluia, alleluia!", "La notte che già fu sì buia", "risplende d’un astro divino.", "Orsù, cornamuse, più gaie", "suonate! Squillate, campane!", "Venite, pastori e massaie,", "o genti vicine e lontane!", "Non sete, non molli tappeti,", "ma, come nei libri hanno detto", "da quattromill’anni i profeti,", "un poco di paglia ha per letto.", "Da quattromill’anni s’attese", "quest’ora su tutte le ore.", "È nato, è nato il Signore!", "È nato nel nostro paese!", "Risplende d’un astro divino", "la notte che già fu sì buia.", "È nato il Sovrano Bambino.", "È nato! Alleluia, alleluia!"],
    tempi: [4.4, 6.68, 10.08, 12.24, 14.56, 16.72, 19.28, 21.28, 23.8, 26.4, 28.24, 30.4, 32.72, 34.72, 36.88, 39.28, 41.36, 43.28, 45.72, 47.92],
    fine: 51.6 };
  var PASCOLI_NEVE = { tipo: 'ascolta', titolo: 'Lenta la neve fiocca', autore: 'Giovanni Pascoli', voce: 'Nonno Ben', audioSigla: '/audio/r/neve_s.mp3?v=1', offset: 6.15, strofe: 2,
    righe: ["Lenta la neve fiocca, fiocca, fiocca.", "Senti: una zana dondola pian piano.", "Un bimbo piange, il piccol dito in bocca;", "canta una vecchia, il mento sulla mano.", "La vecchia canta: «Intorno al tuo lettino", "c’è rose e gigli, tutto un bel giardino».", "Nel bel giardino il bimbo s’addormenta.", "La neve fiocca lenta, lenta, lenta."],
    tempi: [4.56, 9.44, 13.04, 16.32, 19.52, 22.72, 26.24, 29.65],
    fine: 34.3 };
  var FARO = { tipo: 'ascolta', titolo: 'Il faro che si spense', autore: 'una storia del calendario', voce: 'Nonno Ben', audioSigla: '/audio/r/faro_s.mp3?v=1', offset: 6.15, strofe: 2,
    righe: ["C'era una volta, su uno scoglio in mezzo al mare, un faro piccolo piccolo.", "Non era il faro più alto, né il più famoso.", "Ma ogni sera, quando il sole andava a dormire, lui accendeva la sua luce.", "E la luce girava, girava, e diceva alle barche: «Di qua c'è la roccia. Di là c'è il porto. Seguitemi.»", "Sullo scoglio, in una casetta bianca, vivevano due fratelli: Tea e Nico.", "Tea era la più grande, e sapeva sempre dove si trovavano le cose.", "Nico era il più piccolo, e sapeva sempre ascoltare i rumori del mare.", "Una notte d'inverno, il vento cominciò a soffiare forte.", "Le onde salivano, salivano, e il cielo era nero come l'inchiostro.", "E proprio quella notte… il faro fece un rumore strano.", "Un clic. Un ronzio. Un altro clic.", "E poi… buio.", "Tea guardò fuori dalla finestra: «Il faro si è spento!»", "Nico tese l'orecchio: «Sento una barca. È là fuori, e non vede la roccia!»", "I due fratelli si guardarono. Avevano paura, ma non tanta da restare fermi.", "Presero la torcia, si misero i cappotti, e salirono la scala a chiocciola del faro.", "Centoventi gradini. Al buio. Uno alla volta.", "In cima trovarono il vecchio guardiano, nonno Ugo, con le mani piene di attrezzi.", "«Si è bruciato un pezzo» disse il nonno. «Il ricambio c'è, ma da solo non ce la faccio:", "le mie mani tremano, e i miei occhi non vedono più bene.»", "«Allora ti aiutiamo noi» disse Tea.", "Nico teneva la torcia. Tea passava gli attrezzi. Il nonno avvitava, piano piano.", "Fuori il vento urlava, e la barca si avvicinava alla roccia.", "«Ancora un giro di vite…» disse il nonno. «Ecco. Adesso… accendete voi.»", "Tea e Nico misero insieme le mani sull'interruttore. Uno… due… tre!", "E la luce tornò. Più forte di prima.", "Girò sul mare, trovò la piccola barca, e le disse: «Di qua c'è la roccia. Di là c'è il porto. Seguimi.»", "La barca girò, piano piano, ed entrò nel porto sana e salva.", "Quella notte, nonno Ugo disse una cosa che Tea e Nico non dimenticarono mai:", "«Un faro non si accende da solo. Ci vuole sempre qualcuno che sale le scale al buio.»", "E da allora, ogni volta che il faro faceva un clic strano, i due fratelli erano già pronti.", "Con la torcia carica."],
    tempi: [2.39, 8.01, 11.23, 16.22, 24.18, 30.15, 34.74, 39.81, 44.03, 49.43, 54.66, 57.31, 58.39, 63.23, 68.94, 74.7, 80.24, 83.31, 90.76, 96.75, 101.16, 103.87, 110.38, 114.96, 121.34, 125.58, 127.22, 137.49, 142.82, 148.52, 154.85, 160.37],
    fine: 162.9 };
  var ADESTE = { tipo: 'canto', titolo: 'Adeste fideles', audioSigla: '/audio/r/adeste_s.mp3?v=1', offset: 8.7,
    etichette: ['Prima volta', 'Ora tutti insieme, più forte!'],
    righe: [{"t": "Adeste fideles,", "v": 1}, {"t": "laeti triumphantes,", "v": 1}, {"t": "venite, venite in Bethlehem.", "v": 1}, {"t": "Natum videte", "v": 1}, {"t": "Regem angelorum.", "v": 1}, {"t": "Venite adoremus,", "v": 1}, {"t": "venite adoremus,", "v": 1}, {"t": "venite adoremus", "v": 1}, {"t": "Dominum.", "v": 1}, {"t": "Adeste fideles,", "v": 2}, {"t": "laeti triumphantes,", "v": 2}, {"t": "venite, venite in Bethlehem.", "v": 2}, {"t": "Natum videte", "v": 2}, {"t": "Regem angelorum.", "v": 2}, {"t": "Venite adoremus,", "v": 2}, {"t": "venite adoremus,", "v": 2}, {"t": "venite adoremus", "v": 2}, {"t": "Dominum.", "v": 2}],
    tempi: [0.07, 5.27, 10.47, 20.87, 26.07, 31.27, 33.87, 36.47, 40.9, 46.94, 52.14, 57.34, 67.74, 72.94, 78.14, 80.74, 83.34, 87.77],
    fine: 92.6, strofe: 2 };
  var NOTTE = { tipo: 'ascolta', titolo: 'La notte santa', autore: 'Guido Gozzano', voce: 'Nonno Ben', audioSigla: '/audio/r/notte_s.mp3?v=1', offset: 6.15, strofe: 2,
    righe: ["Consolati, Maria, del tuo pellegrinare!", "Siam giunti. Ecco Betlemme ornata di trofei.", "Presso quell'osteria potremo riposare,", "ché troppo stanco sono e troppo stanca sei.", "Il campanile scocca lentamente le sei.", "«Avete un po' di posto, o voi del Caval Grigio?", "Un po' di posto per me e per Giuseppe?»", "«Signori, ce ne duole: è notte di prodigio;", "son troppi i forestieri; le stanze ho piene zeppe.»", "Il campanile scocca lentamente le sette.", "«Oste del Moro, avete un rifugio per noi?", "Mia moglie più non regge ed io son così rotto!»", "«Tutto l'albergo ho pieno, soppalchi e ballatoi:", "tentate al Cervo Bianco, quell'osteria più sotto.»", "Il campanile scocca lentamente le otto.", "«O voi del Cervo Bianco, un sottoscala almeno", "avete per dormire? Non ci mandate altrove!»", "«S'attende la cometa. Tutto l'albergo ho pieno", "d'astronomi e di dotti, qui giunti d'ogni dove.»", "Il campanile scocca lentamente le nove.", "«Ostessa dei Tre Merli, pietà d'una sorella!", "Pensate in quale stato e quanta strada feci!»", "«Ma fin sui tetti ho gente: attendono la stella.", "Son negromanti, magi persiani, egizi, greci…»", "Il campanile scocca lentamente le dieci.", "«Oste di Cesarea…» «Un vecchio falegname?", "Albergarlo? Sua moglie? Albergarli per niente?", "L'albergo è tutto pieno di cavalieri e dame:", "non amo la miscela dell'alta e bassa gente.»", "Il campanile scocca le undici lentamente.", "La neve! Ecco una stalla! Avrà posto per due?", "Che freddo! Siamo a sosta. Ma quanta neve, quanta!", "Un po' ci scalderanno quell'asino e quel bue…", "Maria già trascolora, divinamente affranta…", "Il campanile scocca la Mezzanotte Santa.", "È nato! Alleluja! Alleluja!", "È nato il Sovrano Bambino.", "La notte, che già fu sì buia,", "risplende d'un astro divino.", "Orsù, cornamuse, più gaie", "suonate; squillate, campane!", "Venite, pastori e massaie,", "o genti vicine e lontane!", "Non sete, non molli tappeti,", "ma, come nei libri hanno detto", "da quattro mill'anni i Profeti,", "un poco di paglia ha per letto.", "Per quattro mill'anni s'attese", "quest'ora su tutte le ore.", "È nato! È nato il Signore!", "È nato nel nostro paese!", "Risplende d'un astro divino", "la notte che già fu sì buia.", "È nato il Sovrano Bambino.", "È nato! Alleluja! Alleluja!"],
    tempi: [3.37, 6.49, 10.45, 12.81, 16.65, 20.09, 23.13, 25.77, 29.29, 33.29, 36.81, 39.65, 43.2, 46.85, 50.17, 53.53, 56.65, 59.93, 63.16, 66.73, 70.01, 73.09, 76.33, 80.09, 84.22, 87.45, 90.49, 94.09, 96.97, 100.17, 103.77, 107.57, 112.17, 115.25, 118.65, 122.09, 125.45, 127.61, 129.85, 132.01, 134.09, 136.57, 138.57, 140.81, 143.29, 145.13, 147.21, 149.61, 151.53, 153.61, 156.17, 158.17, 159.93, 162.25, 164.49],
    fine: 167.6 };
  var SILENT = { tipo: 'canto', titolo: 'Silent Night', audioSigla: '/audio/r/silent_s.mp3?v=2', offset: 8.55,
    etichette: ['Prima strofa', 'Seconda strofa', 'Terza strofa, a voce bassa…'],
    righe: [{"t": "Silent night,", "v": 1}, {"t": "holy night,", "v": 1}, {"t": "All is calm,", "v": 1}, {"t": "all is bright,", "v": 1}, {"t": "Round yon Virgin,", "v": 1}, {"t": "Mother and Child,", "v": 1}, {"t": "Holy Infant so", "v": 1}, {"t": "tender and mild,", "v": 1}, {"t": "Sleep in heavenly peace,", "v": 1}, {"t": "sleep in heavenly peace.", "v": 1}, {"t": "Silent night,", "v": 2}, {"t": "holy night,", "v": 2}, {"t": "Shepherds quake", "v": 2}, {"t": "at the sight;", "v": 2}, {"t": "Glories stream from", "v": 2}, {"t": "heaven afar,", "v": 2}, {"t": "Heavenly hosts sing", "v": 2}, {"t": "Alleluia!", "v": 2}, {"t": "Christ the Saviour is born,", "v": 2}, {"t": "Christ the Saviour is born.", "v": 2}, {"t": "Silent night,", "v": 3}, {"t": "holy night,", "v": 3}, {"t": "Son of God,", "v": 3}, {"t": "love's pure light,", "v": 3}, {"t": "Radiant beams from", "v": 3}, {"t": "Thy holy face", "v": 3}, {"t": "With the dawn of", "v": 3}, {"t": "redeeming grace,", "v": 3}, {"t": "Jesus, Lord, at Thy birth,", "v": 3}, {"t": "Jesus, Lord, at Thy birth.", "v": 3}],
    tempi: [0.02, 3.77, 7.53, 11.28, 15.03, 18.79, 22.54, 26.29, 30.05, 37.55, 45.02, 48.77, 52.53, 56.28, 60.03, 63.79, 67.54, 71.29, 75.05, 82.55, 90.02, 93.77, 97.53, 101.28, 105.03, 108.79, 112.54, 116.29, 120.05, 127.55],
    fine: 135.6, strofe: 3 };
  var JINGLE4 = { tipo: 'canto', titolo: 'Jingle Bells (tutte le strofe)', audioSigla: '/audio/r/jingle4_s.mp3?v=1', offset: 8.16,
    etichette: ["Strofa 1", "Ritornello", "Strofa 2", "Ritornello", "Strofa 3", "Ritornello", "Strofa 4", "Ritornello"],
    righe: [{"t": "Dashing through the snow,", "v": 1}, {"t": "in a one-horse open sleigh,", "v": 1}, {"t": "o’er the fields we go,", "v": 1}, {"t": "laughing all the way.", "v": 1}, {"t": "Bells on bobtail ring,", "v": 1}, {"t": "making spirits bright,", "v": 1}, {"t": "what fun it is to ride and sing", "v": 1}, {"t": "a sleighing song tonight!", "v": 1}, {"t": "Jingle bells, jingle bells,", "v": 2}, {"t": "jingle all the way!", "v": 2}, {"t": "Oh, what fun it is to ride", "v": 2}, {"t": "in a one-horse open sleigh, hey!", "v": 2}, {"t": "Jingle bells, jingle bells,", "v": 2}, {"t": "jingle all the way!", "v": 2}, {"t": "Oh, what fun it is to ride", "v": 2}, {"t": "in a one-horse open sleigh!", "v": 2}, {"t": "A day or two ago", "v": 3}, {"t": "I thought I’d take a ride,", "v": 3}, {"t": "and soon Miss Fanny Bright", "v": 3}, {"t": "was seated by my side.", "v": 3}, {"t": "The horse was lean and lank,", "v": 3}, {"t": "misfortune seemed his lot,", "v": 3}, {"t": "he got into a drifted bank", "v": 3}, {"t": "and we, we got upset!", "v": 3}, {"t": "Jingle bells, jingle bells,", "v": 4}, {"t": "jingle all the way!", "v": 4}, {"t": "Oh, what fun it is to ride", "v": 4}, {"t": "in a one-horse open sleigh, hey!", "v": 4}, {"t": "Jingle bells, jingle bells,", "v": 4}, {"t": "jingle all the way!", "v": 4}, {"t": "Oh, what fun it is to ride", "v": 4}, {"t": "in a one-horse open sleigh!", "v": 4}, {"t": "A day or two ago,", "v": 5}, {"t": "the story I must tell,", "v": 5}, {"t": "I went out on the snow", "v": 5}, {"t": "and on my back I fell.", "v": 5}, {"t": "A gent was riding by", "v": 5}, {"t": "in a one-horse open sleigh,", "v": 5}, {"t": "he laughed as there I sprawling lie,", "v": 5}, {"t": "but quickly drove away!", "v": 5}, {"t": "Jingle bells, jingle bells,", "v": 6}, {"t": "jingle all the way!", "v": 6}, {"t": "Oh, what fun it is to ride", "v": 6}, {"t": "in a one-horse open sleigh, hey!", "v": 6}, {"t": "Jingle bells, jingle bells,", "v": 6}, {"t": "jingle all the way!", "v": 6}, {"t": "Oh, what fun it is to ride", "v": 6}, {"t": "in a one-horse open sleigh!", "v": 6}, {"t": "Now the ground is white,", "v": 7}, {"t": "go it while you’re young,", "v": 7}, {"t": "take the girls tonight", "v": 7}, {"t": "and sing this sleighing song.", "v": 7}, {"t": "Just get a bob-tailed bay,", "v": 7}, {"t": "two-forty as his speed,", "v": 7}, {"t": "hitch him to an open sleigh", "v": 7}, {"t": "and crack! you’ll take the lead!", "v": 7}, {"t": "Jingle bells, jingle bells,", "v": 8}, {"t": "jingle all the way!", "v": 8}, {"t": "Oh, what fun it is to ride", "v": 8}, {"t": "in a one-horse open sleigh, hey!", "v": 8}, {"t": "Jingle bells, jingle bells,", "v": 8}, {"t": "jingle all the way!", "v": 8}, {"t": "Oh, what fun it is to ride", "v": 8}, {"t": "in a one-horse open sleigh!", "v": 8}],
    tempi: [0.0, 2.02, 4.62, 6.92, 9.23, 11.54, 13.56, 15.87, 18.46, 20.77, 23.08, 25.1, 27.69, 30.0, 32.31, 34.33, 36.92, 38.94, 41.54, 43.84, 46.15, 48.46, 50.48, 52.79, 55.38, 57.69, 60.0, 62.02, 64.61, 66.92, 69.23, 71.25, 73.85, 75.87, 78.47, 80.77, 83.08, 85.39, 87.41, 89.72, 92.31, 94.62, 96.93, 98.95, 101.54, 103.85, 106.16, 108.18, 110.77, 112.79, 115.39, 117.69, 120.0, 122.31, 124.33, 126.64, 129.23, 131.54, 133.85, 135.87, 138.46, 140.77, 143.08, 145.1],
    fine: 147.69, strofe: 8 };
  /* notte del 24: tre strofe, la base suona dalle casse del calendario (comando del motore al «Fatto»), il telefono resta muto e mostra il karaoke */
  var T1 = TUSCENDI.tempi, PER = 55.41;
  var TUSCENDI3 = { tipo: 'canto', titolo: 'Tu scendi dalle stelle', audioSigla: '/audio/r/tuscendi3_s.mp3?v=1', offset: 7.7, casse: true, ritardo: 5.5,
    righe: S1.map(function (t) { return { t: t, v: 1 }; }).concat(S2.map(function (t) { return { t: t, v: 2 }; })).concat(S3.map(function (t) { return { t: t, v: 3 }; })),
    tempi: T1.concat(T1.slice(13).map(function (x) { return +(x + PER).toFixed(2); })),
    fine: +(TUSCENDI.fine + PER).toFixed(2), strofe: 3 };
  var RITI = { 1: TUSCENDI, 2: ELFO, 3: LUCINA, 4: LUCCIOLE, 5: CIARAMELLE, 6: JINGLE, 7: QUADERNO, 8: SEDIA, 9: DUEMETA, 10: PRESEPIO, 11: WEWISH, 12: DECK, 13: TANN, 14: STANZA, 15: NEVE, 16: PASCOLI_NEVE, 17: FARO, 18: ADESTE, 19: NOTTE, 20: SILENT, 21: JINGLE4, 23: GOZZANO, 24: TUSCENDI3 };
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
      '.rt-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}.rt-ov .rt-st,.rt-ov .rt-bar{transition:opacity .9s}.rt-hide .rt-st,.rt-hide .rt-bar{opacity:0}' +
      '.rt-lit .rt-star{opacity:.9;transform:scale(1.6)}.rt-tt{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;opacity:0;transition:opacity .7s}.rt-tt.on{opacity:1}' +
      '.rt-tt b{font:600 clamp(30px,6vw,72px) Fredoka,Nunito,sans-serif;color:#ffe3a0;text-shadow:0 0 30px rgba(255,214,120,.6);padding:0 6vw}.rt-tt span{margin-top:12px;font-size:clamp(16px,2.4vw,28px);color:#dfe6ff}' +
      '.rt-cd{color:#E7B54A!important;text-shadow:0 0 24px rgba(255,214,120,.6);font-size:clamp(56px,10vw,130px)!important}' +
      '@media (orientation:portrait){.rt-st{grid-template-columns:1fr;grid-template-rows:auto 1fr;align-items:start;padding:2vh 5vw 18vh;gap:1vh}.rt-pic{width:min(62vw,340px);margin:0 auto}.rt-ly{text-align:center}.rt-cu{font-size:clamp(26px,7.5vw,44px)}.rt-pv,.rt-nx{font-size:clamp(16px,4.6vw,24px)}}';
    document.head.appendChild(s);
  }
  function esc(t) { return String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  /* schermata con le istruzioni per la TV e il pulsante */
  function lancio(el, n, onDone, onSkip) {
    var R = RITI[n];
    if (!R) { onSkip && onSkip(); return false; }
    if (R.casse && window.CS) { gioca(R, onDone); return true; }
    el.innerHTML = '<h1>Il rito della sera</h1>' +
      (R.cervello ? '<div class="box"><b>Stasera niente TV</b>La poesia la recita il calendario, dalle sue casse. Venite tutti vicino al telefono, anche nonni e zii, e seguite le parole qui sullo schermo.</div>' :
      '<div class="box"><b>Collegate un telefono alla TV</b>' +
      '1. Attivate <b style="display:inline;color:#fff;text-transform:none;letter-spacing:0;font-size:inherit">Non disturbare</b> dal Centro di Controllo (scorrete dall’angolo in alto a destra).<br>' +
      '2. Sempre dal Centro di Controllo toccate <b style="display:inline;color:#fff;text-transform:none;letter-spacing:0;font-size:inherit">Duplica schermo</b> e scegliete l’Apple TV.<br>' +
      '3. Girate il telefono in orizzontale e alzate il volume.</div>' +
      '<p class="small">Organizzatevi tra voi: potreste, per esempio, fare a turno.</p>') +
      '<p style="font:600 24px Fredoka,Nunito,sans-serif;color:var(--oro);margin:18px 0 0">' + ISTR[R.tipo] + '</p>' +
      '<button class="btn pulse" id="rt-go">▶ Fai partire</button>' +
      '<button class="btn sec" id="rt-again" style="margin-top:22px">Ascolta di nuovo</button>' +
      '<button class="btn sec" id="rt-skip" style="margin-top:10px;font-size:15px;padding:12px;opacity:.75">Stasera saltiamo il rito</button>';
    document.getElementById('rt-go').onclick = function () { gioca(R, onDone); };
    document.getElementById('rt-again').onclick = function () { var x = this; x.disabled = true; x.textContent = 'Il calendario ripete…'; if (window.CS) CS.api({ a: 'again', p: CS.chi() }).finally(function () { setTimeout(function () { x.disabled = false; x.textContent = 'Ascolta di nuovo'; }, 5000); }); };
    document.getElementById('rt-skip').onclick = function () { if (confirmSkip()) onDone(true); };
    return true;
  }
  function confirmSkip() { return true; }

  function gioca(R, onDone) {
    css();
    var ov = document.createElement('div'); ov.className = 'rt-ov rt-hide';
    ov.innerHTML = '<div class="rt-st"><div class="rt-pic"><img src="/img/albero.webp" alt="" onerror="this.src=\'/img/albero.jpg\'"><span class="rt-star"></span></div>' +
      '<section class="rt-ly" aria-live="polite"><div><p class="rt-ti">' + esc(R.titolo) + '</p><p class="rt-ve" id="rt-ve">' + ISTR[R.tipo] + '</p></div>' +
      '<div class="rt-ln rt-pv" id="rt-pv">&nbsp;</div><div class="rt-ln rt-cu" id="rt-cu"><span id="rt-ct"></span><span class="rt-f" id="rt-cf" aria-hidden="true"></span></div><div class="rt-ln rt-nx" id="rt-nx">&nbsp;</div></section></div>' +
      '<canvas class="rt-fx" id="rt-fx"></canvas><div class="rt-tt" id="rt-tt"><b>' + esc(R.titolo) + '</b><span>' + ISTR[R.tipo].replace('Stasera ', '').replace(/^./, function (c) { return c.toUpperCase(); }) + '</span></div>' +
      '<div class="rt-bar" id="rt-bar"></div>';
    document.body.appendChild(ov);
    var $ = function (id) { return document.getElementById(id); };
    var L = R.righe, N = R.strofe === 1 ? L.filter(function (r) { return r.v === 1; }).length : L.length;
    var OFF = R.tipo !== 'leggi' ? R.offset : 0, fine = R.tipo === 'canto' ? (R.strofe === 1 ? R.tempi[N] - 0.2 : R.fine) : (R.tipo === 'ascolta' ? R.fine : 0), raf = 0, ANT = 0.35, chiuso = false;
    /* un solo lettore audio, avviato nell'istante del tocco: sigla, tic e canto sono nello stesso file */
    var au = new Audio(R.tipo !== 'leggi' ? R.audioSigla : '/audio/r/sigla.mp3'); au.playsInline = true; au.preload = 'auto';
    var tStart = performance.now(), audioOk = false;
    /* sera 23: la voce esce dalle casse del calendario; il telefono resta muto e mostra solo il testo */
    var CERV = !!((R.cervello || R.casse) && window.CS), RIT = CERV ? (R.ritardo || 0) : 0;
    if (CERV) { au.muted = true; if (R.cervello) try { fetch('https://script.google.com/macros/s/AKfycbz1miY9I99etPtwDBb3Lllc3_z4O6n8fuZlp5qjT6iWL9MWs9VLR5CdBmaAmmR3p2RKiA/exec?k=lucciola24&fase=voce&a=' + R.cervello + '&_=' + Date.now(), { mode: 'no-cors', credentials: 'omit' }).catch(function () {}); } catch (e) {} }
    var p = au.play(); if (p && p.then) p.then(function () { audioOk = true; }).catch(function () { blocco(); }); else audioOk = true;
    function blocco() {
      ov.classList.remove('rt-hide');
      $('rt-bar').innerHTML = '<button class="g" id="rt-un">▶ Tocca per far partire la musica</button><button id="rt-stop">Ferma</button>';
      $('rt-un').onclick = function () { au.currentTime = 0; tStart = performance.now(); au.play().then(function () { audioOk = true; barra(); }).catch(function () {}); };
      $('rt-stop').onclick = chiudi;
    }
    function barra() {
      $('rt-bar').innerHTML = (CERV && au.muted ? '<button id="rt-qui">Non sento il calendario: ascolta qui</button>' : '') + '<button id="rt-stop">Ferma</button>'; $('rt-stop').onclick = chiudi;
      if ($('rt-qui')) $('rt-qui').onclick = function () { au.muted = false; RIT = 0; barra(); };
    }
    function chiudi() { chiuso = true; cancelAnimationFrame(raf); try { au.pause(); } catch (e) {} ov.remove(); }
    barra();
    function clock() { return (audioOk && !au.paused ? au.currentTime : (audioOk ? au.currentTime : (performance.now() - tStart) / 1000)) - RIT; }
    var lastI = -2;
    function fit(el) {
      if (R.tipo === 'leggi') return;
      var tr = el.style.transition; el.style.transition = 'none'; el.style.fontSize = ''; el.style.whiteSpace = 'nowrap';
      var w = el.parentNode.clientWidth, sw = el.scrollWidth;
      if (sw > w && w > 0) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * w / sw * 0.96).toFixed(1) + 'px';
      void el.offsetWidth; el.style.transition = tr;
    }
    function show(i, pr) {
      if (i !== lastI) { lastI = i; setTimeout(function () { fit($('rt-pv')); fit($('rt-cu')); fit($('rt-nx')); }, 0); }
      $('rt-pv').textContent = i > 0 ? L[i - 1].t : '\u00a0';
      $('rt-ct').textContent = L[i].t; $('rt-cf').textContent = L[i].t;
      $('rt-nx').textContent = i < N - 1 ? L[i + 1].t : '\u00a0';
      $('rt-cu').style.setProperty('--p', (pr * 100).toFixed(1) + '%');
      if (R.tipo === 'canto') $('rt-ve').textContent = R.etichette ? R.etichette[L[i].v - 1] : (L[i].v === 1 ? 'Prima strofa' : 'Seconda strofa');
    }
    function finito() {
      cancelAnimationFrame(raf); try { au.pause(); } catch (e) {}
      ov.classList.add('rt-done');
      ['rt-pv', 'rt-cu', 'rt-nx'].forEach(function (id) { $(id).style.fontSize = ''; $(id).style.whiteSpace = ''; });
      $('rt-pv').textContent = '\u00a0'; $('rt-ct').textContent = 'Bravissimi!'; $('rt-cf').textContent = 'Bravissimi!'; $('rt-cu').style.setProperty('--p', '100%'); $('rt-cu').classList.remove('rt-cd', 'c2');
      $('rt-nx').textContent = 'La stella vi ha sentiti.'; $('rt-ve').textContent = 'Fine del rito';
      $('rt-bar').innerHTML = '<button class="g" id="rt-ok">Fatto! Ascoltiamo l’indizio</button>';
      $('rt-ok').onclick = function () { ov.remove(); onDone(false); };
    }
    /* scintille */
    var cv = $('rt-fx'), dpr = window.devicePixelRatio || 1, W = ov.clientWidth, H = ov.clientHeight, x = cv.getContext('2d');
    cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cx = W / 2, cy = H / 2, R0 = Math.min(W, H), NOTE = [0.25, 0.58, 0.91, 1.24, 1.57, 1.9];
    function stella(r, ang, al) {
      x.save(); x.translate(cx, cy); x.rotate(ang); x.globalAlpha = al;
      var g = x.createRadialGradient(0, 0, 0, 0, 0, r * 2.6); g.addColorStop(0, 'rgba(255,227,160,.55)'); g.addColorStop(1, 'rgba(255,227,160,0)');
      x.fillStyle = g; x.beginPath(); x.arc(0, 0, r * 2.6, 0, 7); x.fill();
      x.beginPath(); for (var j = 0; j < 10; j++) { var rr = j % 2 ? r * .45 : r, aa = -Math.PI / 2 + j * Math.PI / 5; x.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } x.closePath();
      var g2 = x.createLinearGradient(-r, -r, r, r); g2.addColorStop(0, '#ffe7a8'); g2.addColorStop(.5, '#E7B54A'); g2.addColorStop(1, '#b07d1c');
      x.fillStyle = g2; x.shadowColor = 'rgba(255,214,120,.9)'; x.shadowBlur = r * .6; x.fill(); x.restore();
    }
    var fase = 0, leggiPronta = false;
    (function loop(now) {
      if (chiuso) return;
      var T = clock();
      if (T < 3.4) {
        x.clearRect(0, 0, W, H);
        var gr = Math.min(1, T / 2.6), r = R0 * (.05 + .1 * gr * gr * (3 - 2 * gr)) * (1 + .06 * Math.sin(now / 120));
        var alS = T < .4 ? T / .4 : T < 2.65 ? 1 : Math.max(0, 1 - (T - 2.65) / .4);
        NOTE.forEach(function (tn, k) {
          var age = T - tn; if (age < 0 || age > 1.3) return;
          var rad = R0 * .08 + age * R0 * .55, al = Math.max(0, 1 - age / 1.3);
          for (var j = 0; j < 22; j++) { var aa = j / 22 * Math.PI * 2 + k * .3; x.globalAlpha = al; x.fillStyle = j % 3 ? '#E7B54A' : '#fff6d8'; x.beginPath(); x.arc(cx + Math.cos(aa) * rad, cy + Math.sin(aa) * rad, 2 + 1.5 * (1 - age), 0, 7); x.fill(); }
        });
        if (alS > 0) stella(r, T * .7, alS);
        if (T >= 2.65) { x.globalAlpha = Math.max(0, .85 * (1 - (T - 2.65) / .55)); x.fillStyle = '#ffe3a0'; x.fillRect(0, 0, W, H); }
        x.globalAlpha = 1;
      } else if (fase === 0) { fase = 1; x.clearRect(0, 0, W, H); cv.style.display = 'none'; ov.classList.add('rt-lit'); }
      if (T >= 2.8 && T < 4.6) $('rt-tt').classList.add('on'); else $('rt-tt').classList.remove('on');
      if (T >= 5.0 && fase < 2) { fase = 2; ov.classList.remove('rt-hide'); }
      if (R.tipo === 'leggi') {
        if (T >= 5.0 && !leggiPronta) { leggiPronta = true; leggi(); return; }
        raf = requestAnimationFrame(loop); return;
      }
      if (R.tipo === 'ascolta' && T >= 5.0 && (T < OFF || T - OFF + ANT < R.tempi[0])) {
        $('rt-cu').classList.remove('rt-cd'); $('rt-pv').textContent = '\u00a0'; $('rt-ct').textContent = 'Ascoltate…'; $('rt-cf').textContent = ''; $('rt-nx').textContent = R.voce ? R.voce + ' recita ' + R.autore : '\u00a0'; $('rt-cu').style.setProperty('--p', '0%');
      } else if (T >= 5.0 && T < OFF) {
        var n = T < 5.9 ? 3 : T < 6.8 ? 2 : 1;
        $('rt-cu').classList.add('rt-cd'); $('rt-ct').textContent = n + '…'; $('rt-cf').textContent = ''; $('rt-pv').textContent = '\u00a0'; $('rt-nx').textContent = L[0].t;
      } else if (T >= OFF) {
        $('rt-cu').classList.remove('rt-cd');
        var t = T - OFF;
        if (t >= fine + 0.3 || au.ended) { finito(); return; }
        var i = -1; for (var k2 = 0; k2 < N; k2++) if (t + ANT >= R.tempi[k2]) i = k2;
        if (i >= 0) { var a1 = R.tempi[i], b1 = i + 1 < N ? R.tempi[i + 1] : fine; show(i, Math.max(0, Math.min(1, (t - a1) / (b1 - a1)))); }
      }
      raf = requestAnimationFrame(loop);
    })(performance.now());
    function leggi() {
      /* lettura a turno: una riga alla volta, colori alternati, avanti con un tocco */
      var i = 0;
      var paint = function () { show(i, 1); $('rt-cu').classList.toggle('c2', i % 2 === 1); $('rt-cf').textContent = ''; };
      paint();
      $('rt-bar').innerHTML = '<button id="rt-back">Indietro</button><button class="g" id="rt-next">Avanti</button>';
      $('rt-back').onclick = function () { if (i > 0) { i--; paint(); } };
      $('rt-next').onclick = function () { if (i < N - 1) { i++; paint(); } else finito(); };
    }
  }

  /* sigla del rito: scintille che salgono sulla punta dell'albero, carillon, poi titolo */
  function intro(ov, ac, R, done) {
    ov.classList.add('rt-dim', 'rt-hide');
    var cv = document.createElement('canvas'); cv.className = 'rt-fx'; ov.appendChild(cv);
    var tt = document.createElement('div'); tt.className = 'rt-tt'; tt.innerHTML = '<b>' + esc(R.titolo) + '</b><span>' + ISTR[R.tipo].replace('Stasera ', '').replace(/^./, function (c) { return c.toUpperCase(); }) + '</span>'; ov.appendChild(tt);
    var dpr = window.devicePixelRatio || 1, W = ov.clientWidth, H = ov.clientHeight, x = cv.getContext('2d');
    cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var st = ov.querySelector('.rt-star').getBoundingClientRect(), tx = st.left + st.width / 2, ty = st.top + st.height / 2, P = [], t0 = performance.now();
    for (var k = 0; k < 90; k++) P.push({ x: Math.random() * W, y: H + Math.random() * H * .4, d: .6 + Math.random() * .5, r: 1 + Math.random() * 2.4 });
    sigla(ac);
    (function fr(now) {
      if (!ov.isConnected) return;
      var e = Math.min(1, (now - t0) / 2600); x.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        var q = Math.min(1, e / p.d), ease = q * q * (3 - 2 * q), px = p.x + (tx - p.x) * ease + Math.sin(now / 300 + p.r * 9) * 18 * (1 - q), py = p.y + (ty - p.y) * ease;
        x.globalAlpha = q < 1 ? .9 : Math.max(0, 1 - (e - p.d) * 4); x.fillStyle = Math.random() < .25 ? '#fff6d8' : '#E7B54A';
        x.beginPath(); x.arc(px, py, p.r, 0, 7); x.fill();
      });
      if (e < 1) { requestAnimationFrame(fr); return; }
      x.clearRect(0, 0, W, H); ov.classList.add('rt-lit');
      setTimeout(function () { tt.classList.add('on'); }, 250);
      setTimeout(function () { tt.classList.remove('on'); ov.classList.remove('rt-dim', 'rt-hide'); }, 2500);
      setTimeout(function () { cv.remove(); tt.remove(); done(); }, 3100);
    })(t0);
  }
  function sigla(ac) {
    if (!ac) return;
    try {
      var t = ac.currentTime + .05, out = ac.createGain(); out.gain.value = .9; out.connect(ac.destination);
      var len = ac.sampleRate * 3, nb = ac.createBuffer(1, len, ac.sampleRate), ch = nb.getChannelData(0);
      for (var i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      var ns = ac.createBufferSource(); ns.buffer = nb; var bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2;
      bp.frequency.setValueAtTime(300, t); bp.frequency.exponentialRampToValueAtTime(5000, t + 2.5);
      var ng = ac.createGain(); ng.gain.setValueAtTime(.0001, t); ng.gain.exponentialRampToValueAtTime(.18, t + 2.2); ng.gain.exponentialRampToValueAtTime(.0001, t + 2.8);
      ns.connect(bp); bp.connect(ng); ng.connect(out); ns.start(t); ns.stop(t + 3);
      var bell = function (f, at, v, d) { [1, 2.76, 5.4].forEach(function (m, j) { var o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f * m; g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(v / (j + 1), at + .01); g.gain.exponentialRampToValueAtTime(.0001, at + d / (j + 1)); o.connect(g); g.connect(out); o.start(at); o.stop(at + d); }); };
      [1046.5, 1318.5, 1568, 2093, 2637, 3136].forEach(function (f, k) { bell(f, t + .25 + k * .33, .12, 1.4); });
      bell(1046.5, t + 2.65, .2, 3.2); bell(1568, t + 2.65, .14, 3.2); bell(2093, t + 2.65, .1, 3.2);
    } catch (e) {}
  }
  function tic(ac, n) {
    if (!ac) return;
    try { var t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = n === 1 ? 1568 : 1046.5; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.25, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .35); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .4); } catch (e) {}
  }
  return { lancio: lancio, ha: function (n) { return !!RITI[n]; } };
})();
