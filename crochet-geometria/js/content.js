/*
 * content.js — Lecciones en es / en / pt.
 * Cada lección: id, preset (forma que abre en el simulador o null),
 * title, key (idea clave en 1–2 frases) y body (párrafos; HTML simple).
 */
(function (root) {
  'use strict';

  var L = {};

  L.es = [
    {
      id: 'thread', preset: 'disc',
      title: '1. Del hilo a la superficie',
      key: 'Un punto de crochet es una pequeña pieza con ancho y alto. Una vuelta mide “puntos × ancho” y está a “vueltas × alto” del centro.',
      body: [
        'El hilo tiene una sola dimensión: largo. Al tejer, cada punto lo convierte en una pieza de superficie con un <strong>ancho</strong> (w) y un <strong>alto</strong> (h). La tela es una superficie hecha de muchas piezas iguales.',
        'Si tejes en vueltas desde un anillo, la vuelta número <em>n</em> queda a una distancia <span class="math">r = n · h</span> del centro, medida por dentro de la tela. Su largo es <span class="math">C = S · w</span>, donde S es la cantidad de puntos.',
        'Esta es la idea que usa toda la app: <strong>la forma del tejido depende de cómo crece C a medida que crece r</strong>. Es una geometría “desde adentro”, como la que mediría una hormiga que camina sobre la tela sin poder mirarla desde afuera.',
        'A diferencia del tejido a palillos, el crochet trabaja con un solo punto vivo. Por eso permite aumentar o disminuir en cualquier lugar con facilidad, y es un buen material para construir superficies matemáticas.'
      ]
    },
    {
      id: 'circle', preset: 'disc',
      title: '2. El círculo y π: por qué “6 aumentos”',
      key: 'Un círculo plano de radio r mide 2πr. Cada vuelta suma un alto de punto al radio, así que debe sumar 2π × alto al largo. Con punto bajo eso da unos 6 puntos; con punto alto, unos 12.',
      body: [
        'π no es “3,14” para memorizar: es la razón entre el largo de cualquier círculo y su diámetro. En el plano, un círculo de radio r mide <span class="math">2πr</span>.',
        'Si cada vuelta aumenta el radio en un alto de punto (h), el largo de la vuelta debe crecer <span class="math">2π · h</span>. Medido en puntos de ancho w, eso es <span class="math">2π · h / w</span> aumentos por vuelta.',
        'En punto bajo el alto es casi igual al ancho, así que <span class="math">2π · 1 ≈ 6,3</span>: de ahí la regla de los 6 aumentos. En punto alto el alto es cerca del doble del ancho: <span class="math">2π · 2 ≈ 12,6</span>, y por eso los círculos de punto alto parten con 12. La regla no es arbitraria: es π redondeado.',
        'Dos consecuencias prácticas. Primera: 6 es un poco menos que 6,3, así que con algunos hilos el círculo se levanta un poco. Segunda: si los aumentos caen siempre en la misma posición, el círculo se vuelve hexagonal, porque la curvatura se concentra en seis líneas. Repartir los aumentos en lugares distintos en cada vuelta reparte también la curvatura.'
      ]
    },
    {
      id: 'sphere', preset: 'sphere',
      title: '3. Curvatura positiva: la esfera',
      key: 'En una esfera, los círculos miden menos que 2πr. Por eso se aumenta cada vez menos y después se disminuye.',
      body: [
        'Sobre una esfera de radio R, un círculo trazado a una distancia r (medida sobre la superficie) desde el polo mide <span class="math">C = 2πR · sen(r/R)</span>. Ese valor siempre es menor que 2πr: falta largo respecto del plano.',
        'Cuando una vuelta tiene menos puntos de los que pide el plano, el tejido no cabe extendido y se levanta. Al principio la diferencia es pequeña. Pasado el ecuador (r = πR/2) el largo empieza a disminuir y la pieza se cierra.',
        'El patrón clásico de amigurumi (6, 12, 18, 24… luego vueltas sin aumentos y después disminuciones) es una aproximación por tramos de esta fórmula. En el simulador, la forma base “Esfera” calcula los puntos directamente con el seno.',
        'La esfera tiene <strong>curvatura positiva constante</strong>, <span class="math">K = 1/R²</span>. Una esfera pequeña está más curvada que una grande.'
      ]
    },
    {
      id: 'hyperbolic', preset: 'hyperbolic',
      title: '4. Curvatura negativa: el plano hiperbólico',
      key: 'Si cada vuelta crece en proporción a la anterior, el largo crece de forma exponencial. Sobra tejido respecto del plano, y la única manera de acomodarlo es ondular.',
      body: [
        'Durante unos dos mil años se pensó que el quinto postulado de Euclides (por un punto exterior a una recta pasa una sola paralela) era una verdad necesaria. En el siglo XIX, Gauss, Bolyai y Lobachevsky mostraron que existe una geometría coherente donde pasan infinitas paralelas: la <strong>geometría hiperbólica</strong>.',
        'En el plano hiperbólico, un círculo de radio r mide <span class="math">C = 2πR · senh(r/R)</span>, que crece de forma exponencial. Si aumentas “1 punto cada N puntos”, cada vuelta es un porcentaje mayor que la anterior, y obtienes ese mismo crecimiento exponencial.',
        'Hilbert demostró en 1901 que el plano hiperbólico completo no se puede construir como superficie suave en nuestro espacio. El crochet lo resuelve en parte: teje una región finita y deja que el exceso se acomode en ondas.',
        'En 1997 la matemática letona Daina Taimiņa tejió el primer modelo de plano hiperbólico en crochet, y lo publicó con David Henderson en 2001. Formas parecidas aparecen en corales, en algunas lechugas y en babosas marinas: en todas, el borde crece más rápido que lo que cabe en un plano.'
      ]
    },
    {
      id: 'gauss', preset: 'cylinder',
      title: '5. Medir la curvatura con puntos',
      key: 'La curvatura de Gauss se puede medir desde dentro de la superficie, comparando el largo de los círculos con 2πr. La app lo hace vuelta a vuelta.',
      body: [
        'En 1827 Gauss demostró su <em>Theorema Egregium</em> (“teorema notable”): la curvatura K de una superficie se puede conocer midiendo solo distancias dentro de ella, sin mirarla desde afuera.',
        'Una forma de medirla es la fórmula de Bertrand, Diguet y Puiseux (1848): <span class="math">K = (3/π) · lím (2πr − C) / r³</span>. Si el círculo mide menos que 2πr, K es positiva; si mide más, K es negativa.',
        'La app usa una versión equivalente para superficies con simetría alrededor de un centro: <span class="math">K = −C″(r) / C(r)</span>, donde C″ es cuánto cambia el crecimiento del largo. Con las vueltas se calcula así: <span class="math">K ≈ −(C<sub>n+1</sub> − 2C<sub>n</sub> + C<sub>n−1</sub>) / (h² · C<sub>n</sub>)</span>.',
        'Un tubo parece curvo, pero su curvatura de Gauss es cero: se puede desenrollar sobre la mesa sin estirarlo. Un cono también tiene K = 0, salvo en la punta, donde se concentra toda la curvatura. Por eso un papel se enrolla en tubo o en cono, pero no forra una pelota sin arrugarse. Es también la razón por la que todo mapa plano de la Tierra deforma algo.'
      ]
    },
    {
      id: 'yarn', preset: 'disc',
      title: '6. Tensión, hilos y fibras',
      key: 'El grosor del hilo y la tensión cambian el tamaño de la pieza. Lo que cambia la forma es la proporción entre alto y ancho del punto. La elasticidad de la fibra disimula errores pequeños.',
      body: [
        '<strong>Tamaño y forma no son lo mismo.</strong> Si el hilo es más grueso o la tensión más suelta, el ancho y el alto del punto crecen juntos. La pieza sale más grande pero con la misma forma: es una figura semejante. La curvatura cambia en proporción a 1/(tamaño)², así que una esfera más grande está menos curvada.',
        '<strong>La forma depende de alto ÷ ancho.</strong> Los aumentos necesarios para que un círculo quede plano son 2π × (alto ÷ ancho). Cambiar de punto bajo a punto alto duplica esa proporción. La tensión de cada persona también puede cambiar el alto y el ancho de manera desigual. Por eso conviene medir una muestra: la calculadora del simulador usa tus medidas.',
        '<strong>Elasticidad de la fibra.</strong> La lana tiene ondulaciones naturales (rizo) y una proteína, la queratina, con estructura en espiral que se estira y recupera. El algodón, hecho de celulosa muy ordenada, casi no estira. El acrílico queda en un punto intermedio y las mezclas con elastano estiran mucho. Una tela elástica absorbe diferencias pequeñas de largo: el mismo círculo puede verse plano en lana y ondulado en algodón. En el simulador, esto aparece como un margen de tolerancia con valores ilustrativos.',
        '<strong>Rigidez y caída.</strong> Con tensión apretada y aguja pequeña la tela es más rígida y sostiene la forma; por eso el amigurumi se teje apretado, para que no se vea el relleno. Con tensión suelta la tela cae por su propio peso y las ondas de un plano hiperbólico se aplastan. El bloqueo con agua o vapor puede fijar una forma en fibras como la lana, porque se reacomodan enlaces débiles dentro de la fibra.'
      ]
    },
    {
      id: 'obstacles', preset: null,
      title: '7. Obstáculos para aprender (y cómo los aborda la app)',
      key: 'Guy Brousseau distinguió tres orígenes de las dificultades al aprender matemáticas: el desarrollo de quien aprende (ontogenéticos), la forma de enseñar (didácticos) y el propio conocimiento (epistemológicos).',
      body: [
        'Siguiendo a Bachelard (1938), Brousseau (1983) llamó <strong>obstáculo</strong> a un conocimiento que funciona bien en un campo y produce errores fuera de él. No es falta de saber, sino un saber anterior que se resiste a cambiar.',
        '<strong>Obstáculos ontogenéticos</strong> (del desarrollo de quien aprende). En personas adultas pesan menos los límites del desarrollo y más la coordinación fina de las manos, la fatiga visual, la capacidad de visualizar en el espacio y la carga de la memoria de trabajo: contar puntos y entender un concepto al mismo tiempo satura la atención (Sweller, 1988). También pesa la ansiedad matemática que deja la historia escolar. <em>En la app:</em> se separa el hacer del comprender (primero simular, después tejer), la app cuenta por ti, las tareas van en pasos cortos y hay ajustes de accesibilidad.',
        '<strong>Obstáculos didácticos</strong> (de cómo se enseñó). Si la geometría se aprendió solo en papel, “plano” se confunde con “hoja lisa”. Si π se memorizó como 3,14, no se ve como una razón. Si los patrones se transmiten como recetas (“aumenta 6”), al cambiar de punto nadie sabe por qué ya no funcionan. <em>En la app:</em> cada patrón se deriva de una fórmula y se explica de dónde sale el 6 o el 12.',
        '<strong>Obstáculos epistemológicos</strong> (del propio conocimiento). Aparecen también en la historia de la disciplina y no se pueden evitar; hay que enfrentarlos. El quinto postulado se consideró una verdad necesaria por siglos. La idea de que “curvo” significa “doblado en el espacio” choca con la curvatura intrínseca: un tubo es plano para Gauss. La intuición del crecimiento lineal no anticipa el crecimiento exponencial del plano hiperbólico. <em>En la app:</em> se usa la secuencia <strong>predecir, observar y explicar</strong> (White y Gunstone, 1992). Antes de cambiar una vuelta, anota qué crees que pasará. Luego compara con la figura y lee la explicación.'
      ]
    },
    {
      id: 'women', preset: null,
      title: '8. Mujeres que tejieron este conocimiento',
      key: 'El conocimiento del crochet lo sostuvieron por generaciones mujeres en su mayoría anónimas. En las últimas décadas, matemáticas y artistas lo conectaron con la geometría.',
      body: [
        '<strong>Crocheteras.</strong> Gran parte del saber del crochet se transmitió de mano en mano, sin registro escrito, por mujeres cuyos nombres no se conservaron. En Irlanda, durante la Gran Hambruna (1845–1849), el encaje de crochet fue sustento para muchas familias. <strong>Eléonore Riego de la Branchardière</strong> publicó en 1846 uno de los primeros libros con patrones de crochet y muchos más después. Se le atribuye la invención del crochet irlandés, aunque historiadoras del textil discuten esa atribución.',
        '<strong>Daina Taimiņa</strong> (Letonia) tejió en 1997 el primer plano hiperbólico en crochet. Su libro <em>Crocheting Adventures with Hyperbolic Planes</em> recibió el premio Euler de la Mathematical Association of America. <strong>Hinke Osinga</strong>, con Bernd Krauskopf, tejió en 2004 la variedad de Lorenz, una superficie de la teoría del caos, a partir de instrucciones calculadas por computador.',
        '<strong>sarah-marie belcastro</strong> y <strong>Carolyn Yackel</strong> editaron libros que reúnen matemática y labores textiles. <strong>Margaret y Christine Wertheim</strong> iniciaron el Arrecife de Coral de Crochet, un proyecto colectivo en el que miles de personas tejieron formas hiperbólicas. <strong>Shiying Dong</strong> desarrolla el “crochet topológico”. <strong>Hanne Kekkonen</strong> tejió las superficies mínimas de Bour. <strong>Beyza Aslan</strong> estudió la geometría de diseños islámicos en crochet.',
        'En geometría hiperbólica, <strong>Maryam Mirzakhani</strong> fue la primera mujer en recibir la Medalla Fields (2014), por su trabajo sobre superficies hiperbólicas. En educación, <strong>Kylie Peppler</strong> investiga cómo las labores textiles desarrollan el razonamiento matemático. En español, el proyecto <strong>TejeMat</strong> (Universidad Politécnica de Madrid), con <strong>Ester Patiño</strong>, <strong>Mariló López</strong> y <strong>Sagrario Lantarón</strong>, entre otras personas, une ganchillo y matemáticas en la universidad.'
      ]
    },
    {
      id: 'refs', preset: null,
      title: '9. Fundamentos y referencias',
      key: 'Fuentes de las ideas de la app, con enlaces. Las cifras de hilos y tensión son ilustrativas.',
      body: [
        '<strong>Geometría.</strong> do Carmo, M. (1976). <em>Differential Geometry of Curves and Surfaces</em>. Prentice-Hall (curvatura de Gauss, coordenadas geodésicas, ecuación de Jacobi). Hilbert, D. (1901), sobre superficies de curvatura negativa constante. Bertrand, Diguet y Puiseux (1848), <em>Journal de Mathématiques Pures et Appliquées</em>.',
        '<strong>Crochet y matemática.</strong> Henderson, D. W. y Taimiņa, D. (2001). Crocheting the hyperbolic plane. <em>The Mathematical Intelligencer</em>, 23(2). <a href="https://doi.org/10.1007/bf03026623">doi.org/10.1007/bf03026623</a>. Osinga, H. M. y Krauskopf, B. (2004). Crocheting the Lorenz manifold. <em>The Mathematical Intelligencer</em>, 26(4). <a href="https://doi.org/10.1007/bf02985416">doi.org/10.1007/bf02985416</a>. Kekkonen, H. (2024). Crocheting Bour’s minimal surfaces. <em>The Mathematical Intelligencer</em>. <a href="https://doi.org/10.1007/s00283-023-10314-1">doi.org/10.1007/s00283-023-10314-1</a>. Edelstein, M. et al. (2022). AmiGo: Computational design of amigurumi crochet patterns. <em>ACM SCF</em>. <a href="https://doi.org/10.1145/3559400.3562005">doi.org/10.1145/3559400.3562005</a>. Archivo abierto de las conferencias Bridges: <a href="https://archive.bridgesmathart.org">archive.bridgesmathart.org</a>.',
        '<strong>Aprendizaje.</strong> Brousseau, G. (1983). Les obstacles épistémologiques et les problèmes en mathématiques. <em>Recherches en Didactique des Mathématiques</em>, 4(2). Bachelard, G. (1938). <em>La formation de l’esprit scientifique</em>. Sweller, J. (1988). Cognitive load during problem solving. <em>Cognitive Science</em>, 12(2). White, R. y Gunstone, R. (1992). <em>Probing Understanding</em>. Peppler, K. et al. (2025). Materialized action: Reformulating the “doing of” math through fiber crafting. <em>Cognition and Instruction</em>. <a href="https://doi.org/10.1080/07370008.2025.2485070">doi.org/10.1080/07370008.2025.2485070</a>.',
        '<strong>Accesibilidad basada en evidencia.</strong> Aumentar el espacio entre letras mejoró la lectura de niñas y niños con dislexia (Zorzi et al., 2012, <em>PNAS</em>, <a href="https://doi.org/10.1073/pnas.1205566109">doi.org/10.1073/pnas.1205566109</a>). En cambio, una tipografía “para dislexia” (OpenDyslexic) no mejoró la velocidad ni la precisión (Wery y Diliberto, 2016, <em>Annals of Dyslexia</em>, <a href="https://doi.org/10.1007/s11881-016-0127-1">doi.org/10.1007/s11881-016-0127-1</a>). Por eso la app ofrece más espacio y una letra legible común, no una tipografía especial. El diseño sigue las pautas WCAG 2.2 de nivel AAA en contraste y tamaño de botones.',
        '<strong>Historia del crochet.</strong> Riego de la Branchardière, E. (1846). <em>Knitting, Crochet, and Netting</em>. Londres (disponible en Project Gutenberg). Taimiņa, D. (2018). <em>Crocheting Adventures with Hyperbolic Planes</em> (2.ª ed.). CRC Press.'
      ]
    }
  ];

  L.en = [
    {
      id: 'thread', preset: 'disc',
      title: '1. From yarn to surface',
      key: 'A crochet stitch is a small piece with a width and a height. A round measures “stitches × width” and sits “rounds × height” from the center.',
      body: [
        'Yarn has a single dimension: length. Each stitch turns it into a piece of surface with a <strong>width</strong> (w) and a <strong>height</strong> (h). Fabric is a surface made of many equal pieces.',
        'When you crochet in rounds from a ring, round <em>n</em> lies at a distance <span class="math">r = n · h</span> from the center, measured within the fabric. Its length is <span class="math">C = S · w</span>, where S is the number of stitches.',
        'This is the idea behind the whole app: <strong>the shape of the fabric depends on how C grows as r grows</strong>. It is geometry “from the inside”, the kind an ant would measure while walking on the fabric without seeing it from outside.',
        'Unlike knitting, crochet works with a single live loop. That makes it easy to increase or decrease anywhere, and makes crochet a good material for building mathematical surfaces.'
      ]
    },
    {
      id: 'circle', preset: 'disc',
      title: '2. The circle and π: why “6 increases”',
      key: 'A flat circle of radius r measures 2πr. Each round adds one stitch height to the radius, so it must add 2π × height to the length. In single crochet that is about 6 stitches; in double crochet, about 12.',
      body: [
        'π is not “3.14” to memorize: it is the ratio between the length of any circle and its diameter. In the plane, a circle of radius r measures <span class="math">2πr</span>.',
        'If each round increases the radius by one stitch height (h), the round length must grow by <span class="math">2π · h</span>. Counted in stitches of width w, that is <span class="math">2π · h / w</span> increases per round.',
        'In single crochet, height is almost equal to width, so <span class="math">2π · 1 ≈ 6.3</span>: hence the rule of 6 increases. In double crochet, height is about twice the width: <span class="math">2π · 2 ≈ 12.6</span>, which is why double crochet circles start with 12. The rule is not arbitrary: it is π rounded.',
        'Two practical consequences. First, 6 is a little less than 6.3, so with some yarns the circle rises slightly. Second, if increases always fall in the same position, the circle becomes a hexagon, because curvature concentrates along six lines. Moving the increases to different places each round spreads the curvature too.'
      ]
    },
    {
      id: 'sphere', preset: 'sphere',
      title: '3. Positive curvature: the sphere',
      key: 'On a sphere, circles measure less than 2πr. So each round increases less and less, and later decreases.',
      body: [
        'On a sphere of radius R, a circle drawn at distance r (measured on the surface) from the pole measures <span class="math">C = 2πR · sin(r/R)</span>. That is always less than 2πr: length is missing compared with the plane.',
        'When a round has fewer stitches than the plane requires, the fabric cannot lie flat and rises. At first the difference is small. Past the equator (r = πR/2) the length starts to shrink and the piece closes.',
        'The classic amigurumi pattern (6, 12, 18, 24… then rounds without increases, then decreases) is a piecewise approximation of this formula. In the simulator, the “Sphere” base shape calculates the stitches directly from the sine.',
        'The sphere has <strong>constant positive curvature</strong>, <span class="math">K = 1/R²</span>. A small sphere is more curved than a large one.'
      ]
    },
    {
      id: 'hyperbolic', preset: 'hyperbolic',
      title: '4. Negative curvature: the hyperbolic plane',
      key: 'If each round grows in proportion to the previous one, length grows exponentially. There is more fabric than the plane can hold, and the only way to fit it is to ruffle.',
      body: [
        'For about two thousand years, Euclid’s fifth postulate (through a point off a line there is exactly one parallel) was thought to be a necessary truth. In the 19th century, Gauss, Bolyai and Lobachevsky showed there is a consistent geometry with infinitely many parallels: <strong>hyperbolic geometry</strong>.',
        'In the hyperbolic plane, a circle of radius r measures <span class="math">C = 2πR · sinh(r/R)</span>, which grows exponentially. If you increase “1 stitch every N stitches”, each round is a fixed percentage larger than the last, and you get the same exponential growth.',
        'Hilbert proved in 1901 that the complete hyperbolic plane cannot be built as a smooth surface in our space. Crochet partly gets around this: it makes a finite region and lets the excess settle into ruffles.',
        'In 1997, Latvian mathematician Daina Taimiņa crocheted the first model of the hyperbolic plane and published it with David Henderson in 2001. Similar shapes appear in corals, some lettuces and sea slugs: in all of them, the edge grows faster than a plane can hold.'
      ]
    },
    {
      id: 'gauss', preset: 'cylinder',
      title: '5. Measuring curvature with stitches',
      key: 'Gaussian curvature can be measured from inside a surface by comparing the length of circles with 2πr. The app does it round by round.',
      body: [
        'In 1827 Gauss proved his <em>Theorema Egregium</em> (“remarkable theorem”): the curvature K of a surface can be known by measuring distances within it, without looking at it from outside.',
        'One way to measure it is the Bertrand–Diguet–Puiseux formula (1848): <span class="math">K = (3/π) · lim (2πr − C) / r³</span>. If the circle measures less than 2πr, K is positive; if more, K is negative.',
        'The app uses an equivalent version for surfaces symmetric around a center: <span class="math">K = −C″(r) / C(r)</span>, where C″ is how fast the growth of the length changes. With rounds it becomes <span class="math">K ≈ −(C<sub>n+1</sub> − 2C<sub>n</sub> + C<sub>n−1</sub>) / (h² · C<sub>n</sub>)</span>.',
        'A tube looks curved, but its Gaussian curvature is zero: it can be unrolled onto a table without stretching. A cone also has K = 0, except at the tip, where all its curvature is concentrated. That is why paper rolls into a tube or a cone but cannot wrap a ball without wrinkling, and why every flat map of the Earth distorts something.'
      ]
    },
    {
      id: 'yarn', preset: 'disc',
      title: '6. Tension, yarns and fibers',
      key: 'Yarn thickness and tension change the size of the piece. What changes the shape is the ratio between stitch height and width. Fiber elasticity hides small errors.',
      body: [
        '<strong>Size and shape are not the same.</strong> With thicker yarn or looser tension, stitch width and height grow together. The piece comes out larger but with the same shape: it is a similar figure. Curvature changes in proportion to 1/(size)², so a larger sphere is less curved.',
        '<strong>Shape depends on height ÷ width.</strong> The increases a flat circle needs are 2π × (height ÷ width). Switching from single to double crochet doubles that ratio. Each person’s tension may also change height and width unevenly. That is why it helps to measure a swatch: the simulator’s calculator uses your measurements.',
        '<strong>Fiber elasticity.</strong> Wool has natural waviness (crimp) and a protein, keratin, with a coiled structure that stretches and recovers. Cotton, made of highly ordered cellulose, barely stretches. Acrylic sits in between, and elastane blends stretch a lot. Elastic fabric absorbs small differences in length: the same circle may look flat in wool and ruffled in cotton. In the simulator this appears as a tolerance margin with illustrative values.',
        '<strong>Stiffness and drape.</strong> With tight tension and a small hook, fabric is stiffer and holds its shape; that is why amigurumi is worked tightly, so the stuffing does not show. With loose tension, fabric sags under its own weight and the ruffles of a hyperbolic plane collapse. Blocking with water or steam can set a shape in fibers such as wool, because weak bonds inside the fiber rearrange.'
      ]
    },
    {
      id: 'obstacles', preset: null,
      title: '7. Obstacles to learning (and how the app addresses them)',
      key: 'Guy Brousseau distinguished three sources of difficulty in learning mathematics: the learner’s development (ontogenetic), the way it is taught (didactic), and the knowledge itself (epistemological).',
      body: [
        'Following Bachelard (1938), Brousseau (1983) called an <strong>obstacle</strong> a piece of knowledge that works well in one domain and produces errors outside it. It is not a lack of knowledge, but earlier knowledge that resists change.',
        '<strong>Ontogenetic obstacles</strong> (from the learner’s development). In adults, developmental limits weigh less than fine motor coordination, visual fatigue, spatial visualization and working-memory load: counting stitches while understanding a concept saturates attention (Sweller, 1988). Math anxiety left by past schooling also weighs. <em>In the app:</em> doing and understanding are separated (simulate first, crochet later), the app counts for you, tasks come in short steps, and there are accessibility settings.',
        '<strong>Didactic obstacles</strong> (from how it was taught). If geometry was learned only on paper, “plane” gets confused with “flat sheet”. If π was memorized as 3.14, it is not seen as a ratio. If patterns are passed on as recipes (“increase 6”), nobody knows why they stop working when the stitch changes. <em>In the app:</em> every pattern is derived from a formula, and the reason for 6 or 12 is explained.',
        '<strong>Epistemological obstacles</strong> (from the knowledge itself). They also appear in the history of the discipline and cannot be avoided; they must be faced. The fifth postulate was considered a necessary truth for centuries. The idea that “curved” means “bent in space” clashes with intrinsic curvature: a tube is flat for Gauss. Intuition about linear growth does not anticipate the exponential growth of the hyperbolic plane. <em>In the app:</em> use the sequence <strong>predict, observe, explain</strong> (White and Gunstone, 1992). Before changing a round, note what you think will happen. Then compare with the figure and read the explanation.'
      ]
    },
    {
      id: 'women', preset: null,
      title: '8. Women who wove this knowledge',
      key: 'For generations, crochet knowledge was carried mostly by anonymous women. In recent decades, mathematicians and artists have connected it with geometry.',
      body: [
        '<strong>Crocheters.</strong> Much crochet knowledge passed from hand to hand, unwritten, through women whose names were not kept. In Ireland, during the Great Famine (1845–1849), crochet lace supported many families. <strong>Eléonore Riego de la Branchardière</strong> published one of the first books of crochet patterns in 1846, and many more afterward. She is credited with inventing Irish crochet, although textile historians dispute that attribution.',
        '<strong>Daina Taimiņa</strong> (Latvia) crocheted the first hyperbolic plane in 1997. Her book <em>Crocheting Adventures with Hyperbolic Planes</em> received the Euler Book Prize of the Mathematical Association of America. <strong>Hinke Osinga</strong>, with Bernd Krauskopf, crocheted the Lorenz manifold in 2004, a surface from chaos theory, from computer-generated instructions.',
        '<strong>sarah-marie belcastro</strong> and <strong>Carolyn Yackel</strong> edited books that bring together mathematics and needlework. <strong>Margaret and Christine Wertheim</strong> started the Crochet Coral Reef, a collective project in which thousands of people crocheted hyperbolic forms. <strong>Shiying Dong</strong> develops “topological crochet”. <strong>Hanne Kekkonen</strong> crocheted Bour’s minimal surfaces. <strong>Beyza Aslan</strong> studied the geometry of Islamic designs in crochet.',
        'In hyperbolic geometry, <strong>Maryam Mirzakhani</strong> was the first woman to receive the Fields Medal (2014), for her work on hyperbolic surfaces. In education, <strong>Kylie Peppler</strong> studies how fiber crafts develop mathematical reasoning. In Spanish, the <strong>TejeMat</strong> project (Universidad Politécnica de Madrid), with <strong>Ester Patiño</strong>, <strong>Mariló López</strong> and <strong>Sagrario Lantarón</strong>, among others, brings crochet and mathematics together at university.'
      ]
    },
    {
      id: 'refs', preset: null,
      title: '9. Foundations and references',
      key: 'Sources for the ideas in the app, with links. The yarn and tension figures are illustrative.',
      body: [
        '<strong>Geometry.</strong> do Carmo, M. (1976). <em>Differential Geometry of Curves and Surfaces</em>. Prentice-Hall (Gaussian curvature, geodesic coordinates, Jacobi equation). Hilbert, D. (1901), on surfaces of constant negative curvature. Bertrand, Diguet and Puiseux (1848), <em>Journal de Mathématiques Pures et Appliquées</em>.',
        '<strong>Crochet and mathematics.</strong> Henderson, D. W. & Taimiņa, D. (2001). Crocheting the hyperbolic plane. <em>The Mathematical Intelligencer</em>, 23(2). <a href="https://doi.org/10.1007/bf03026623">doi.org/10.1007/bf03026623</a>. Osinga, H. M. & Krauskopf, B. (2004). Crocheting the Lorenz manifold. <em>The Mathematical Intelligencer</em>, 26(4). <a href="https://doi.org/10.1007/bf02985416">doi.org/10.1007/bf02985416</a>. Kekkonen, H. (2024). Crocheting Bour’s minimal surfaces. <em>The Mathematical Intelligencer</em>. <a href="https://doi.org/10.1007/s00283-023-10314-1">doi.org/10.1007/s00283-023-10314-1</a>. Edelstein, M. et al. (2022). AmiGo: Computational design of amigurumi crochet patterns. <em>ACM SCF</em>. <a href="https://doi.org/10.1145/3559400.3562005">doi.org/10.1145/3559400.3562005</a>. Open archive of the Bridges conferences: <a href="https://archive.bridgesmathart.org">archive.bridgesmathart.org</a>.',
        '<strong>Learning.</strong> Brousseau, G. (1983). Les obstacles épistémologiques et les problèmes en mathématiques. <em>Recherches en Didactique des Mathématiques</em>, 4(2). Bachelard, G. (1938). <em>La formation de l’esprit scientifique</em>. Sweller, J. (1988). Cognitive load during problem solving. <em>Cognitive Science</em>, 12(2). White, R. & Gunstone, R. (1992). <em>Probing Understanding</em>. Peppler, K. et al. (2025). Materialized action: Reformulating the “doing of” math through fiber crafting. <em>Cognition and Instruction</em>. <a href="https://doi.org/10.1080/07370008.2025.2485070">doi.org/10.1080/07370008.2025.2485070</a>.',
        '<strong>Evidence-based accessibility.</strong> Extra letter spacing improved reading in children with dyslexia (Zorzi et al., 2012, <em>PNAS</em>, <a href="https://doi.org/10.1073/pnas.1205566109">doi.org/10.1073/pnas.1205566109</a>). By contrast, a “dyslexia” typeface (OpenDyslexic) did not improve reading rate or accuracy (Wery & Diliberto, 2016, <em>Annals of Dyslexia</em>, <a href="https://doi.org/10.1007/s11881-016-0127-1">doi.org/10.1007/s11881-016-0127-1</a>). That is why the app offers more spacing and a common legible typeface, not a special font. The design follows WCAG 2.2 level AAA guidance for contrast and target size.',
        '<strong>Crochet history.</strong> Riego de la Branchardière, E. (1846). <em>Knitting, Crochet, and Netting</em>. London (available on Project Gutenberg). Taimiņa, D. (2018). <em>Crocheting Adventures with Hyperbolic Planes</em> (2nd ed.). CRC Press.'
      ]
    }
  ];

  L.pt = [
    {
      id: 'thread', preset: 'disc',
      title: '1. Da linha à superfície',
      key: 'Um ponto de crochê é uma pequena peça com largura e altura. Uma carreira mede “pontos × largura” e fica a “carreiras × altura” do centro.',
      body: [
        'A linha tem uma só dimensão: comprimento. Cada ponto a transforma em uma peça de superfície com <strong>largura</strong> (w) e <strong>altura</strong> (h). O tecido é uma superfície feita de muitas peças iguais.',
        'Quando você trabalha em carreiras a partir de um anel, a carreira <em>n</em> fica a uma distância <span class="math">r = n · h</span> do centro, medida por dentro do tecido. Seu comprimento é <span class="math">C = S · w</span>, onde S é a quantidade de pontos.',
        'Esta é a ideia de todo o app: <strong>a forma do tecido depende de como C cresce à medida que r cresce</strong>. É uma geometria “de dentro”, como a que uma formiga mediria andando sobre o tecido sem poder vê-lo de fora.',
        'Diferente do tricô, o crochê trabalha com um só ponto vivo. Por isso é fácil aumentar ou diminuir em qualquer lugar, e o crochê é um bom material para construir superfícies matemáticas.'
      ]
    },
    {
      id: 'circle', preset: 'disc',
      title: '2. O círculo e π: por que “6 aumentos”',
      key: 'Um círculo plano de raio r mede 2πr. Cada carreira soma uma altura de ponto ao raio, então deve somar 2π × altura ao comprimento. Em ponto baixo isso dá uns 6 pontos; em ponto alto, uns 12.',
      body: [
        'π não é “3,14” para decorar: é a razão entre o comprimento de qualquer círculo e seu diâmetro. No plano, um círculo de raio r mede <span class="math">2πr</span>.',
        'Se cada carreira aumenta o raio em uma altura de ponto (h), o comprimento da carreira deve crescer <span class="math">2π · h</span>. Contado em pontos de largura w, isso dá <span class="math">2π · h / w</span> aumentos por carreira.',
        'Em ponto baixo a altura é quase igual à largura, então <span class="math">2π · 1 ≈ 6,3</span>: daí a regra dos 6 aumentos. Em ponto alto a altura é cerca do dobro da largura: <span class="math">2π · 2 ≈ 12,6</span>, e por isso os círculos de ponto alto começam com 12. A regra não é arbitrária: é π arredondado.',
        'Duas consequências práticas. Primeira: 6 é um pouco menos que 6,3, então com algumas linhas o círculo levanta um pouco. Segunda: se os aumentos caem sempre na mesma posição, o círculo fica hexagonal, porque a curvatura se concentra em seis linhas. Mudar os aumentos de lugar a cada carreira também distribui a curvatura.'
      ]
    },
    {
      id: 'sphere', preset: 'sphere',
      title: '3. Curvatura positiva: a esfera',
      key: 'Numa esfera, os círculos medem menos que 2πr. Por isso se aumenta cada vez menos e depois se diminui.',
      body: [
        'Numa esfera de raio R, um círculo traçado a uma distância r (medida sobre a superfície) a partir do polo mede <span class="math">C = 2πR · sen(r/R)</span>. Esse valor é sempre menor que 2πr: falta comprimento em relação ao plano.',
        'Quando uma carreira tem menos pontos do que o plano pede, o tecido não cabe estendido e levanta. No início a diferença é pequena. Depois do equador (r = πR/2) o comprimento começa a diminuir e a peça fecha.',
        'A receita clássica de amigurumi (6, 12, 18, 24… depois carreiras sem aumentos e então diminuições) é uma aproximação por trechos desta fórmula. No simulador, a forma base “Esfera” calcula os pontos diretamente com o seno.',
        'A esfera tem <strong>curvatura positiva constante</strong>, <span class="math">K = 1/R²</span>. Uma esfera pequena é mais curva que uma grande.'
      ]
    },
    {
      id: 'hyperbolic', preset: 'hyperbolic',
      title: '4. Curvatura negativa: o plano hiperbólico',
      key: 'Se cada carreira cresce em proporção à anterior, o comprimento cresce de forma exponencial. Sobra tecido em relação ao plano, e a única maneira de acomodá-lo é ondular.',
      body: [
        'Durante cerca de dois mil anos, pensou-se que o quinto postulado de Euclides (por um ponto fora de uma reta passa uma única paralela) era uma verdade necessária. No século XIX, Gauss, Bolyai e Lobachevsky mostraram que existe uma geometria coerente com infinitas paralelas: a <strong>geometria hiperbólica</strong>.',
        'No plano hiperbólico, um círculo de raio r mede <span class="math">C = 2πR · senh(r/R)</span>, que cresce de forma exponencial. Se você aumenta “1 ponto a cada N pontos”, cada carreira é uma porcentagem maior que a anterior, e obtém esse mesmo crescimento exponencial.',
        'Hilbert demonstrou em 1901 que o plano hiperbólico completo não pode ser construído como superfície lisa no nosso espaço. O crochê contorna isso em parte: faz uma região finita e deixa o excesso se acomodar em ondas.',
        'Em 1997 a matemática letã Daina Taimiņa fez em crochê o primeiro modelo do plano hiperbólico e o publicou com David Henderson em 2001. Formas parecidas aparecem em corais, em algumas alfaces e em lesmas-do-mar: em todas, a borda cresce mais rápido do que cabe em um plano.'
      ]
    },
    {
      id: 'gauss', preset: 'cylinder',
      title: '5. Medir a curvatura com pontos',
      key: 'A curvatura de Gauss pode ser medida de dentro da superfície, comparando o comprimento dos círculos com 2πr. O app faz isso carreira por carreira.',
      body: [
        'Em 1827 Gauss demonstrou seu <em>Theorema Egregium</em> (“teorema notável”): a curvatura K de uma superfície pode ser conhecida medindo só distâncias dentro dela, sem olhá-la de fora.',
        'Uma forma de medi-la é a fórmula de Bertrand, Diguet e Puiseux (1848): <span class="math">K = (3/π) · lim (2πr − C) / r³</span>. Se o círculo mede menos que 2πr, K é positiva; se mede mais, K é negativa.',
        'O app usa uma versão equivalente para superfícies simétricas em torno de um centro: <span class="math">K = −C″(r) / C(r)</span>, onde C″ é quanto muda o crescimento do comprimento. Com carreiras, fica <span class="math">K ≈ −(C<sub>n+1</sub> − 2C<sub>n</sub> + C<sub>n−1</sub>) / (h² · C<sub>n</sub>)</span>.',
        'Um tubo parece curvo, mas sua curvatura de Gauss é zero: pode ser desenrolado sobre a mesa sem esticar. Um cone também tem K = 0, exceto na ponta, onde toda a curvatura se concentra. Por isso um papel enrola em tubo ou cone, mas não forra uma bola sem amassar. É também por isso que todo mapa plano da Terra distorce algo.'
      ]
    },
    {
      id: 'yarn', preset: 'disc',
      title: '6. Tensão, linhas e fibras',
      key: 'A espessura da linha e a tensão mudam o tamanho da peça. O que muda a forma é a proporção entre altura e largura do ponto. A elasticidade da fibra disfarça erros pequenos.',
      body: [
        '<strong>Tamanho e forma não são a mesma coisa.</strong> Com linha mais grossa ou tensão mais solta, a largura e a altura do ponto crescem juntas. A peça fica maior, mas com a mesma forma: é uma figura semelhante. A curvatura muda na proporção de 1/(tamanho)², então uma esfera maior é menos curva.',
        '<strong>A forma depende de altura ÷ largura.</strong> Os aumentos de que um círculo plano precisa são 2π × (altura ÷ largura). Trocar ponto baixo por ponto alto dobra essa proporção. A tensão de cada pessoa também pode mudar altura e largura de modo desigual. Por isso vale medir uma amostra: a calculadora do simulador usa suas medidas.',
        '<strong>Elasticidade da fibra.</strong> A lã tem ondulações naturais (crimp) e uma proteína, a queratina, com estrutura em espiral que estica e se recupera. O algodão, feito de celulose muito ordenada, quase não estica. O acrílico fica no meio, e as misturas com elastano esticam bastante. Um tecido elástico absorve pequenas diferenças de comprimento: o mesmo círculo pode parecer plano em lã e ondulado em algodão. No simulador, isso aparece como uma margem de tolerância com valores ilustrativos.',
        '<strong>Rigidez e caimento.</strong> Com tensão apertada e agulha pequena o tecido fica mais rígido e sustenta a forma; por isso o amigurumi é feito apertado, para o enchimento não aparecer. Com tensão solta o tecido cai pelo próprio peso e as ondas de um plano hiperbólico achatam. O bloqueio com água ou vapor pode fixar uma forma em fibras como a lã, porque ligações fracas dentro da fibra se reorganizam.'
      ]
    },
    {
      id: 'obstacles', preset: null,
      title: '7. Obstáculos para aprender (e como o app lida com eles)',
      key: 'Guy Brousseau distinguiu três origens das dificuldades ao aprender matemática: o desenvolvimento de quem aprende (ontogenéticos), a forma de ensinar (didáticos) e o próprio conhecimento (epistemológicos).',
      body: [
        'Seguindo Bachelard (1938), Brousseau (1983) chamou de <strong>obstáculo</strong> um conhecimento que funciona bem em um campo e produz erros fora dele. Não é falta de saber, mas um saber anterior que resiste a mudar.',
        '<strong>Obstáculos ontogenéticos</strong> (do desenvolvimento de quem aprende). Em pessoas adultas pesam menos os limites do desenvolvimento e mais a coordenação fina das mãos, a fadiga visual, a capacidade de visualizar no espaço e a carga da memória de trabalho: contar pontos e entender um conceito ao mesmo tempo satura a atenção (Sweller, 1988). Também pesa a ansiedade matemática deixada pela história escolar. <em>No app:</em> o fazer é separado do compreender (primeiro simular, depois fazer o crochê), o app conta por você, as tarefas vêm em passos curtos e há ajustes de acessibilidade.',
        '<strong>Obstáculos didáticos</strong> (de como se ensinou). Se a geometria foi aprendida só no papel, “plano” se confunde com “folha lisa”. Se π foi decorado como 3,14, não é visto como uma razão. Se as receitas são passadas como fórmulas prontas (“aumente 6”), ao trocar de ponto ninguém sabe por que elas deixam de funcionar. <em>No app:</em> cada receita é derivada de uma fórmula e se explica de onde vem o 6 ou o 12.',
        '<strong>Obstáculos epistemológicos</strong> (do próprio conhecimento). Aparecem também na história da disciplina e não podem ser evitados; é preciso enfrentá-los. O quinto postulado foi considerado verdade necessária por séculos. A ideia de que “curvo” significa “dobrado no espaço” se choca com a curvatura intrínseca: um tubo é plano para Gauss. A intuição do crescimento linear não antecipa o crescimento exponencial do plano hiperbólico. <em>No app:</em> use a sequência <strong>prever, observar e explicar</strong> (White e Gunstone, 1992). Antes de mudar uma carreira, anote o que acha que vai acontecer. Depois compare com a figura e leia a explicação.'
      ]
    },
    {
      id: 'women', preset: null,
      title: '8. Mulheres que teceram este conhecimento',
      key: 'Por gerações, o conhecimento do crochê foi sustentado sobretudo por mulheres anônimas. Nas últimas décadas, matemáticas e artistas o conectaram à geometria.',
      body: [
        '<strong>Crocheteiras.</strong> Grande parte do saber do crochê passou de mão em mão, sem registro escrito, por mulheres cujos nomes não foram guardados. Na Irlanda, durante a Grande Fome (1845–1849), a renda de crochê foi sustento para muitas famílias. <strong>Eléonore Riego de la Branchardière</strong> publicou em 1846 um dos primeiros livros de receitas de crochê, e muitos outros depois. Atribui-se a ela a invenção do crochê irlandês, embora historiadoras do têxtil contestem essa atribuição.',
        '<strong>Daina Taimiņa</strong> (Letônia) fez em 1997 o primeiro plano hiperbólico em crochê. Seu livro <em>Crocheting Adventures with Hyperbolic Planes</em> recebeu o prêmio Euler da Mathematical Association of America. <strong>Hinke Osinga</strong>, com Bernd Krauskopf, fez em 2004 a variedade de Lorenz, uma superfície da teoria do caos, a partir de instruções calculadas por computador.',
        '<strong>sarah-marie belcastro</strong> e <strong>Carolyn Yackel</strong> editaram livros que reúnem matemática e trabalhos têxteis. <strong>Margaret e Christine Wertheim</strong> iniciaram o Recife de Coral de Crochê, um projeto coletivo em que milhares de pessoas fizeram formas hiperbólicas. <strong>Shiying Dong</strong> desenvolve o “crochê topológico”. <strong>Hanne Kekkonen</strong> fez as superfícies mínimas de Bour. <strong>Beyza Aslan</strong> estudou a geometria de desenhos islâmicos em crochê.',
        'Em geometria hiperbólica, <strong>Maryam Mirzakhani</strong> foi a primeira mulher a receber a Medalha Fields (2014), por seu trabalho sobre superfícies hiperbólicas. Em educação, <strong>Kylie Peppler</strong> pesquisa como os trabalhos têxteis desenvolvem o raciocínio matemático. Em espanhol, o projeto <strong>TejeMat</strong> (Universidad Politécnica de Madrid), com <strong>Ester Patiño</strong>, <strong>Mariló López</strong> e <strong>Sagrario Lantarón</strong>, entre outras pessoas, une crochê e matemática na universidade.'
      ]
    },
    {
      id: 'refs', preset: null,
      title: '9. Fundamentos e referências',
      key: 'Fontes das ideias do app, com links. Os valores de linhas e tensão são ilustrativos.',
      body: [
        '<strong>Geometria.</strong> do Carmo, M. (1976). <em>Differential Geometry of Curves and Surfaces</em>. Prentice-Hall (curvatura de Gauss, coordenadas geodésicas, equação de Jacobi). Hilbert, D. (1901), sobre superfícies de curvatura negativa constante. Bertrand, Diguet e Puiseux (1848), <em>Journal de Mathématiques Pures et Appliquées</em>.',
        '<strong>Crochê e matemática.</strong> Henderson, D. W. e Taimiņa, D. (2001). Crocheting the hyperbolic plane. <em>The Mathematical Intelligencer</em>, 23(2). <a href="https://doi.org/10.1007/bf03026623">doi.org/10.1007/bf03026623</a>. Osinga, H. M. e Krauskopf, B. (2004). Crocheting the Lorenz manifold. <em>The Mathematical Intelligencer</em>, 26(4). <a href="https://doi.org/10.1007/bf02985416">doi.org/10.1007/bf02985416</a>. Kekkonen, H. (2024). Crocheting Bour’s minimal surfaces. <em>The Mathematical Intelligencer</em>. <a href="https://doi.org/10.1007/s00283-023-10314-1">doi.org/10.1007/s00283-023-10314-1</a>. Edelstein, M. et al. (2022). AmiGo: Computational design of amigurumi crochet patterns. <em>ACM SCF</em>. <a href="https://doi.org/10.1145/3559400.3562005">doi.org/10.1145/3559400.3562005</a>. Arquivo aberto das conferências Bridges: <a href="https://archive.bridgesmathart.org">archive.bridgesmathart.org</a>.',
        '<strong>Aprendizagem.</strong> Brousseau, G. (1983). Les obstacles épistémologiques et les problèmes en mathématiques. <em>Recherches en Didactique des Mathématiques</em>, 4(2). Bachelard, G. (1938). <em>La formation de l’esprit scientifique</em>. Sweller, J. (1988). Cognitive load during problem solving. <em>Cognitive Science</em>, 12(2). White, R. e Gunstone, R. (1992). <em>Probing Understanding</em>. Peppler, K. et al. (2025). Materialized action: Reformulating the “doing of” math through fiber crafting. <em>Cognition and Instruction</em>. <a href="https://doi.org/10.1080/07370008.2025.2485070">doi.org/10.1080/07370008.2025.2485070</a>.',
        '<strong>Acessibilidade baseada em evidências.</strong> Aumentar o espaço entre letras melhorou a leitura de crianças com dislexia (Zorzi et al., 2012, <em>PNAS</em>, <a href="https://doi.org/10.1073/pnas.1205566109">doi.org/10.1073/pnas.1205566109</a>). Já uma fonte “para dislexia” (OpenDyslexic) não melhorou velocidade nem precisão (Wery e Diliberto, 2016, <em>Annals of Dyslexia</em>, <a href="https://doi.org/10.1007/s11881-016-0127-1">doi.org/10.1007/s11881-016-0127-1</a>). Por isso o app oferece mais espaço e uma letra legível comum, não uma fonte especial. O design segue as diretrizes WCAG 2.2 de nível AAA para contraste e tamanho de botões.',
        '<strong>História do crochê.</strong> Riego de la Branchardière, E. (1846). <em>Knitting, Crochet, and Netting</em>. Londres (disponível no Project Gutenberg). Taimiņa, D. (2018). <em>Crocheting Adventures with Hyperbolic Planes</em> (2.ª ed.). CRC Press.'
      ]
    }
  ];

  root.CG = root.CG || {};
  root.CG.LESSONS = L;
})(typeof window !== 'undefined' ? window : globalThis);
