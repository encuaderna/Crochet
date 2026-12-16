/*
 * reef-i18n.js — Textos de la sección Arrecife (es / en / pt).
 * Datos sobre arrecifes reales revisados en diciembre de 2026; cada cifra
 * lleva su fuente con enlace. Se agregan a CG.I18N bajo la llave "reef".
 */
(function (root) {
  'use strict';

  var LINKS = {
    ccr: 'https://crochetcoralreef.org',
    ccrEx: 'https://crochetcoralreef.org/exhibitions/',
    ccrSat: 'https://crochetcoralreef.org/satellitereefs/',
    iff: 'https://theiff.org/exhibits/iff-e1.html',
    taimina: 'https://ams.org/taimina',
    unep: 'https://www.unep.org/topics/ocean-seas-and-coasts/blue-ecosystems/coral-reefs',
    pew: 'https://www.pew.org/ar/research-and-analysis/articles/2022/12/06/6-reasons-coral-reefs-deserve-protection',
    noaa: 'https://coralreefwatch.noaa.gov/satellite/research/coral_bleaching_report.php',
    gcrmn: 'https://gcrmn.net/wp-content/uploads/2026/08/gcrmn_2025_executive-summary.pdf',
    iucn: 'https://www.iucn.org/press-release/202610/nearly-half-reef-building-coral-species-face-elevated-relative-risk-extinction',
    wwf: 'https://livingplanet.panda.org/blogs/the_climate_change_threat_to_coral_reefs'
  };

  // Exposiciones: lugar, ciudad, fechas (de los sitios de cada institución).
  var EXHIBITS = [
    { key: 'mit', url: 'https://crochetcoralreef.org/exhibitions/mit-museum/', venue: 'MIT Museum', city: 'Cambridge, MA (EE. UU.)', from: '2026-08-14', to: '2027-02-14' },
    { key: 'kam', url: 'https://kam.illinois.edu/reef', venue: 'Krannert Art Museum — Urbana-Champaign Satellite Reef', city: 'Champaign, IL (EE. UU.)', from: '2026-05-16', to: '2026-10-24' },
    { key: 'linz', url: 'https://crochetcoralreef.org/exhibitions/austrian-satellite-reef-exhibition/', venue: 'Schlossmuseum Linz — Austrian Satellite Reef', city: 'Linz (Austria)', years: '2023–2024' },
    { key: 'baden', url: 'https://crochetcoralreef.org/satellitereefs/baden-baden-satellite-reef/', venue: 'Museum Frieder Burda — Baden-Baden Satellite Reef', city: 'Baden-Baden (Alemania)', years: '2021–2022' },
    { key: 'venice', url: 'https://crochetcoralreef.org/about/gallery/', venue: '58.ª Bienal de Venecia (Pod World – Hyperbolic, Mathematics Blackboard)', city: 'Venecia (Italia)', years: '2019' },
    { key: 'mad', url: 'https://madmuseum.org/exhibition/crochet-coral-reef-toxic-seas', venue: 'Museum of Arts and Design — Crochet Coral Reef: TOXIC SEAS', city: 'Nueva York (EE. UU.)', from: '2016-09-15', to: '2017-01-22' },
    { key: 'nyuad', url: 'https://theiff.org/exhibits/abu-dhabi.html', venue: 'NYU Abu Dhabi Institute', city: 'Abu Dabi (EAU)', years: '2014' },
    { key: 'si', url: 'https://www.ocean.si.edu/node/109740', venue: 'Smithsonian National Museum of Natural History — Hyperbolic Crochet Coral Reef', city: 'Washington, D. C. (EE. UU.)', from: '2010-10-16', to: '2011-04-24' },
    { key: 'warhol', url: 'https://theiff.org/exhibits/iff-e1.html', venue: 'The Andy Warhol Museum', city: 'Pittsburgh (EE. UU.)', from: '2007-03-11', to: '2007-06-17' }
  ];

  // Regiones de arrecifes (lat, lon aproximadas) para el mapa esquemático.
  var REGIONS = [
    { key: 'gbr', lat: -18, lon: 147 }, { key: 'triangle', lat: -2, lon: 124 },
    { key: 'redsea', lat: 22, lon: 38 }, { key: 'wio', lat: -15, lon: 46 },
    { key: 'maldives', lat: 3, lon: 73 }, { key: 'meso', lat: 17, lon: -87.5 },
    { key: 'carib', lat: 15, lon: -72 }, { key: 'abrolhos', lat: -18, lon: -39 },
    { key: 'polynesia', lat: -17, lon: -150 }, { key: 'hawaii', lat: 20, lon: -157 }
  ];

  var R = {};

  R.es = {
    navReef: 'Arrecife',
    homeReef: 'Diseñar un arrecife',
    reef: {
      title: 'Arrecife de crochet',
      intro: 'Teje tu propio arrecife: elige piezas, modela cada una en el simulador y descarga todos los patrones. Conoce también el proyecto que inició esta idea y el estado de los arrecifes reales.',
      tabDesign: 'Diseña tu arrecife', tabProject: 'El proyecto que lo inició', tabReal: 'Arrecifes reales',
      addTitle: 'Agregar una pieza', pieceType: 'Tipo de pieza', add: 'Agregar al arrecife',
      piecesTitle: 'Piezas del arrecife', empty: 'Tu arrecife está vacío. Agrega una pieza para empezar.',
      viewTitle: 'Vista lateral del arrecife',
      exportTitle: 'Guardar y descargar', reefName: 'Nombre del arrecife', reefDefault: 'Mi arrecife',
      exportTxt: 'Descargar todos los patrones (.txt)', exportJson: 'Descargar arrecife (.json)',
      exportPng: 'Descargar imagen (.png)', clear: 'Vaciar arrecife',
      importLabel: 'Importar un arrecife (.json)',
      confirmClear: '¿Quitar todas las piezas del arrecife? No se puede deshacer.',
      confirmRemove: '¿Quitar la pieza «{name}»?',
      confirmOverwrite: 'Esta pieza fue modificada en el simulador. Cambiar este valor reemplaza esa versión. ¿Continuar?',
      msgImported: 'Arrecife importado.', msgImportError: 'No se pudo leer el archivo. Revisa que sea un arrecife .json de esta app.',
      msgPieceSaved: 'Pieza guardada en el arrecife.', msgAdded: 'Pieza agregada: {name}.', msgMaxPieces: 'El arrecife admite hasta 24 piezas.',
      pieceName: 'Nombre', rounds: 'Vueltas', every: 'Un aumento cada N puntos', extra: 'Aumentos extra por vuelta', color: 'Color',
      model: 'Modelar en el simulador', duplicate: 'Duplicar', left: 'Mover a la izquierda', right: 'Mover a la derecha', remove: 'Quitar',
      custom: 'Modificada en el simulador.',
      editing: 'Estás modelando la pieza {n} del arrecife: «{name}». Los cambios se guardan en el arrecife cuando lo pides.',
      saveToReef: 'Guardar cambios en el arrecife', backToReef: 'Volver al arrecife', stopEditing: 'Dejar de editar la pieza',
      pieceSummary: '{S} puntos · {shape}',
      desc: 'Vista lateral del arrecife con {n} piezas, de izquierda a derecha: {list}.',
      descEmpty: 'Vista lateral del arrecife: todavía no hay piezas.',
      txtHeader: 'Arrecife: {name}. {n} piezas, {T} puntos en total.',
      txtPiece: 'PIEZA {n}: {name} ({type}). Color: {color}.',
      types: {
        kelp: { name: 'Alga o lechuga hiperbólica', help: 'Un aumento cada N puntos: el largo crece de forma exponencial y el borde se llena de ondas. Curvatura negativa, como las algas y los corales foliáceos.' },
        trumpet: { name: 'Trompeta (pseudoesfera)', help: 'Aumentos proporcionales desde un anillo pequeño: la pieza se abre como una trompeta. Es una pseudoesfera, una superficie de curvatura negativa constante.' },
        brain: { name: 'Coral cerebro (cúpula)', help: 'Media esfera: curvatura positiva. Muchos corales masivos crecen en forma de cúpula.' },
        ball: { name: 'Pólipo o erizo (esfera)', help: 'Esfera cerrada: curvatura positiva constante. Se rellena antes de cerrar.' },
        tube: { name: 'Esponja tubular (tubo)', help: 'Base plana y luego vueltas sin aumentos: un tubo de curvatura cero, como muchas esponjas que filtran agua.' },
        horn: { name: 'Coral cuerno (cono)', help: 'Menos aumentos de los que pide el plano: un cono. Curvatura cero salvo en la punta.' },
        fan: { name: 'Abanico ondulado', help: 'Más aumentos de los que pide el plano, siempre los mismos: sobra ángulo en el centro y el borde ondula con un número fijo de olas.' }
      },
      colors: { coral: 'Coral', salmon: 'Salmón', sand: 'Arena', ochre: 'Ocre', algae: 'Verde alga', teal: 'Turquesa', lavender: 'Lavanda', bleached: 'Blanqueado' },
      bleachedNote: 'El color «blanqueado» recuerda lo que ocurre a los corales reales con el calor (ver «Arrecifes reales»).',

      projTitle: 'El Arrecife de Coral de Crochet',
      projParas: [
        'El <strong>Arrecife de Coral de Crochet</strong> (<em>Crochet Coral Reef</em>) nació en 2005 en la sala de las hermanas gemelas australianas <strong>Margaret y Christine Wertheim</strong>, en Los Ángeles, a través de su organización sin fines de lucro, el <strong>Institute For Figuring</strong>. Partieron del método de <strong>Daina Taimiņa</strong> para tejer el plano hiperbólico y lo usaron para tejer corales, algas y esponjas.',
        'El proyecto une artesanía, matemática y biología marina. Responde al calentamiento global y a la contaminación por plásticos: algunas piezas se tejen con bolsas, cintas de video y otros desechos. Según su sitio, ha reunido a más de 30.000 participantes en todo el mundo.',
        'Cada exposición suele combinar piezas de las Wertheim con un <strong>arrecife satélite</strong> tejido por la comunidad local. El de Baden-Baden (Alemania) reunió más de 40.000 piezas de coral. Una institución que quiera exponer el arrecife o iniciar su propio arrecife satélite puede escribir al proyecto desde su sitio.'
      ],
      exhTitle: 'Exposiciones',
      exhNote: 'Fechas según los sitios de cada institución. Revísalas allí antes de visitar.',
      now: 'en exhibición ahora', moreTitle: 'Para saber más',
      more: [
        ['Sitio del proyecto', LINKS.ccr], ['Todas las exposiciones', LINKS.ccrEx], ['Arrecifes satélite', LINKS.ccrSat],
        ['Archivo de exposiciones del Institute For Figuring', LINKS.iff], ['Daina Taimiņa: crochet hiperbólico (AMS)', LINKS.taimina]
      ],

      realTitle: 'Los arrecifes de coral reales',
      realAsOf: 'Datos revisados en diciembre de 2026.',
      realSections: [
        { h: 'Qué es un coral', p: [
          'Un coral es un animal. Cada colonia está formada por pólipos, parientes de las medusas, que construyen un esqueleto de carbonato de calcio. Los corales que forman arrecifes viven en simbiosis con algas microscópicas, las zooxantelas: las algas hacen fotosíntesis, entregan alimento al coral y le dan su color.',
          'Cuando el agua se calienta demasiado durante mucho tiempo, el coral expulsa a las algas y queda blanco: eso es el <strong>blanqueamiento</strong>. Un coral blanqueado todavía está vivo y puede recuperarse si el calor baja, pero si el estrés se prolonga, muere.'
        ] },
        { h: 'Dónde están', p: [
          'Los arrecifes de aguas cálidas crecen en mares tropicales poco profundos y claros, en una franja que va aproximadamente de los 30° de latitud norte a los 30° sur. Hay arrecifes en más de 100 países y territorios, y la mayoría de las especies de coral vive en el océano Indo-Pacífico. También existen corales de aguas frías y profundas, que no dependen de la luz.',
          'En América Latina destacan el Sistema Arrecifal Mesoamericano (México, Belice, Guatemala y Honduras), los arrecifes del Caribe y el banco de Abrolhos en Brasil.'
        ] },
        { h: 'Por qué importan', p: [
          'Ocupan menos del 1 % del fondo marino, pero sostienen al menos un 25 % de las especies marinas: son el ecosistema con más biodiversidad del planeta. Protegen las costas del oleaje de las tormentas, alimentan a comunidades pesqueras, sostienen el turismo y son fuente de compuestos medicinales.'
        ] },
        { h: 'Estado de conservación', p: [
          'El cambio climático es hoy la principal amenaza. A él se suman la acidificación del océano, que dificulta construir el esqueleto, la contaminación que llega desde tierra, la pesca destructiva y las enfermedades. Aun así, los arrecifes pueden recuperarse cuando se los protege de las presiones locales y el calor da tregua.'
        ] },
        { h: 'La geometría de un arrecife', p: [
          'Muchos organismos de arrecife, como corales foliáceos, esponjas, algas y babosas de mar, tienen formas onduladas parecidas al plano hiperbólico: mucho borde en poco espacio. Por eso el crochet hiperbólico sirve tanto para modelarlos.'
        ] }
      ],
      factsTitle: 'Cifras clave',
      factsHead: ['Dato', 'Cifra', 'Fuente'],
      facts: [
        ['Superficie del fondo marino que ocupan', 'menos del 1 %', 'PNUMA', 'unep'],
        ['Especies marinas que sostienen', 'al menos 25 %', 'PNUMA', 'unep'],
        ['Valor anual de sus bienes y servicios', 'US$ 2,7 billones (millones de millones)', 'PNUMA', 'unep'],
        ['Personas que dependen de ellos para alimentarse y tener ingresos', 'más de 1.000 millones', 'Pew (2022)', 'pew'],
        ['Área de arrecifes con estrés térmico de blanqueamiento en el 4.º evento mundial (2023–2025)', 'cerca de 84 %, en al menos 83 países y territorios', 'NOAA (2026)', 'noaa'],
        ['Mismo dato en el 3.er evento mundial (2014–2017)', '68,2 %', 'NOAA (2026)', 'noaa'],
        ['Caída de la cobertura de coral duro entre 2023 y 2024', '8,9 %, la mayor pérdida en un solo año del registro', 'GCRMN (2025)', 'gcrmn'],
        ['Especies de coral formador de arrecifes amenazadas de extinción', '44 %', 'UICN (2026)', 'iucn'],
        ['Pérdida proyectada si el calentamiento llega a 1,5 °C', 'entre 70 % y 90 %', 'IPCC, citado por WWF', 'wwf']
      ],
      mapTitle: 'Mapa esquemático: franja de los arrecifes tropicales',
      mapDesc: 'Rectángulo que representa el mundo, con el ecuador, los paralelos de 30° norte y sur, y puntos en las principales regiones de arrecifes. No muestra continentes.',
      mapEq: 'Ecuador', mapN: '30° N', mapS: '30° S',
      regions: {
        gbr: 'Gran Barrera de Coral (Australia)', triangle: 'Triángulo de Coral (Indonesia, Filipinas, Malasia, Papúa Nueva Guinea, Timor-Leste, Islas Salomón)',
        redsea: 'Mar Rojo', wio: 'Océano Índico occidental (Madagascar, África oriental)', maldives: 'Maldivas',
        meso: 'Sistema Arrecifal Mesoamericano', carib: 'Mar Caribe', abrolhos: 'Abrolhos (Brasil)',
        polynesia: 'Polinesia Francesa', hawaii: 'Hawái'
      },
      sourcesTitle: 'Fuentes'
    }
  };

  R.en = {
    navReef: 'Reef',
    homeReef: 'Design a reef',
    reef: {
      title: 'Crochet reef',
      intro: 'Crochet your own reef: choose pieces, model each one in the simulator and download all the patterns. Learn about the project that started this idea and the state of real reefs.',
      tabDesign: 'Design your reef', tabProject: 'The project that started it', tabReal: 'Real reefs',
      addTitle: 'Add a piece', pieceType: 'Piece type', add: 'Add to reef',
      piecesTitle: 'Reef pieces', empty: 'Your reef is empty. Add a piece to begin.',
      viewTitle: 'Side view of the reef',
      exportTitle: 'Save and download', reefName: 'Reef name', reefDefault: 'My reef',
      exportTxt: 'Download all patterns (.txt)', exportJson: 'Download reef (.json)',
      exportPng: 'Download image (.png)', clear: 'Empty the reef',
      importLabel: 'Import a reef (.json)',
      confirmClear: 'Remove every piece from the reef? This cannot be undone.',
      confirmRemove: 'Remove the piece “{name}”?',
      confirmOverwrite: 'This piece was changed in the simulator. Changing this value replaces that version. Continue?',
      msgImported: 'Reef imported.', msgImportError: 'The file could not be read. Check that it is a .json reef from this app.',
      msgPieceSaved: 'Piece saved to the reef.', msgAdded: 'Piece added: {name}.', msgMaxPieces: 'The reef holds up to 24 pieces.',
      pieceName: 'Name', rounds: 'Rounds', every: 'One increase every N stitches', extra: 'Extra increases per round', color: 'Color',
      model: 'Model in the simulator', duplicate: 'Duplicate', left: 'Move left', right: 'Move right', remove: 'Remove',
      custom: 'Changed in the simulator.',
      editing: 'You are modeling piece {n} of the reef: “{name}”. Changes are saved to the reef when you ask.',
      saveToReef: 'Save changes to the reef', backToReef: 'Back to the reef', stopEditing: 'Stop editing the piece',
      pieceSummary: '{S} stitches · {shape}',
      desc: 'Side view of the reef with {n} pieces, from left to right: {list}.',
      descEmpty: 'Side view of the reef: no pieces yet.',
      txtHeader: 'Reef: {name}. {n} pieces, {T} stitches in total.',
      txtPiece: 'PIECE {n}: {name} ({type}). Color: {color}.',
      types: {
        kelp: { name: 'Hyperbolic kelp or lettuce', help: 'One increase every N stitches: length grows exponentially and the edge fills with ruffles. Negative curvature, like algae and leafy corals.' },
        trumpet: { name: 'Trumpet (pseudosphere)', help: 'Proportional increases from a small ring: the piece opens like a trumpet. It is a pseudosphere, a surface of constant negative curvature.' },
        brain: { name: 'Brain coral (dome)', help: 'Half a sphere: positive curvature. Many massive corals grow as domes.' },
        ball: { name: 'Polyp or urchin (sphere)', help: 'Closed sphere: constant positive curvature. Stuff it before closing.' },
        tube: { name: 'Tube sponge (tube)', help: 'Flat base, then rounds without increases: a tube with zero curvature, like many sponges that filter water.' },
        horn: { name: 'Horn coral (cone)', help: 'Fewer increases than the plane requires: a cone. Zero curvature except at the tip.' },
        fan: { name: 'Ruffled fan', help: 'More increases than the plane requires, always the same: there is extra angle at the center and the edge ruffles with a fixed number of waves.' }
      },
      colors: { coral: 'Coral', salmon: 'Salmon', sand: 'Sand', ochre: 'Ochre', algae: 'Algae green', teal: 'Teal', lavender: 'Lavender', bleached: 'Bleached' },
      bleachedNote: 'The “bleached” color recalls what heat does to real corals (see “Real reefs”).',

      projTitle: 'The Crochet Coral Reef',
      projParas: [
        'The <strong>Crochet Coral Reef</strong> began in 2005 in the living room of Australian twin sisters <strong>Margaret and Christine Wertheim</strong> in Los Angeles, through their non-profit, the <strong>Institute For Figuring</strong>. They started from <strong>Daina Taimiņa</strong>’s method for crocheting the hyperbolic plane and used it to crochet corals, algae and sponges.',
        'The project brings together craft, mathematics and marine biology. It responds to global warming and plastic pollution: some pieces are crocheted from bags, videotape and other waste. According to its website, it has brought together more than 30,000 participants worldwide.',
        'Each exhibition usually combines pieces by the Wertheims with a <strong>satellite reef</strong> made by the local community. The Baden-Baden reef (Germany) gathered more than 40,000 coral pieces. An institution that wants to show the reef or start its own satellite reef can contact the project through its website.'
      ],
      exhTitle: 'Exhibitions',
      exhNote: 'Dates as listed by each institution. Check there before visiting.',
      now: 'on view now', moreTitle: 'Learn more',
      more: [
        ['Project website', LINKS.ccr], ['All exhibitions', LINKS.ccrEx], ['Satellite reefs', LINKS.ccrSat],
        ['Institute For Figuring exhibition archive', LINKS.iff], ['Daina Taimiņa: hyperbolic crochet (AMS)', LINKS.taimina]
      ],

      realTitle: 'Real coral reefs',
      realAsOf: 'Data checked in December 2026.',
      realSections: [
        { h: 'What a coral is', p: [
          'A coral is an animal. Each colony is made of polyps, relatives of jellyfish, that build a skeleton of calcium carbonate. Reef-building corals live in symbiosis with microscopic algae, zooxanthellae: the algae photosynthesize, feed the coral and give it its color.',
          'When the water stays too warm for too long, the coral expels the algae and turns white: this is <strong>bleaching</strong>. A bleached coral is still alive and can recover if the heat eases, but if the stress lasts, it dies.'
        ] },
        { h: 'Where they are', p: [
          'Warm-water reefs grow in shallow, clear tropical seas, in a band roughly from 30° north to 30° south. There are reefs in more than 100 countries and territories, and most coral species live in the Indo-Pacific. There are also cold-water, deep corals that do not depend on light.',
          'In Latin America, notable reefs include the Mesoamerican Reef System (Mexico, Belize, Guatemala and Honduras), the Caribbean reefs and the Abrolhos bank in Brazil.'
        ] },
        { h: 'Why they matter', p: [
          'They cover less than 1% of the seafloor but support at least 25% of marine species: they are the most biodiverse ecosystem on the planet. They protect coasts from storm waves, feed fishing communities, sustain tourism and are a source of medicinal compounds.'
        ] },
        { h: 'Conservation status', p: [
          'Climate change is now the main threat. Added to it are ocean acidification, which makes building skeletons harder, pollution from land, destructive fishing and disease. Even so, reefs can recover when protected from local pressures and when the heat lets up.'
        ] },
        { h: 'The geometry of a reef', p: [
          'Many reef organisms, such as leafy corals, sponges, algae and sea slugs, have ruffled shapes close to the hyperbolic plane: a lot of edge in little space. That is why hyperbolic crochet is so good for modeling them.'
        ] }
      ],
      factsTitle: 'Key figures',
      factsHead: ['Fact', 'Figure', 'Source'],
      facts: [
        ['Share of the seafloor they cover', 'less than 1%', 'UNEP', 'unep'],
        ['Marine species they support', 'at least 25%', 'UNEP', 'unep'],
        ['Annual value of their goods and services', 'US$2.7 trillion', 'UNEP', 'unep'],
        ['People who depend on them for food and income', 'more than 1 billion', 'Pew (2022)', 'pew'],
        ['Reef area under bleaching-level heat stress in the 4th global event (2023–2025)', 'about 84%, in at least 83 countries and territories', 'NOAA (2026)', 'noaa'],
        ['Same figure in the 3rd global event (2014–2017)', '68.2%', 'NOAA (2026)', 'noaa'],
        ['Drop in hard coral cover between 2023 and 2024', '8.9%, the largest single-year loss on record', 'GCRMN (2025)', 'gcrmn'],
        ['Reef-building coral species threatened with extinction', '44%', 'IUCN (2026)', 'iucn'],
        ['Projected loss if warming reaches 1.5 °C', '70% to 90%', 'IPCC, cited by WWF', 'wwf']
      ],
      mapTitle: 'Schematic map: the band of tropical reefs',
      mapDesc: 'Rectangle representing the world, with the equator, the 30° north and south parallels, and points at the main reef regions. It does not show continents.',
      mapEq: 'Equator', mapN: '30° N', mapS: '30° S',
      regions: {
        gbr: 'Great Barrier Reef (Australia)', triangle: 'Coral Triangle (Indonesia, Philippines, Malaysia, Papua New Guinea, Timor-Leste, Solomon Islands)',
        redsea: 'Red Sea', wio: 'Western Indian Ocean (Madagascar, East Africa)', maldives: 'Maldives',
        meso: 'Mesoamerican Reef System', carib: 'Caribbean Sea', abrolhos: 'Abrolhos (Brazil)',
        polynesia: 'French Polynesia', hawaii: 'Hawaii'
      },
      sourcesTitle: 'Sources'
    }
  };

  R.pt = {
    navReef: 'Recife',
    homeReef: 'Criar um recife',
    reef: {
      title: 'Recife de crochê',
      intro: 'Faça seu próprio recife: escolha peças, modele cada uma no simulador e baixe todas as receitas. Conheça também o projeto que deu origem a esta ideia e o estado dos recifes reais.',
      tabDesign: 'Crie seu recife', tabProject: 'O projeto que deu origem', tabReal: 'Recifes reais',
      addTitle: 'Adicionar uma peça', pieceType: 'Tipo de peça', add: 'Adicionar ao recife',
      piecesTitle: 'Peças do recife', empty: 'Seu recife está vazio. Adicione uma peça para começar.',
      viewTitle: 'Vista lateral do recife',
      exportTitle: 'Salvar e baixar', reefName: 'Nome do recife', reefDefault: 'Meu recife',
      exportTxt: 'Baixar todas as receitas (.txt)', exportJson: 'Baixar recife (.json)',
      exportPng: 'Baixar imagem (.png)', clear: 'Esvaziar recife',
      importLabel: 'Importar um recife (.json)',
      confirmClear: 'Remover todas as peças do recife? Não é possível desfazer.',
      confirmRemove: 'Remover a peça “{name}”?',
      confirmOverwrite: 'Esta peça foi modificada no simulador. Mudar este valor substitui essa versão. Continuar?',
      msgImported: 'Recife importado.', msgImportError: 'Não foi possível ler o arquivo. Verifique se é um recife .json deste app.',
      msgPieceSaved: 'Peça salva no recife.', msgAdded: 'Peça adicionada: {name}.', msgMaxPieces: 'O recife aceita até 24 peças.',
      pieceName: 'Nome', rounds: 'Carreiras', every: 'Um aumento a cada N pontos', extra: 'Aumentos extras por carreira', color: 'Cor',
      model: 'Modelar no simulador', duplicate: 'Duplicar', left: 'Mover para a esquerda', right: 'Mover para a direita', remove: 'Remover',
      custom: 'Modificada no simulador.',
      editing: 'Você está modelando a peça {n} do recife: “{name}”. As mudanças são salvas no recife quando você pedir.',
      saveToReef: 'Salvar mudanças no recife', backToReef: 'Voltar ao recife', stopEditing: 'Parar de editar a peça',
      pieceSummary: '{S} pontos · {shape}',
      desc: 'Vista lateral do recife com {n} peças, da esquerda para a direita: {list}.',
      descEmpty: 'Vista lateral do recife: ainda não há peças.',
      txtHeader: 'Recife: {name}. {n} peças, {T} pontos no total.',
      txtPiece: 'PEÇA {n}: {name} ({type}). Cor: {color}.',
      types: {
        kelp: { name: 'Alga ou alface hiperbólica', help: 'Um aumento a cada N pontos: o comprimento cresce de forma exponencial e a borda se enche de ondas. Curvatura negativa, como as algas e os corais foliáceos.' },
        trumpet: { name: 'Trompete (pseudoesfera)', help: 'Aumentos proporcionais a partir de um anel pequeno: a peça se abre como um trompete. É uma pseudoesfera, superfície de curvatura negativa constante.' },
        brain: { name: 'Coral-cérebro (cúpula)', help: 'Meia esfera: curvatura positiva. Muitos corais maciços crescem em forma de cúpula.' },
        ball: { name: 'Pólipo ou ouriço (esfera)', help: 'Esfera fechada: curvatura positiva constante. Encha antes de fechar.' },
        tube: { name: 'Esponja tubular (tubo)', help: 'Base plana e depois carreiras sem aumentos: um tubo de curvatura zero, como muitas esponjas que filtram água.' },
        horn: { name: 'Coral-chifre (cone)', help: 'Menos aumentos do que o plano pede: um cone. Curvatura zero, exceto na ponta.' },
        fan: { name: 'Leque ondulado', help: 'Mais aumentos do que o plano pede, sempre os mesmos: sobra ângulo no centro e a borda ondula com um número fixo de ondas.' }
      },
      colors: { coral: 'Coral', salmon: 'Salmão', sand: 'Areia', ochre: 'Ocre', algae: 'Verde-alga', teal: 'Turquesa', lavender: 'Lavanda', bleached: 'Branqueado' },
      bleachedNote: 'A cor “branqueado” lembra o que o calor faz com os corais reais (veja “Recifes reais”).',

      projTitle: 'O Recife de Coral de Crochê',
      projParas: [
        'O <strong>Recife de Coral de Crochê</strong> (<em>Crochet Coral Reef</em>) nasceu em 2005 na sala das irmãs gêmeas australianas <strong>Margaret e Christine Wertheim</strong>, em Los Angeles, por meio de sua organização sem fins lucrativos, o <strong>Institute For Figuring</strong>. Elas partiram do método de <strong>Daina Taimiņa</strong> para fazer o plano hiperbólico em crochê e o usaram para criar corais, algas e esponjas.',
        'O projeto une artesanato, matemática e biologia marinha. Responde ao aquecimento global e à poluição por plásticos: algumas peças são feitas com sacolas, fitas de vídeo e outros resíduos. Segundo seu site, já reuniu mais de 30 mil participantes no mundo.',
        'Cada exposição costuma combinar peças das Wertheim com um <strong>recife satélite</strong> feito pela comunidade local. O de Baden-Baden (Alemanha) reuniu mais de 40 mil peças de coral. Uma instituição que queira expor o recife ou começar seu próprio recife satélite pode escrever ao projeto pelo site.'
      ],
      exhTitle: 'Exposições',
      exhNote: 'Datas conforme os sites de cada instituição. Confira lá antes de visitar.',
      now: 'em exibição agora', moreTitle: 'Para saber mais',
      more: [
        ['Site do projeto', LINKS.ccr], ['Todas as exposições', LINKS.ccrEx], ['Recifes satélite', LINKS.ccrSat],
        ['Arquivo de exposições do Institute For Figuring', LINKS.iff], ['Daina Taimiņa: crochê hiperbólico (AMS)', LINKS.taimina]
      ],

      realTitle: 'Os recifes de coral reais',
      realAsOf: 'Dados revisados em dezembro de 2026.',
      realSections: [
        { h: 'O que é um coral', p: [
          'Um coral é um animal. Cada colônia é formada por pólipos, parentes das águas-vivas, que constroem um esqueleto de carbonato de cálcio. Os corais que formam recifes vivem em simbiose com algas microscópicas, as zooxantelas: as algas fazem fotossíntese, alimentam o coral e lhe dão cor.',
          'Quando a água fica quente demais por muito tempo, o coral expulsa as algas e fica branco: é o <strong>branqueamento</strong>. Um coral branqueado ainda está vivo e pode se recuperar se o calor diminuir, mas se o estresse se prolonga, ele morre.'
        ] },
        { h: 'Onde estão', p: [
          'Os recifes de águas quentes crescem em mares tropicais rasos e claros, numa faixa que vai aproximadamente de 30° de latitude norte a 30° sul. Há recifes em mais de 100 países e territórios, e a maioria das espécies de coral vive no Indo-Pacífico. Também existem corais de águas frias e profundas, que não dependem da luz.',
          'Na América Latina, destacam-se o Sistema Recifal Mesoamericano (México, Belize, Guatemala e Honduras), os recifes do Caribe e o banco de Abrolhos, no Brasil.'
        ] },
        { h: 'Por que importam', p: [
          'Ocupam menos de 1% do fundo do mar, mas sustentam pelo menos 25% das espécies marinhas: são o ecossistema com mais biodiversidade do planeta. Protegem as costas das ondas das tempestades, alimentam comunidades pesqueiras, sustentam o turismo e são fonte de compostos medicinais.'
        ] },
        { h: 'Estado de conservação', p: [
          'A mudança climática é hoje a principal ameaça. Somam-se a ela a acidificação do oceano, que dificulta construir o esqueleto, a poluição vinda da terra, a pesca destrutiva e as doenças. Mesmo assim, os recifes podem se recuperar quando são protegidos das pressões locais e o calor dá trégua.'
        ] },
        { h: 'A geometria de um recife', p: [
          'Muitos organismos de recife, como corais foliáceos, esponjas, algas e lesmas-do-mar, têm formas onduladas parecidas com o plano hiperbólico: muita borda em pouco espaço. Por isso o crochê hiperbólico é tão bom para modelá-los.'
        ] }
      ],
      factsTitle: 'Números-chave',
      factsHead: ['Dado', 'Número', 'Fonte'],
      facts: [
        ['Parte do fundo do mar que ocupam', 'menos de 1%', 'PNUMA', 'unep'],
        ['Espécies marinhas que sustentam', 'pelo menos 25%', 'PNUMA', 'unep'],
        ['Valor anual de seus bens e serviços', 'US$ 2,7 trilhões', 'PNUMA', 'unep'],
        ['Pessoas que dependem deles para alimento e renda', 'mais de 1 bilhão', 'Pew (2022)', 'pew'],
        ['Área de recifes com estresse térmico de branqueamento no 4.º evento global (2023–2025)', 'cerca de 84%, em pelo menos 83 países e territórios', 'NOAA (2026)', 'noaa'],
        ['Mesmo dado no 3.º evento global (2014–2017)', '68,2%', 'NOAA (2026)', 'noaa'],
        ['Queda da cobertura de coral duro entre 2023 e 2024', '8,9%, a maior perda em um único ano do registro', 'GCRMN (2025)', 'gcrmn'],
        ['Espécies de coral formador de recifes ameaçadas de extinção', '44%', 'UICN (2026)', 'iucn'],
        ['Perda projetada se o aquecimento chegar a 1,5 °C', 'entre 70% e 90%', 'IPCC, citado pelo WWF', 'wwf']
      ],
      mapTitle: 'Mapa esquemático: a faixa dos recifes tropicais',
      mapDesc: 'Retângulo que representa o mundo, com o equador, os paralelos de 30° norte e sul, e pontos nas principais regiões de recifes. Não mostra continentes.',
      mapEq: 'Equador', mapN: '30° N', mapS: '30° S',
      regions: {
        gbr: 'Grande Barreira de Coral (Austrália)', triangle: 'Triângulo de Coral (Indonésia, Filipinas, Malásia, Papua-Nova Guiné, Timor-Leste, Ilhas Salomão)',
        redsea: 'Mar Vermelho', wio: 'Oceano Índico ocidental (Madagascar, África oriental)', maldives: 'Maldivas',
        meso: 'Sistema Recifal Mesoamericano', carib: 'Mar do Caribe', abrolhos: 'Abrolhos (Brasil)',
        polynesia: 'Polinésia Francesa', hawaii: 'Havaí'
      },
      sourcesTitle: 'Fontes'
    }
  };

  var SOURCE_NAMES = {
    unep: 'UNEP / PNUMA — Coral reefs', pew: 'Pew Charitable Trusts (2022) — 6 reasons coral reefs deserve protection',
    noaa: 'NOAA Coral Reef Watch — Global bleaching status (2026)', gcrmn: 'GCRMN — Status of Coral Reefs of the World: 2025 (resumen)',
    iucn: 'IUCN / UICN (2026) — Reassessment of reef-building corals', wwf: 'WWF — The climate change threat to coral reefs'
  };

  ['es', 'en', 'pt'].forEach(function (l) {
    var I = root.CG.I18N[l];
    I.nav.reef = R[l].navReef;
    I.homeReef = R[l].homeReef;
    I.reef = R[l].reef;
  });
  root.CG.REEF_DATA = { LINKS: LINKS, EXHIBITS: EXHIBITS, REGIONS: REGIONS, SOURCE_NAMES: SOURCE_NAMES };
})(window);
