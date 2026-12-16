# Crochet y Geometría

App web educativa para personas adultas que aprenden crochet y tienen nociones básicas de matemáticas. Simula cómo cambia la forma de un tejido en vueltas al aumentar o disminuir puntos, y explica por qué: círculos y π, curvatura positiva (esfera), curvatura cero (cono, tubo) y curvatura negativa (plano hiperbólico).

*English and Brazilian Portuguese below. · Português do Brasil e inglês abaixo.*

## Funciones

| Área | Qué hace |
|---|---|
| Simulador | Elige punto, grosor de hilo, fibra y tensión. Parte de una forma base calculada con su fórmula (círculo, esfera, cono, tubo, plano hiperbólico) y cambia los aumentos de cada vuelta con − y +. |
| Vistas | 3D con giro manual (sin animación), perfil (corte por el eje) y diagrama de vueltas con aumentos y disminuciones. |
| Explicación | Texto que cambia con cada ajuste: compara el largo de la vuelta con 2πr, describe el estado (plana, se levanta, se cierra, ondula, se frunce) y calcula la curvatura de Gauss. |
| Calculadora de muestra | Con puntos y vueltas en 10 cm, el modelo usa las medidas reales de quien teje. |
| Arrecife | Diseñador de arrecifes con 7 tipos de pieza (alga hiperbólica, trompeta o pseudoesfera, coral cerebro, esfera, esponja tubular, cono, abanico), cada una modelable en el simulador; vista lateral del arrecife; descarga de todos los patrones (.txt), del arrecife (.json) y de la imagen (.png). Incluye el proyecto Crochet Coral Reef de Margaret y Christine Wertheim con enlaces a sus exposiciones, y una sección sobre arrecifes reales con cifras y fuentes (revisadas en diciembre de 2026). |
| Lecciones | 9 lecciones cortas: del hilo a la superficie, π, esfera, plano hiperbólico, curvatura de Gauss, tensión e hilos, obstáculos de aprendizaje, mujeres en esta historia, referencias. |
| Guardar y exportar | Guarda proyectos en el navegador; descarga el patrón (.txt), el proyecto (.json, reimportable), la figura (.png) y el diagrama (.svg); imprime o guarda como PDF. |
| Idiomas | Español latinoamericano, inglés (términos de EE. UU.) y portugués de Brasil. |
| Accesibilidad | Perfiles TEA, TDAH, baja visión y dislexia; tamaño de texto, espaciado, letra legible, alto contraste, modo oscuro, modo foco, textos esenciales, modo predecible, líneas gruesas. |

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `crochet-geometria`).
2. Sube todos los archivos de esta carpeta a la raíz del repositorio, con la misma estructura.
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. Al cabo de un minuto la app queda en `https://<tu-usuario>.github.io/crochet-geometria/`.

No requiere compilación ni dependencias. También funciona abriendo `index.html` directamente en el navegador.

## Estructura

```
index.html          Estructura de la página
css/styles.css      Paleta, temas claro/oscuro, alto contraste, ajustes de lectura
js/model.js         Modelo geométrico (sin interfaz; se puede probar con Node)
js/render.js        Dibujo de la vista 3D, el perfil, el diagrama y el SVG
js/i18n.js          Textos de la interfaz en es / en / pt
js/reef-i18n.js     Textos, exposiciones y datos de la sección Arrecife
js/reef.js          Diseñador de arrecifes, proyecto y arrecifes reales
js/content.js       Lecciones en es / en / pt
js/app.js           Interfaz, accesibilidad, guardado y exportación
```

## Fundamento del modelo

Cada vuelta *n* es un anillo cuyo borde está a una distancia *r = n·h* del centro (*h* = alto del punto) y cuyo largo es *C = S·w* (*S* = puntos, *w* = ancho del punto).

- **Círculo plano:** *C = 2πr*. Cada vuelta debe sumar *2π·h/w* puntos: unos 6 en punto bajo y unos 12 en punto alto.
- **Curvatura de Gauss:** para superficies con simetría alrededor del centro, *K = −C″(r)/C(r)*. Con vueltas discretas: *K ≈ −(C₍ₙ₊₁₎ − 2Cₙ + C₍ₙ₋₁₎)/(h²·Cₙ)*.
- **Forma 3D:** superficie de revolución con radio de anillo *C/2π*. Si el anillo necesita crecer más que un alto de punto, el sobrante se representa con ondas. Las ondas son cualitativas; la curvatura es cuantitativa.
- **Fibra y tensión:** la tensión y el grosor cambian el tamaño (figura semejante); la forma depende de la razón alto/ancho. La elasticidad de la fibra se modela como un margen de tolerancia con valores ilustrativos.

Los valores típicos de alto/ancho (0,95 punto bajo; 1,5 medio punto alto; 1,9 punto alto) son aproximaciones. La calculadora de muestra los reemplaza por medidas reales.

## Accesibilidad

- Contraste de texto de 7:1 o más (WCAG AAA) en modo claro y oscuro; botones de al menos 44 × 44 px.
- Sin animaciones ni sonidos. La vista 3D se gira con controles deslizantes.
- La figura tiene una descripción en texto y una tabla equivalente para lectores de pantalla. El estado de cada vuelta se indica con color y con tipo de línea.
- Dislexia: la app aumenta el espacio entre letras, palabras y líneas y acorta las líneas de texto. No usa una tipografía “para dislexia”, porque la evidencia no muestra beneficio (Wery y Diliberto, 2016) y sí lo muestra para el espaciado (Zorzi et al., 2012).
- Los ajustes se guardan en el navegador (`localStorage`) y la app sigue funcionando si el navegador no permite guardar.

## Mantener los datos al día

Las cifras sobre arrecifes reales (NOAA, GCRMN, UICN, PNUMA) y las fechas de exposiciones están en `js/reef-i18n.js`. Conviene revisarlas una vez al año.

## Ideas para versiones futuras

- Instalación como app sin conexión (PWA con *service worker*).
- Formas en filas (no en vueltas) para tejer el plano hiperbólico desde una cadena, como en el modelo original de Taimiņa.
- Modo taller: una persona proyecta y las demás registran predicciones antes de cada cambio.
- Más lecciones: superficies mínimas, banda de Möbius y otras formas topológicas.

## Referencias principales

- Henderson, D. W. y Taimiņa, D. (2001). Crocheting the hyperbolic plane. *The Mathematical Intelligencer*, 23(2). https://doi.org/10.1007/bf03026623
- Osinga, H. M. y Krauskopf, B. (2004). Crocheting the Lorenz manifold. *The Mathematical Intelligencer*, 26(4). https://doi.org/10.1007/bf02985416
- Brousseau, G. (1983). Les obstacles épistémologiques et les problèmes en mathématiques. *Recherches en Didactique des Mathématiques*, 4(2).
- Peppler, K. et al. (2025). Materialized action: Reformulating the “doing of” math through fiber crafting. *Cognition and Instruction*. https://doi.org/10.1080/07370008.2025.2485070
- Zorzi, M. et al. (2012). Extra-large letter spacing improves reading in dyslexia. *PNAS*. https://doi.org/10.1073/pnas.1205566109
- Wery, J. J. y Diliberto, J. A. (2016). The effect of a specialized dyslexia font, OpenDyslexic, on reading rate and accuracy. *Annals of Dyslexia*. https://doi.org/10.1007/s11881-016-0127-1

La lista completa está en la lección 9 de la app.

## Licencia

[Creative Commons Atribución 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.es). Ver `LICENSE` en la carpeta principal del repositorio.

---

## English

Educational web app for adults learning crochet with basic math. It simulates how a piece worked in rounds changes shape as you increase or decrease, and explains why (π, positive, zero and negative Gaussian curvature). Interface and lessons in Latin American Spanish, English (US terms) and Brazilian Portuguese. Accessibility profiles for autism, ADHD, low vision and dyslexia, plus dark mode. Save projects in the browser; export pattern (.txt), project (.json), figure (.png) and diagram (.svg).

**Deploy:** upload the files to a GitHub repository, then *Settings → Pages → Deploy from a branch → main / root*. No build step.

## Português (Brasil)

App web educativo para pessoas adultas que aprendem crochê e têm noções básicas de matemática. Simula como muda a forma de uma peça em carreiras ao aumentar ou diminuir pontos e explica por quê (π, curvatura de Gauss positiva, zero e negativa). Interface e lições em espanhol latino-americano, inglês e português do Brasil. Perfis de acessibilidade para TEA, TDAH, baixa visão e dislexia, além de modo escuro. Salve projetos no navegador; exporte a receita (.txt), o projeto (.json), a figura (.png) e o diagrama (.svg).

**Publicar:** envie os arquivos para um repositório no GitHub e use *Settings → Pages → Deploy from a branch → main / root*. Não precisa de compilação.
