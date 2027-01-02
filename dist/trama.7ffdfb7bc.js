"use strict";
const canvasPacks=["grains","surfaces","space3","letters","mouse","hero","wipe","scrolly","mapFx","astroFx","dataFx","aiFx","labCanvas","autorLab","photoLab","proyeccion","contacto","origen","sala"];
const story9={"prado9":["parallax","Paralaje con pétalos"],"ritual9":["zoom","Máscara de trazo"],"carmesi9":["unveil","Telón y tipografía"],"hola9":["rise","Introducción multilingüe"],"origami9":["tilt","Volumen plegado"],"nigiri9":["slide","Carta de autor"],"pigmento9":["zoom","Cosmética interactiva"],"levante9":["parallax","Villas sobre el mar"],"eje9":["unveil","Arquitectura y estructura"],"cueva9":["zoom","Túnel de hielo"],"rally9":["parallax","Rally / competición"],"abismo9":["zoom","Archivo oceánico"],"retina9":["unveil","Óptica / gafas de sol"],"meridiano9":["parallax","Refugio / bosque"],"tension9":["tilt","Auriculares / sonido"],"zumo9":["slide","Limón / receta"],"plinto9":["unveil","Museo / exposición"],"atol9":["zoom","Cuaderno de navegación"],"lila9":["rise","Soda / bebida"],"mirador9":["parallax","Viaje en tren"],"vuelta9":["tilt","Motorsport / cronómetro"],"marco9":["rise","Estudio / archivo"]};
const baseStories={"senda":["parallax","Expediciones de montaña"],"pulso":["unveil","Moda urbana"],"formaCasa":["slide","Estudio de arquitectura"],"onda":["tilt","Producto de audio"],"petalo":["zoom","Revista botánica"],"brava":["rise","Escuela de surf"],"arcilla":["slide","Cerámica artesanal"],"savia":["zoom","Cuidado personal"],"dunaWeb":["unveil","Guía de viajes"],"estudio":["tilt","Portafolio creativo"],"indice":["rise","Software y datos"],"archivo":["parallax","Fotografía de autor"],"menuSitio":["unveil","Navegación"],"portadaSitio":["zoom","Inicio"],"galeriaSitio":["slide","Proyectos"],"antesSitio":["unveil","Comparador"],"productoSitio":["tilt","Tienda"],"valoresSitio":["rise","Resultados"],"sobreSitio":["parallax","Sobre nosotros"],"planesSitio":["rise","Suscripciones"],"resenasSitio":["slide","Opiniones"],"faqSitio":["rise","Acordeón"],"ctaSitio":["zoom","Conversión"],"footerSitio":["parallax","Contacto"],"folioLab":["slide","Índice de tarjetas 3D"],"corteLab":["zoom","Edición de video"],"nodoLab":["unveil","Edición colaborativa"],"aeroLab":["tilt","Tienda deportiva"],"cintaLab":["parallax","Carrusel con refracción"],"irisLab":["rise","Revelado por franjas"],"cumbre":["parallax","Paisaje por planos"],"galeriaCompra":["tilt","Obra y compra"],"taza":["slide","Aplicación en tres pantallas"],"clubFlor":["rise","Suscripción con pétalos"],"boletinSur":["unveil","Formulario sobre el paisaje"],"auricular":["zoom","Producto y especificaciones"],"altitudAutor":["parallax","Crónica de ascenso"],"especimenAutor":["slide","Fundición tipográfica"],"orbitaAutor":["zoom","Cámara compacta"],"tableroAutor":["unveil","Temporada de velocidad"],"cocinaAutor":["rise","Comida honesta, cada día"]};
const categories={"ui":"Diseño UI","grid":"Composición","motion":"Interacción","nav":"Navegación","form":"Formularios","research":"Investigación","ux":"Estrategia UX","test":"Evaluación","access":"Accesibilidad","labUI":"Interacción","labViz":"Datos","labMotion":"Movimiento","labBlock":"Sección web","labCanvas":"Puntero","grains":"Partículas","surfaces":"Fondos","space3":"3D","letters":"Tipografía","mouse":"Cursores","hero":"Portadas","wipe":"Transiciones","scrolly":"Scroll","enterFx":"Entradas","leaveFx":"Salidas","depthFx":"Tarjetas 3D","microFx":"Controles","galleryFx":"Galerías","shopFx":"Tiendas","mapFx":"Mapas","dataFx":"Datos","aiFx":"IA","astroFx":"Espacio","site":"Sitio web","section":"Sección"};
const sources={"css":["MDN · CSS","https://developer.mozilla.org/es/docs/Web/CSS"],"style":["web.dev · Aprende CSS","https://web.dev/learn/css/"],"blur":["MDN · Filtros de fondo","https://developer.mozilla.org/es/docs/Web/CSS/Reference/Properties/backdrop-filter"],"grid":["MDN · CSS Grid","https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout"],"responsive":["MDN · Diseño adaptable","https://developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout/Responsive_Design"],"design":["web.dev · Diseño adaptable","https://web.dev/learn/design/"],"patterns":["W3C · Patrones de interacción","https://www.w3.org/WAI/ARIA/apg/patterns/"],"components":["USWDS · Componentes","https://designsystem.digital.gov/components/"],"forms":["W3C · Formularios","https://www.w3.org/WAI/tutorials/forms/"],"gov":["GOV.UK · Patrones de diseño","https://design-system.service.gov.uk/patterns/"],"research":["NN/g · Métodos de investigación","https://www.nngroup.com/articles/which-ux-research-methods/"],"manual":["GOV.UK · Investigación de usuarios","https://www.gov.uk/service-manual/user-research"],"interview":["GOV.UK · Entrevistas","https://www.gov.uk/service-manual/user-research/using-in-depth-interviews"],"context":["GOV.UK · Observación en contexto","https://www.gov.uk/service-manual/user-research/contextual-research-and-observation"],"usability":["GOV.UK · Pruebas de usabilidad","https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing"],"service":["Service Design Tools · Herramientas","https://servicedesigntools.org/tools"],"maps":["NN/g · Mapas de experiencia","https://www.nngroup.com/articles/ux-mapping-cheat-sheet/"],"wire":["Figma · Wireframing","https://www.figma.com/resource-library/what-is-wireframing/"],"thinking":["NN/g · Design Thinking","https://www.nngroup.com/articles/design-thinking/"],"system":["Figma · Sistemas de diseño","https://www.figma.com/resource-library/design-system-examples/"],"double":["Design Council · Doble diamante","https://www.designcouncil.org.uk/our-resources/the-double-diamond/"],"ab":["NN/g · Pruebas A/B","https://www.nngroup.com/articles/ab-testing/"],"heuristics":["NN/g · Heurísticas de usabilidad","https://www.nngroup.com/articles/ten-usability-heuristics/"],"contrast":["W3C · Contraste mínimo","https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"],"checks":["W3C · Revisión inicial de accesibilidad","https://www.w3.org/WAI/test-evaluate/preliminary/"],"trend":["The SEO Labs · Web Design Keywords","https://www.theseolabs.com/keywords-lists/web-design/"],"study":["MeasuringU · Encuesta UXPA 2024","https://measuringu.com/ux-methods-2024/"],"nibble":["Galavic · Nibble","https://galavic.world/projects/nibble"],"sprint":["Google · Crazy 8s","https://designsprintkit.withgoogle.com/methodology/phase3-sketch/crazy-8s"],"first":["Lyssna · Primer clic","https://help.lyssna.com/en/articles/4952940-click-test-sections"],"five":["Lyssna · Guía de pruebas","https://www.lyssna.com/guides/usability-testing-guide/"],"funnel":["Google Analytics · Embudos","https://support.google.com/analytics/answer/9327974?hl=es"],"sus":["MeasuringU · Escala SUS","https://measuringu.com/sus/"],"tree":["MeasuringU · Prueba de árbol","https://measuringu.com/services/tree-testing/"],"heat":["Microsoft Clarity · Mapas de calor","https://clarity.microsoft.com/heatmaps?skipRedirect=1"],"type":["web.dev · Tipografía","https://web.dev/learn/design/typography"],"animate":["web.dev · Animaciones de interfaz","https://web.dev/articles/animations-guide"],"frames":["MDN · Actualización de animaciones","https://developer.mozilla.org/es/docs/Web/API/Window/requestAnimationFrame"],"masks":["MDN · Máscaras en SVG","https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/mask"],"gallery":["web.dev · Galerías de imágenes","https://web.dev/articles/baseline-in-action-image-gallery"],"upload":["USWDS · Selección de archivos","https://designsystem.digital.gov/components/file-input/"],"observe":["MDN · Intersection Observer","https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API"],"notFound":["GOV.UK · Páginas no encontradas","https://design-system.service.gov.uk/patterns/page-not-found-pages/"],"menu":["NN/g · Megamenús","https://www.nngroup.com/articles/mega-menus-work-well/"],"pin":["MDN · Posición de elementos","https://developer.mozilla.org/es/docs/Web/CSS/Reference/Properties/position"],"difficulty":["MeasuringU · Pregunta de facilidad","https://measuringu.com/seq10/"],"jobs":["NN/g · Jobs to be Done","https://www.nngroup.com/articles/personas-jobs-be-done/"],"hmw":["Google · Preguntas de diseño","https://designsprintkit.withgoogle.com/methodology/phase1-understand/hmw-sharing-and-affinity-mapping"],"walk":["NN/g · Recorridos cognitivos","https://www.nngroup.com/articles/cognitive-walkthroughs/"],"prefs":["Lyssna · Prueba de preferencia","https://help.lyssna.com/en/articles/4952946-preference-test-sections"],"zonas":["MDN · Fechas y zonas horarias","https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat"],"tiktok2":["Charles Liu · Movimiento web","https://www.tiktok.com/@charles.unemployed/video/7716229329457450247"],"msites":["MotionSites","https://motionsites.ai/"],"horizonx":["HorizonX","https://horizonx.so/"],"libraries":["Libraries.dev","https://libraries.dev/"],"bencho":["Bencho","https://bencho.dev/"],"boardui":["BoardUI","https://boardui.com/"],"beui":["beUI","https://beui.dev/components/motion"],"transitions":["Transitions.dev","https://transitions.dev/"],"arcui":["Arc UI","https://uiarc.dev/"],"kobra":["Kobra","https://kobra.systems/"],"evil":["Evil Charts","https://evilcharts.com/docs"],"bookShelf":["Estantería de beUI","https://beui.dev/components/motion/bookshelf"],"galaxyUI":["Customer Galaxy de Arc UI","https://uiarc.dev/components/blocks/customer-galaxy"],"radialUI":["Gráfico radial de Evil Charts","https://evilcharts.com/docs/recharts/radial-chart/static"],"postDeck":["Estudio de movimiento · @stopslopai","https://x.com/stopslopai/status/2136758397701636555"],"postEdit":["VBASE · @deypriyam_","https://x.com/deypriyam_/status/2136668227883454820"],"cursorIG":["Swarm Rebuild · Devalley","https://devalley.app/column/swarm-cursors"],"affect":["AffectUI","https://github.com/flohoeller/affectui"],"labDesign":["Principios de movimiento · LottieFiles","https://github.com/LottieFiles/motion-design-skill"],"uxpa24":["Estudio de métodos UX · MeasuringU","https://measuringu.com/ux-methods-2024/"],"uxGuide":["Métodos de investigación · GOV.UK","https://www.gov.uk/service-manual/user-research"],"tiktokLiu":["Charles Liu · Bibliotecas de UI","https://www.tiktok.com/@charles.unemployed/video/7721068181162347828"],"inspora":["Inspora","https://www.inspora.design/"],"affectUI":["affectUI","https://www.affectui.com/"],"fondos":["Backgrounds Supply","https://backgrounds.supply/"],"footer":["Footer Design","https://www.footer.design/"],"iconly":["Iconly","https://iconly.design/"],"modulify":["Modulify","https://modulify.ai/"],"landdding":["Landdding","https://landdding.com/"],"motionIn":["Motion In","https://motionin.design/"],"postAlex":["Selección de @alexpursue","https://x.com/alexpursue/status/2137216973914402930"],"postTF":["@toolfinds_daily","https://x.com/toolfinds_daily/status/2136990190329581716"],"gitAlex":["Repositorios de @alexpursue","https://x.com/alexpursue/status/2136854591971188845"],"samana9":["Samana Studio · Portada","https://samanastudio.es/"],"samWorks":["Samana Studio · Proyectos","https://samanastudio.es/work/"],"postSamana":["Recorrido · @samanastudio","https://www.tiktok.com/@samanastudio/video/7682753167775239446"],"postContact":["SPCTR. · @jelllysenpaaai","https://www.tiktok.com/@jelllysenpaaai/video/7630116037953965319"],"postRail":["Logística · @settigation","https://www.tiktok.com/@settigation/video/7716633147110247701"],"awFood":["Awwwards · Gastronomía","https://www.awwwards.com/websites/food-drink/"],"awMotion":["Awwwards · Movimiento","https://www.awwwards.com/websites/animation/"],"awParallax":["Awwwards · Paralaje","https://www.awwwards.com/websites/parallax/"],"aw3d":["Awwwards · 3D","https://www.awwwards.com/websites/3d/"],"glassDoc":["MDN · Cristal y desenfoque","https://developer.mozilla.org/es/docs/Web/CSS/Reference/Properties/backdrop-filter"],"motionDoc":["Motion · Transiciones","https://motion.dev/docs/react-layout-animations"],"gsap":["GSAP · ScrollTrigger","https://gsap.com/docs/v3/Plugins/ScrollTrigger/"],"smoother":["GSAP · ScrollSmoother","https://gsap.com/docs/v3/Plugins/ScrollSmoother/"],"hero31":["Awwwards · Vídeo aéreo de OnsenSpa Niseko","https://www.awwwards.com/inspiration/aerial-film-hero-with-a-bilingual-title-onsenspa-niseko"],"producto31":["Awwwards · Corte tridimensional de Chawan","https://www.awwwards.com/inspiration/chawan-3d-cutaway-with-callouts-chawan"],"nav31":["Awwwards · Pestañas de Anish Soni","https://www.awwwards.com/inspiration/folder-tab-navigation-anish-soni-portfolio-index"],"galeria31":["Awwwards · Fotografías de Rahwan Rahvan","https://www.awwwards.com/inspiration/an-endless-field-of-photographs-rahwan-rahvan"],"scroll31":["Awwwards · Recorrido de Route 66","https://www.awwwards.com/inspiration/interactive-journey-route-66-100-years"],"tipografia31":["Awwwards · Páginas de Matteo Munno","https://www.awwwards.com/inspiration/numbered-pages-sections-set-like-a-newspaper-matteo-munno-portfolio"],"contacto31":["Shadcn Space · Contacto por oficina","https://shadcnspace.com/blocks/marketing/contact-section#:~:text=Video%20Banner%20With%20Office%20Tabs%20And%20Form"],"faq31":["Awwwards · Tablón de preguntas de Pluck","https://www.awwwards.com/inspiration/questions-board-pluck"],"prueba31":["Awwwards · Casos de Novation en cifras","https://www.awwwards.com/inspiration/case-studies-in-numbers-novation-2"],"precios31":["Awwwards · Precio por buzón de MailStrike","https://www.awwwards.com/inspiration/pricing-by-the-mailbox-mailstrike"],"datos31":["Awwwards · Anatomía de una cifra de Biodiversitäts-Monitor Österreich","https://www.awwwards.com/inspiration/anatomy-of-a-figure-biodiversitats-monitor-osterreich"],"footer31":["Awwwards · Firma editorial de Natixial","https://www.awwwards.com/inspiration/editorial-footer-with-oversized-brand-typography-natixial"],"espacio31":["Spline · Hasselblad 500 EL","https://spline.design/examples/hasselblad-500-el"],"entrada31":["Motion · Primera carga con Suspense","https://motion.dev/examples/react-animate-suspense-pop-layout"],"cursor31":["GSAP · Portafolio que sigue al puntero","https://demos.gsap.com/demo/cursor-tracking-image-preview"],"cambio31":["Motion · De miniatura a portada","https://motion.dev/examples/vue-animate-view-clip-path"],"veloz33":["Godly · hero","https://godly.design/hero/"],"brisa33":["Godly · websites","https://godly.design/websites/"],"onda33":["Godly · cta","https://godly.design/cta/"],"corte33":["Godly · templates","https://godly.design/templates/"],"esencia33":["Godly · cta","https://godly.design/cta/"],"eco33":["Godly · og-images","https://godly.design/og-images/"],"duna33":["Godly · screenshots","https://godly.design/screenshots/"],"pliego33":["Godly · resources","https://godly.design/resources/"],"sello33":["Godly · logos","https://godly.design/logos/"],"prisma33":["Godly · icons","https://godly.design/icons/"],"cierre33":["Godly · footer","https://godly.design/footer/"],"tinta33":["Godly · tools","https://godly.design/tools/"],"tirada33":["Godly · deals","https://godly.design/deals/"],"archivo33":["Godly · posts","https://godly.design/posts/"],"escala22":["Godly · LocalCan","https://godly.design/website/localcan/"],"ramas22":["Godly · Gumloop","https://godly.design/website/gumloop/"],"lamina22":["Recent · Button Film Peel","https://recent.design/i/y7fky88-save-button-film-peel"],"guion22":["Godly · Posts","https://godly.design/posts/"],"plano22":["Recent · Website Transition","https://recent.design/i/wjy5a5w-website-case-study-transition"],"bitacora22":["Design Spells · Flighty","https://designspells.com/spells/skeuomorphic-passport-with-flippable-pages-in-flighty"],"cotaFria22":["Tana Elephant · Prompt Motion Site","https://promptmotionsite.com/tana-elephant-sections"],"turnoArcilla22":["Aurora Onboard · Prompt Motion Site","https://promptmotionsite.com/aurora-onboard"],"fueraCampo22":["Mirage · Prompt Motion Site","https://promptmotionsite.com/scrollhaus-mirage"],"contactos22":["On-Scroll Column & Row Animations · Codrops","https://tympanus.net/Development/OnScrollColumnsRows/"],"contraforma22":["On-Scroll Shape Morph · Codrops","https://tympanus.net/Development/OnScrollShapeMorph/"],"spellPass22":["Design Spells · Ghost Pass en Aave","https://designspells.com/spells/ghost-pass-animation-on-aave"],"spellOrb22":["Design Spells · selector de orbes en ElevenLabs","https://designspells.com/spells/orb-picker-in-elevenlabs"],"referoModa22":["Refero · SSENSE, animación de imagen principal","https://refero.design/screens/e64a7413-87ec-4c29-bf0a-1bc767882e5e?app_id%5Bid%5D%5B%5D=212&source=search"],"referoBank22":["Refero · Revolut, estado de carga y conexión","https://refero.design/screens/19f7febe-8b8f-4dc8-9dcb-0886807c8ad2?source=screenshots-similar-app-24796b60-cea3-49f3-a22c-9eec731fcdf3"],"motionCopy22":["Motion · botón de copia animado","https://motion.dev/examples/react-copy-button"],"capitalClara22":["Ripplix · Finance Scroll Showcase","https://www.ripplix.com/library/scroll-square-finance"],"capitulosValor22":["Ripplix · Features Scroll J Vers","https://www.ripplix.com/library/features-scroll-j-vers-marketing"],"microchipTaller22":["Ripplix · Hover Drone CI","https://www.ripplix.com/library/hover-drone-ci-development-tools"],"menuAtlas22":["Ripplix · Categories Hover Trawelt","https://www.ripplix.com/library/categories-hover-trawelt-corporatemp4"],"pulsoEquipo22":["Shadcn Space · Dashboard Shell","https://shadcnspace.com/blocks/dashboard-ui/dashboard-shell"],"tablaPlanes22":["Shadcn Space · Data Tables / TanStack Table","https://shadcnspace.com/blog/build-data-tables-using-shadcn-ui-tanstack-table"],"envioFactura22":["Shadcn Space · Button Group","https://shadcnspace.com/components/button-group"],"griffinCuenta22":["Godly.design · Griffin","https://godly.design/website/griffin/"],"agentworkNotas22":["Godly.design · Agentwork","https://godly.design/website/agentwork/"],"codrops12":["Codrops · Selección de demostraciones","https://tympanus.net/codrops/hub/2025-demo-highlights/"],"layout12":["Motion · Transición de una tarjeta al detalle","https://motion.dev/examples/js-app-store-layout"],"letras12":["React Bits · Animación tipográfica","https://reactbits.dev/c/text-animations"],"ancla12":["GSAP · ScrollTrigger","https://gsap.com/docs/v3/Plugins/ScrollTrigger/"]};
const order=["filterChip","ab","bulkPick","wire","journey","interview","heat","prototype","sorting","usability","system","contrast","drag","steps","heuristic","click","funnel","encuentro13"];
const fichas=[["filterChip","Filtros combinables","ui","Combina etiquetas y muestra cuántas opciones quedan al aplicar cada filtro.","chips proyectos seleccionar resultados facetas"],["ab","Pruebas A/B","test","Compara dos versiones con asignación aleatoria y una métrica definida de antemano.","ab testing split test experimentos conversion variantes",1],["bulkPick","Selección por lotes","ui","Resume una selección parcial sin que la persona tenga que contar filas.","checkbox mixto indeterminado seleccionar todos lista multiple"],["wire","Del boceto a la interfaz","ux","Prueba la estructura de una pantalla antes de definir su aspecto final.","wireframe maqueta baja fidelidad prototipo",1],["journey","Mapa de experiencia","ux","Relaciona etapas, emociones y dificultades a lo largo de una experiencia.","viaje recorrido cliente user journey mapping customer map",1],["interview","Entrevistas de usuario","research","Descubre motivaciones y obstáculos a partir de experiencias recientes.","user interviews cualitativa preguntas problemas",1],["heat","Mapas de calor","test","Localiza concentraciones de clics o desplazamientos en una pantalla.","heat maps heatmap analitica scroll atencion",1],["prototype","Prototipado interactivo","ux","Simula un recorrido para aprender antes de construir el producto completo.","prototyping figma prototipo clicable",1],["sorting","Card sorting","research","Descubre cómo agrupa la gente el contenido y qué nombres usa para encontrarlo.","clasificacion tarjetas arquitectura informacion categorias menus",1],["usability","Prueba de usabilidad","test","Observa cómo resuelven una tarea personas representativas sin guiarlas.","usability testing user test moderado usuarios tareas",1],["system","Sistema de diseño","ux","Documenta decisiones y componentes reutilizables para mantener la coherencia.","design systems libreria patrones",1],["contrast","Contraste de color","access","Comprueba si una combinación de texto y fondo resulta legible.","contrast ratio wcag legibilidad"],["drag","Reordenar con arrastre","motion","Deja que cada persona cambie el orden de una serie de elementos.","drag and drop lista kanban"],["steps","Formulario por pasos","form","Divide una tarea larga en decisiones pequeñas.","stepper multi step onboarding wizard registro"],["heuristic","Evaluación heurística","test","Detecta situaciones en las que la interfaz expone a una persona a perder su trabajo y prioriza la corrección.","heuristic evaluation nielsen auditoria usabilidad",1],["click","Prueba del primer clic","test","Verifica dónde empieza la gente una tarea al ver una pantalla.","first click testing navegacion",1],["funnel","Análisis de embudo","test","Detecta en qué etapa se pierden más personas de un recorrido medible.","funnel conversion web analytics abandono eventos",1],["encuentro13","Una reunión en dos husos horarios","form","Evita que dos personas reserven en días distintos al comparar una misma cita en sus horas locales.","zona horaria agenda calendario conversion citas hora internacional accesible date time"],["inSteps","Menú en cascada","enterFx","Haz que una lista corta se despliegue en el orden de lectura.","stagger panel animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#9bf2bc","gestos0"],["inMask","Título enmascarado","enterFx","Descubre una frase desde el borde inferior sin mover el resto de la página.","mascara texto revelado titular reveal animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#f3a577","gestos0"],["inSheet","Panel desde abajo","enterFx","Conserva el contexto de una vista mientras entra una hoja de acciones.","bottom sheet modal movil ios detalles animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#315eff","gestos0"],["inClip","Apertura circular","enterFx","Abre una ventana circular desde el punto de interés de una imagen.","iris foto mascara circulo clip path animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#fb956a","gestos0"],["inFan","Fichas en abanico","enterFx","Despliega varias tarjetas apiladas desde un único punto de partida.","coleccion bookmarks animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#ab9aff","gestos0"],["outSwipe","Archivar con un gesto","leaveFx","Explica qué acción se esconde bajo una fila cuando se desplaza a un lado.","swipe bandeja correo eliminar animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#bdf09e","gestos0"],["outFold","Cierre en bisagra","leaveFx","Pliega una caja de información hacia su encabezado.","perspectiva girar acordeon plegable animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#ff8a5b","gestos0"],["outShrink","Minimizar al icono","leaveFx","Vincula el cierre de una ventana con el lugar donde se puede recuperar.","cerrar zoom dock animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#f0b07c","gestos1"],["outCut","Persiana en franjas","leaveFx","Retira una ilustración por franjas para anticipar el cambio de página.","imagen cierre portada animacion interfaz web movimiento entrada salida inicio fin aparece desaparecer enter exit","#f5ab87","gestos1"],["outBlur","Eco de letras","leaveFx","Desarma una palabra letra a letra para indicar el final de una secuencia.","texto disolver despedida salida animacion interfaz web movimiento entrada inicio fin aparece desaparecer enter exit","#e4bafa","gestos1"],["depthGlass","Capas de cristal","depthFx","Abre una interfaz en capas para enseñar qué aporta cada una.","componentes separacion isometrico animacion web movimiento profundidad perspectiva","#b3d2ff","gestos1"],["depthCube","Catálogo cúbico","depthFx","Distribuye una colección de diseño industrial sobre las seis caras de un cubo giratorio.","marcas rotacion iconos animacion interfaz web movimiento profundidad perspectiva","#fd8c52","gestos1"],["depthBook","Libro desplegable","depthFx","Enseña una página interior manteniendo la cubierta unida al lomo.","abierto encuadernacion portada animacion interfaz web movimiento profundidad perspectiva","#90dbbc","gestos1"],["micSwitch","Tema de lectura","microFx","Previsualiza el cambio de tema durante el desplazamiento del selector.","microinteraccion control interfaz web animacion movimiento","#ffce64","gestos1"],["micDock","Barra con aumento","microFx","Da énfasis temporal a los destinos de una barra de navegación.","microinteraccion control interfaz web animacion movimiento","#e8c5ff","gestos2"],["micPay","Confirmación deslizable","microFx","Usa un deslizador con umbral para confirmar el envío de un pedido de muestra.","microinteraccion control interfaz web animacion movimiento","#b9ef64","gestos2"],["micFab","Menú radial","microFx","Expande acciones secundarias desde un único botón.","microinteraccion control interfaz web animacion movimiento","#beafff","gestos2"],["galCover","Selección de mobiliario","galleryFx","Alinea tres fotografías en profundidad y acerca la que elija el visitante.","fotos portafolio carrusel slider proyectos exposicion animacion interfaz web movimiento","#ffa875","gestos2"],["galFilm","Cinta de carteles","galleryFx","Recorre una selección continua de obras con una unión imperceptible.","fotos portafolio carrusel slider proyectos exposicion animacion interfaz web movimiento","#ffa875","gestos2"],["shopAmbar","Perfume de cristal","shopFx","Ilumina el relieve de un frasco durante la presentación de una fragancia.","tienda producto ecommerce vidrio ambar luz reflejo animacion interfaz web movimiento","#ffd3a2","gestos2"],["shopWatch","Lupa de precisión","shopFx","Desplaza una lente sobre la esfera del reloj para enseñar el acabado del acero.","tienda producto ecommerce cristal aumento macro zoom comparador animacion interfaz web movimiento","#cae4fc","gestos2"],["shopBag","Selector de acabados","shopFx","Compara dos tonos de cuero sin cambiar el encuadre del bolso.","tienda producto ecommerce color acabado barrido comparacion elegir animacion interfaz web movimiento","#395744","gestos3"],["shopPack","Despiece de empaque","shopFx","Explica la estructura de un estuche por capas con tres llamadas sincronizadas.","tienda producto ecommerce envase unboxing caja animacion interfaz web movimiento","#ffb193","gestos3"],["shopTags","Favoritos de compra","shopFx","Vincula la acción de guardar unas gafas con su aparición en la lista de favoritos.","tienda producto ecommerce optica favorito coleccion corazon animacion interfaz web movimiento","#ff432b","gestos3"],["shopSize","Guía de medidas","shopFx","Sincroniza la talla seleccionada con una regla de longitud bajo la zapatilla.","tienda producto ecommerce deporte tallas eu calzado animacion interfaz web movimiento","#b0edff","gestos3"],["senda","Senda","site","Abre el itinerario sobre una portada de montaña que retrocede más despacio que el texto.","expediciones viajes turismo aventuras parallax naturaleza scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#e5ff70","historias"],["pulso","Pulso","site","Revela una campaña de moda como si una cortina se retirara y deja entrar la colección a la derecha.","urbana ecommerce lookbook tienda ropa editorial fashion scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#d8ff55","historias"],["formaCasa","Patio","site","Convierte el índice de proyectos en una ficha arquitectónica con un barrido horizontal.","estudio arquitectura construccion edificios inmobiliaria portfolio scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#cfbda5","historias"],["onda","Onda","site","Gira la portada de un producto para presentar sus materiales sin perder de vista el sintetizador.","audio tecnologia hardware ecommerce 3d scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#dcfd89","historias"],["petalo","Herbario","site","Acerca la portada y revela el primer artículo de una revista ilustrada.","botanica editorial blog flores tipografia mascara scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ff9852","historias"],["brava","Brava","site","Encadena un titular deportivo y el calendario de clases con una entrada escalonada.","escuela surf deporte horarios servicios scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ffec67","historias"],["arcilla","Barro","site","Desliza un catálogo de taller desde la pieza protagonista hasta su proceso de fabricación.","ceramica artesanal tienda artesania decoracion scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#e6c9a2","historias"],["savia","Savia","site","Pasa de la fotografía de un sérum a la ficha de producto con un acercamiento lento.","cuidado personal belleza cosmetica tienda scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#e5ecbc","historias"],["dunaWeb","Nómada","site","Abre un reportaje de viaje retirando una máscara lateral sobre el paisaje.","guia viajes editorial turismo scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ffd0a6","historias"],["estudio","Cauce","site","Pasa de un símbolo en movimiento al archivo de trabajo de un estudio de diseño.","portafolio creativo agencia portfolio grafico scrolltrigger scroll suave landing pagina completo animacion interfaz","#ff542a","historias"],["indice","Índice","site","Presenta una aplicación de métricas y abre el panel manteniendo el mismo color de acento.","software datos saas app dashboard scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#b2fbd9","historias"],["archivo","Archivo","site","Desplaza una mesa de fotografías para revelar una imagen seleccionada a pantalla completa.","fotografia autor galeria portfolio artistico scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ffe5cd","historias"],["menuSitio","Menú de portada","section","Expande la navegación editorial desde la cabecera sin perder el contexto del sitio.","hamburger fullscreen scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#fff5d6","historias"],["portadaSitio","Portada editorial","section","Convierte la foto de portada en un fondo que ocupa todo el ancho mientras el titular cambia de escala.","inicio hero fotografia imagen landing inicial scrolltrigger scroll suave web modulo componente animacion interfaz movimiento","#ffad67","historias"],["galeriaSitio","Tira de proyectos","section","Desplaza las obras de un portafolio como una tira continua al avanzar por la página.","galeria carrusel slider scroll horizontal scrolltrigger suave landing web modulo componente animacion interfaz movimiento","#ebe1d1","historias"],["antesSitio","Antes y después","section","Muestra la misma fotografía antes y después del tratamiento de color con una máscara desplazable.","comparador comparacion foto filtro scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#f5f2ed","historias"],["productoSitio","Ficha de producto","section","Gira el producto hacia el lado y da espacio a sus especificaciones técnicas.","tienda ecommerce detalles scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#d1f8bc","historias"],["valoresSitio","Cifras destacadas","section","Introduce el titular y después las cifras de un informe con entradas escalonadas.","resultados numeros estadisticas metrica kpi scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#a5f6db","historias"],["sobreSitio","Texto e imagen","section","Alterna el lado de la fotografía al avanzar entre los capítulos de una historia de marca.","sobre nosotros about equipo scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#efdfc6","historias"],["planesSitio","Tabla de precios","section","Anima el cambio de mensual a anual manteniendo alineadas las columnas del plan.","suscripciones planes pricing suscripcion scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#b1f593","historias"],["resenasSitio","Carrusel de reseñas","section","Desliza la fotografía junto con su cita para mantener la relación entre las dos.","opiniones testimonios opinion scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#ffbf69","historias"],["faqSitio","Preguntas frecuentes","section","Abre una respuesta a la vez y anima la posición de las preguntas inferiores.","acordeon faq desplegable dudas scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#f8ca7a","historias"],["ctaSitio","Cierre de campaña","section","Reduce el paisaje para destacar la acción principal sin ocultar su contexto.","conversion cta boton contacto scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#efffac","historias"],["footerSitio","Pie de página","section","Descubre el pie de página por debajo del último bloque del portafolio.","contacto footer menu final scrolltrigger scroll suave landing web modulo componente animacion interfaz movimiento","#e9abfc","historias"],["folioLab","Folio","site","Recorre siete tarjetas en perspectiva. La elegida sale de la fila y abre la ficha de la pieza.","indice 3d motion studio archivo biblioteca cards stack stopslopai fichas galeria scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#344fff","historias"],["corteLab","Corte","site","Sigue el cabezal de edición por tres clips. Al confirmar el montaje, el fotograma seleccionado llena la pantalla.","video vbase editor creativo timeline lanzamiento reels scrubber remotion scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#d5ff46","historias"],["nodoLab","Nodo","site","Tres cursores sitúan el título, la fotografía y una llamada a la acción. La cuadrícula del editor desaparece para revelar la web final.","edicion colaborativa diseno colaborativo interfaz portada swarm cursors cursor rebuild prototipo colaboracion instagram scrolltrigger scroll suave landing pagina completo animacion movimiento","#ff703e","historias"],["aeroLab","Aero","site","Despliega la zapatilla entre dos rótulos de distinto tamaño. Al girar el plano, entran sus especificaciones.","tienda deportiva motion sites ecommerce producto 3d focal calzado zoom scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#d7fc2b","historias"],["cintaLab","Óptica","site","Lleva las imágenes por un arco en diagonal. Las bandas de color se separan durante el giro y encajan cuando se detiene.","carrusel con refraccion horizonx galeria chromatic aberration curva perspective scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ff592d","historias"],["irisLab","Iris","site","Abre una foto a través de bandas que se desfasan. La cámara queda fija mientras el encuadre se alinea.","revelado por franjas obturador cortina recorte fotografico scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#fab54d","historias"],["biblio","Estantería 3D","labBlock","Saca un libro por el lomo y gíralo hasta leer su portada. El resto de la fila se abre para hacerle lugar.","beui bookshelf biblioteca libros catalogo fotolibros presenta los ejemplares sin salir del indice animacion scroll suave interfaz movimiento","#ea4d2a","muestras0"],["arcos","Anillos de actividad","labViz","Dibuja tres arcos desde el mismo origen y detén cada uno en su porcentaje exacto.","evilcharts radial chart circulo progreso grafico evil charts un informe compara metas distinto tipo animacion scroll suave interfaz web movimiento","#c4fc59","muestras0"],["embudoGraf","Embudo de conversión","labViz","Relaciona las pérdidas entre etapas con el ancho de cada franja y conserva visibles las cantidades.","funnel chart boardui una tienda muestra cuantos visitantes terminan su pedido animacion scroll suave interfaz web movimiento","#405dff","muestras0"],["ondaFoto","Cambio por ondas","labBlock","Abre una fotografía en ondas concéntricas con pequeños desfases de escala.","image ripple reveal libraries dev revista pasa costa a un paisaje nieve animacion scroll suave interfaz movimiento","#f3fa96","muestras0"],["galSqueeze","Acordeón fotográfico","labBlock","Abre una foto en la propia tira para explorar una colección sin perder de vista sus otras imágenes.","image accordion galeria tiktok motion motionsites revista permite el reportaje y elegir con teclado animacion scroll suave interfaz movimiento","#ffdf5a","muestras0"],["mapaMosaico","Muro de sitios","labBlock","Aleja la cámara y revela un catálogo de páginas completo.","motion sites showcase landing wall motionsites estudio muestra sus ultimos encargos en portada animacion scroll suave interfaz movimiento","#c4fc59","muestras0"],["consolaAgente","Ruta de agentes","labBlock","Muestra en qué orden se procesan las tareas de una solicitud.","agentic route workflow asistente razonamiento ia affectui herramienta diseno explica como prepara un prototipo animacion scroll suave interfaz movimiento","#c4fc59","muestras0"],["barrasPartes","Barras apiladas","labViz","Explica qué parte del tráfico procede de cada canal.","stacked chart evil charts origen visitas en un panel seguimiento por periodo animacion scroll suave interfaz web movimiento","#f38954","muestras1"],["mixtoPanel","Línea sobre barras","labViz","Distingue la proyección continua del volumen registrado.","composed chart evil charts pedidos y en un panel de seguimiento por periodo animacion scroll suave interfaz web movimiento","#242527","muestras1"],["matrizPanel","Barras de puntos","labViz","Representa intensidades con columnas discretas.","dot chart bencho actividad semanal en un panel seguimiento por periodo animacion scroll suave interfaz web movimiento","#c4fc59","muestras1"],["velasPanel","Velas de mercado","labViz","Diferencia el rango del periodo y el cambio entre apertura y cierre.","candlestick bencho serie ejemplo en un panel seguimiento por animacion scroll suave interfaz web movimiento","#248565","muestras1"],["rangoPanel","Ventana de análisis","labViz","Encuadra una parte de la serie sin ocultar su contexto.","range histogram slider arc visitas en un panel seguimiento por periodo animacion scroll suave interfaz web movimiento","#a9ecfd","muestras1"],["txtStates","Cambio de estado","labUI","Indica cuándo un cambio deja de estar pendiente.","text states swap transitions dev editor muestra el fin del guardado animacion scroll suave interfaz web movimiento","#87f5bf","muestras1"],["counterPop","Rodillo numérico","labUI","Haz legible un incremento corto sin mover la unidad.","odometer counter bencho panel suma nuevas altas animacion scroll suave interfaz web movimiento","#3568fe","muestras1"],["privateSum","Saldo protegido","labUI","Permite ocultar una cifra visible en una tarjeta.","balance privacy bencho billetera incluye un modo de privacidad animacion scroll suave interfaz web movimiento","#c4fc59","muestras2"],["morphIcon","Icono de reproducción","labUI","Alterna dos barras y un triángulo sin cambiar el centro de pulsación.","play pause morph kobra reproductor muestra la accion disponible animacion scroll suave interfaz web movimiento","#c4fc59","muestras2"],["magicLink","Enlace enviado","labUI","Comunica que se envió un acceso al correo registrado.","magic link email arc sin contrasena muestra el estado del animacion scroll suave interfaz web movimiento","#c4fc59","muestras2"],["sacudir","Error con sacudida","labUI","Llama la atención sobre un campo sin mover el formulario completo.","shake transitions dev muestra correo incompleto animacion scroll suave interfaz web movimiento","#df3d30","muestras2"],["firmar","Firma progresiva","labUI","Revela una firma ilustrativa siguiendo el recorrido del trazo.","signature svg escritura kobra pagina de autor cierra carta con rubrica decorativa animacion scroll suave interfaz web movimiento","#2a41bd","muestras2"],["ticket","Tique desplegable","labUI","Despliega el cuerpo de una entrada desde su línea de corte.","ticket perforated bencho reserva revela muestra al finalizar animacion scroll suave interfaz web movimiento","#fc5c28","muestras2"],["morphLab","Metamorfosis del símbolo","labMotion","Alterna una forma orgánica y un sello geométrico.","morph loading bencho estudio mantiene su marca visible durante transicion animacion scroll suave interfaz web","#3861ee","muestras2"],["burbujas","Cambio líquido de sabor","labMotion","Revela el segundo sabor con una máscara de gotas que se extiende sobre la fotografía.","sabores refresco lima naranja foto producto mask image transicion","#baff57","muestras3"],["votar","Votación en vivo","labUI","Muestra la distribución de respuestas en su propio botón.","poll bencho una comunidad vota proxima practica animacion scroll suave interfaz web movimiento","#a485ff","muestras3"],["retener","Mantener para borrar","labUI","Señala cuánto tiempo falta para completar una pulsación prolongada.","hold to delete bencho accion delicada se simula sin eliminar ningun dato animacion scroll suave interfaz web movimiento","#ff5e43","muestras3"],["esferaEstado","Cápsula de actividad","labUI","Expande un indicador corto para mostrar su actividad.","status pill beui una reunion indica quien esta hablando animacion scroll suave interfaz web movimiento","#c4fc59","muestras3"],["cajaArchivo","Carpeta con contenido","labUI","Despliega las vistas previas desde una carpeta.","folder files 3d beui un espacio de trabajo permite reconocer por sus imagenes animacion scroll suave interfaz web movimiento","#479dff","muestras3"],["pistaRecorte","Recorte de audio","labUI","Destaca el intervalo activo de una onda con dos asas.","waveform range editor bencho un ilustra la seleccion fragmento voz animacion scroll suave interfaz web movimiento","#c4fc59","muestras3"],["cambioPlan","Lista que se reordena","labUI","Anima el cambio de prioridad conservando las demás tareas a la vista.","drag reorder list transitions dev una cambia orden trabajo antes publicar animacion scroll suave interfaz web movimiento","#3568fe","muestras3"],["viniloWeb","Vinilo de colección","labBlock","Separa el disco de su carátula y cambia la portada al elegir otra edición.","vinyl player album musica catalogo bencho un sello presenta las distintas portadas lanzamiento sin iniciar audio animacion scroll suave interfaz movimiento","#fc5a39","muestras4"],["focosWeb","Puntos de producto","labBlock","Descubre una característica justo sobre el producto, sin abrir una ventana que tape la imagen.","product hotspots camara detalle interactivo motionsites se puede explorar por objetivo selector y flash animacion scroll suave interfaz movimiento","#f65a30","muestras4"],["capitulosWeb","Navegación por capítulos","labBlock","Salta a una escena con una línea de tiempo dividida en capítulos.","chapter scrubber video historias barra secciones editor bencho cabecera presenta tres secuencias del catalogo sin descargar animacion scroll suave interfaz movimiento","#ffdc34","muestras4"],["historiaWeb","Archivo cronológico","labBlock","Selecciona un año para abrir el proyecto, alineando una rueda de fechas con la imagen elegida.","wheel picker editorial moda historia indice rotativo horizonx retrospectiva se puede explorar desde cualquier temporada animacion scroll suave interfaz movimiento","#fc602d","muestras4"],["conexionWeb","Mapa de cobertura","labBlock","Lleva la atención desde un punto de partida hasta regiones conectadas con arcos de luz.","vpn servidores network svg routing kobra una plataforma explica en que lugares ofrece conexion animacion scroll suave interfaz movimiento","#caef82","muestras4"],["flujoWeb","Automatización visual","labBlock","Muestra cómo se bifurca una acción y qué recibe cada destino.","automation workflow board nodos proceso flujos boardui herramienta permite previsualizar ocurre despues de recibir un pedido animacion scroll suave interfaz movimiento","#bc9aff","muestras4"],["reservarWeb","Reserva de visita","labBlock","Visualiza horarios disponibles por día sin saltar a otra página.","calendario cita booking agenda reservar turno panel arc una galeria arquitectura anuncia visitas y deja consultar tres fechas animacion scroll suave interfaz movimiento","#303c31","muestras4"],["estadoWeb","Historial de servicio","labBlock","Cuenta una interrupción del servicio sobre una línea de estado que se puede consultar por tramos.","uptime bars pagina disponibilidad horas incidentes bencho un panel comunica cuanto duro incidencia y cuando termino animacion scroll suave interfaz movimiento","#57e69f","muestras5"],["muroVertical","Muro en profundidad","labBlock","Desplaza un archivo vertical sin cortes. Las columnas laterales se alejan de la cámara.","motion in landing murovertical animacion interfaz movimiento","#314dff","series0"],["huecoFotos","Ventana entre fotos","labBlock","Abre un hueco en un mosaico desplazando las fotos desde el centro hacia fuera.","motion in landing huecofotos animacion interfaz movimiento","#ff5630","series0"],["vidriera","Escaparate orbital","labBlock","Haz que los productos giren alrededor de un eje en dos órbitas inclinadas.","motion in landing vidriera animacion interfaz movimiento","#314dff","series0"],["maquina","Índice de estudio","labBlock","Desplaza un foco tipográfico por el índice y sincroniza una ficha de proyecto.","motion in landing maquina animacion interfaz movimiento","#314dff","series0"],["tendedero","Copias suspendidas","labBlock","Desliza una hilera de fotos suspendidas. Cada copia oscila desde su punto de sujeción.","motion in landing tendedero animacion interfaz movimiento","#ff5630","series0"],["indiceRemolino","Del vórtice al índice","labBlock","Ordena una espiral de fotografías en una línea de fichas con profundidad.","motion in landing indiceremolino animacion interfaz movimiento","#ff5630","series0"],["recortes","Mesa de recortes","labBlock","Recorta fotografías en formas geométricas y descubre el orden de una lámina de arte.","motion in landing animacion interfaz movimiento","#314dff","series0"],["laminas","Negativos en mesa de luz","labBlock","Alterna una hoja de contactos y una vista ampliada de los negativos en diagonal.","motion in landing laminas animacion interfaz movimiento","#ffb65c","series1"],["vuelo","Vuelo de fotografías","labBlock","Atraviesa planos fotográficos separados por profundidad hasta que aparece el título.","motion in landing animacion interfaz movimiento","#f3f0e8","series1"],["enSala","Sala giratoria","labBlock","Inclina las obras laterales como las paredes de una sala y enfrenta el siguiente cuadro.","motion in landing ensala animacion interfaz movimiento","#141414","series1"],["reticulas","Índice reconfigurable","labBlock","Reordena las mismas imágenes en un mosaico, una cinta y una portada asimétrica.","inspora landing reticulas animacion interfaz movimiento","#ff5630","series1"],["giroBanco","Baraja de pago","labBlock","Gira seis tarjetas de distintos acabados y presenta la elegida sin perder la posición del resto.","motion in landing girobanco animacion interfaz movimiento","#c0ff48","series1"],["hilosLuz","Hilos de luz","labMotion","Haz que una madeja de curvas luminosas se abra lentamente sobre la portada.","motion in web hilosluz animacion interfaz","#f39142","series1"],["vivo","Manifiesto ilustrado","labBlock","Intercala pequeñas escenas vivas entre las palabras de un titular sin cortar la lectura.","motion in landing vivo animacion interfaz movimiento","#ff5630","series1"],["pixelServicios","Servicios por píxeles","labBlock","Pasa de la promesa de una página a sus servicios con una retícula que se desarma.","motion in landing pixelservicios animacion interfaz movimiento","#c0ff48","series2"],["mapaPixel","Ruta sobre la ciudad","labBlock","Traza el recorrido de un paseo fotográfico sobre una vista aérea y señala cada parada.","motion in landing mapapixel animacion interfaz movimiento foto nocturna mirador","#ff5630","series2"],["pistaSalto","Titular en tránsito","labBlock","Desplaza un titular de campaña sobre una línea editorial que cambia de ritmo y posición.","motion in landing pistasalto animacion interfaz movimiento","#d5ff76","series2"],["bolsaAscii","Mercado en caracteres","labViz","Traza una serie de precios con columnas de caracteres y una línea de lectura que recorre el gráfico.","motion in web bolsaascii animacion interfaz movimiento","#adff67","series2"],["movilGiro","Óptica en primer plano","labBlock","Cambia de lente al inclinar una toma macro del módulo de cámara.","motion in landing movilgiro animacion interfaz movimiento","#ff5630","series2"],["cargaReflejo","Esqueleto con reflejo","labMotion","Sincroniza un barrido en todas las piezas que esperan contenido.","affectui web cargareflejo animacion interfaz","#3970ff","series2"],["rostroBot","Presencia de voz","labMotion","Muestra actividad de voz con un espectro sobrio, un nivel de señal y un informe breve.","libraries dev web rostrobot animacion interfaz","#a9ffda","series2"],["pieSello","Pie con sello giratorio","labBlock","Cierra una página con el nombre del estudio en gran formato y un sello que señala el contacto.","footer design landing piesello animacion interfaz movimiento","#ff5630","series3"],["pieMenu","Pie de enlaces ilustrados","labBlock","Despliega una miniatura distinta junto a cada enlace del pie de página.","footer design landing piemenu animacion interfaz movimiento","#c0ff48","series3"],["cumbre","Cumbre","site","Separa la línea de montañas del cielo y acerca el relieve antes de revelar el itinerario.","paisaje por planos portada animada campana motion in scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#d5fe53","historias"],["galeriaCompra","Edición","site","Traslada una obra desde el catálogo hasta la ficha de compra y deja el precio junto a la imagen.","portada animada campana motion in scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ffb874","historias"],["taza","Tueste","site","Despliega tres pantallas de una tienda y cambia a la vista de pedido con un desplazamiento lateral.","aplicacion en portada animada campana motion in scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ffcf86","historias"],["clubFlor","Flora","site","Abre una flor en el centro de la portada y convierte la invitación en una respuesta de suscripción.","con petalos animada campana motion in scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ffdeac","historias"],["boletinSur","Costa","site","Haz aparecer la invitación al boletín sobre una ola y muestra la confirmación en la misma posición.","formulario el paisaje portada animada campana motion in scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#daff56","historias"],["auricular","Frecuencia","site","Acerca el producto y revela las cifras de autonomía con barras que crecen a distinta velocidad.","especificaciones portada animada campana motion in scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#d6efc8","historias"],["altitudAutor","Altitud","site","Una crónica de montaña cambia de imagen mientras una ruta SVG dibuja el ascenso y la cota continúa animada.","portada editorial estudio interaccion scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#ff5b24","historias"],["especimenAutor","Tipo / 04","site","Un espécimen tipográfico enorme se transforma en una ficha de glifos con movimiento constante en ambas vistas.","fundicion tipografica portada editorial estudio interaccion scrolltrigger scroll suave landing pagina completo animacion interfaz","#e7ff42","historias"],["orbitaAutor","Órbita","site","Una cámara compacta pasa de la vista de producto al detalle del objetivo.","portada editorial estudio interaccion scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#b0c0b5","historias"],["tableroAutor","Tablero","site","Una composición deportiva de franjas y dorsal enorme da paso a resultados con telemetría animada.","temporada velocidad portada editorial estudio interaccion scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#d9ff32","historias"],["cocinaAutor","Cosecha","site","La cámara recorre el plato y da paso al menú de temporada con los precios alineados.","comida honesta cada dia portada editorial estudio interaccion scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#f2db63","historias"],["papelRoto","La imagen bajo el papel","labBlock","Rasga una hoja con borde irregular y deja aparecer la fotografía que guarda debajo.","interaccion movimiento animacion editorial papelroto interfaz","#ff684c","interacciones0"],["vueloPanel","Vuelo en curso","labBlock","Sigue una ruta aérea que avanza por un arco y actualiza la puerta al llegar.","interaccion movimiento animacion editorial vuelopanel interfaz","#f2d475","interacciones0"],["aletasTexto","Letras de llegada","labMotion","Monta un panel mecánico de letras que cambia cada carácter con un giro de aleta.","interaccion animacion editorial aletastexto interfaz web","#ffbe55","interacciones0"],["opinionMini","Opinión en una cápsula","labUI","Expande una cápsula de opinión, recoge una valoración y devuelve una respuesta clara.","movimiento animacion editorial opinionmini interfaz web","#c2f27a","interacciones0"],["aprobarIA","Revisión de cambio IA","labUI","Compara una propuesta generada con el original y permite aprobarla o descartarla.","movimiento animacion editorial aprobaria interfaz web","#a9f0d1","interacciones0"],["broteRive","Herbario de cerca","labMotion","Alterna la ficha botánica y la observación del brote ampliado con un mismo control.","interaccion animacion editorial broterive interfaz web","#b2ef81","interacciones0"],["marcaTrazo","Bicicleta de estudio","labBlock","Construye un dibujo editorial de bicicleta con sus cotas y ponlo a rodar.","interaccion movimiento animacion marcatrazo interfaz","#ef6848","interacciones0"],["cromoPortada","Tres recortes, una portada","labBlock","Sincroniza tres recortes rotativos con titulares dentro de una composición de portada de moda.","interaccion movimiento animacion editorial cromoportada interfaz","#f7c7a5","interacciones1"],["ingredientes","Hamburguesa por capas","labBlock","Abre la hamburguesa en cinco planos y vuelve a montarla de abajo arriba.","3d burger despiece ingredientes scroll explosion menu restaurante producto exploded view animacion interfaz movimiento","#ffdc72","focos90"],["forno9","Pizza en espiral","labBlock","Una vuelta de la masa separa las coberturas y las deja caer en orden.","cocina italiana salsa pepperoni queso horno restaurante explosion ingredientes alimentos 3d animacion interfaz movimiento","#1b4a31","focos90"],["carga9","Seguimiento de carga","labBlock","El vagón se coloca en la ficha mientras se dibuja la ruta y se actualizan las métricas.","logistica dashboard saas vidrio panel ferrocarril tren naranja tracking container 3d mapa envios animacion interfaz movimiento","#f75b28","focos90"],["cristalRutas","Rutas de altura","labBlock","Lee el perfil de altura y el avance de una excursión desde un panel de vidrio sobre una fotografía de montaña.","glassmorphism cristal translucido interfaz dashboard cristalrutas animacion movimiento","#bdf6d8","cristal90"],["cristalEstadia","Estancia junto al lago","labBlock","Muestra un alojamiento, disponibilidad y datos de estancia sobre una imagen envolvente de un refugio junto al agua.","glassmorphism cristal vidrio translucido interfaz dashboard cristalestadia animacion movimiento","#ffe0ad","cristal90"],["cristalOnda","Onda personal","labBlock","Presenta una escucha activa con portada, ecualizador y controles amplios integrados en vidrio translúcido.","glassmorphism cristal interfaz dashboard cristalonda animacion movimiento","#ffc5dc","cristal90"],["cristalTiempo","Clima entre capas","labBlock","Reúne temperatura, pronóstico próximo y señales de viento en una lectura atmosférica sobre un fondo de cielo.","glassmorphism cristal vidrio translucido interfaz dashboard cristaltiempo animacion movimiento","#dbedff","cristal90"],["cristalPulso","Pulso de producto","labBlock","Resume crecimiento, activación y retención con una gráfica de analítica limpia en capas de vidrio.","glassmorphism cristal translucido interfaz dashboard cristalpulso animacion movimiento","#edff9a","cristal90"],["cristalHogar","Casa en modo pausa","labBlock","Controla escenas y estado de hogar inteligente con tarjetas amplias y una lectura ambiental serena.","glassmorphism cristal vidrio translucido interfaz dashboard cristalhogar animacion movimiento","#f7d88d","cristal90"],["cristalMarea","Mapa de mareas","labBlock","Combina carta costera, posición, marea y tiempo de llegada en una interfaz de navegación compacta.","glassmorphism cristal vidrio translucido dashboard cristalmarea animacion movimiento","#9ce9ff","cristal90"],["cristalDial","Dial de vidrio","labUI","Ajusta un nivel de luz con un dial de vidrio, marcas graduadas y lectura central.","glassmorphism cristal translucido interfaz dashboard cristaldial animacion web movimiento","#c4f1ff","cristal91"],["cristalTono","Barra de tono líquido","labUI","Ajusta saturación y tono con una barra de color translúcida, un marcador y una vista previa del color.","glassmorphism cristal vidrio translucido interfaz dashboard cristaltono animacion web movimiento","#ffcfbb","cristal91"],["islaViaje9","Taxi a la vista","labUI","Expande la isla dinámica al acercarse el taxi y confirma el punto de recogida.","ux movimiento islaviaje9 animacion interfaz web","#b9f36b","patrones90"],["filtroVivo9","Filtros que se entienden","labUI","Aplica un filtro y muestra el resultado con una transición de contenido.","ux movimiento filtrovivo9 animacion interfaz web","#d4ff63","patrones90"],["busqueda9","Búsqueda que completa","labUI","Sugiere una consulta, revela resultados y lleva la selección al campo.","ux movimiento busqueda9 animacion interfaz web","#99caff","patrones90"],["syncOffline9","Vuelve la conexión","labUI","Muestra una acción en cola sin red y sincroniza el estado cuando vuelve la conexión.","ux movimiento syncoffline9 animacion interfaz web","#ffa67e","patrones90"],["checkoutDireccion9","Dirección validada","labUI","Valida una dirección de envío y actualiza la estimación de entrega.","ux movimiento checkoutdireccion9 animacion interfaz web","#b6e8ff","patrones90"],["autocomplete9","Dirección que se autocompleta","labUI","Completa un campo de formulario y valida el dato en línea.","ux movimiento autocomplete9 animacion interfaz web","#f5d773","patrones90"],["cartUndo9","Deshacer sin sustos","labUI","Añade un artículo al carrito y ofrece deshacer con una cuenta visible.","ux movimiento cartundo9 animacion interfaz web","#ffd28f","patrones90"],["iaResumen9","Resumen listo para revisar","labMotion","Genera un resumen en etapas y mantiene visible que requiere revisión humana.","interaccion ux iaresumen9 animacion interfaz web","#c8b6ff","patrones91"],["iaFuente9","Respuestas con fuente","labMotion","Asocia una respuesta generada a su fuente verificable.","interaccion ux iafuente9 animacion interfaz web","#92d3ff","patrones91"],["deshacerEnvio9","Deshacer envío","labUI","Permite recuperar un mensaje enviado durante una ventana breve.","ux movimiento deshacerenvio9 animacion interfaz web","#a6e8d4","patrones91"],["pullRefresh9","Actualizar al tirar","labUI","Muestra una actualización manual con progreso y nuevos datos.","ux movimiento pullrefresh9 animacion interfaz web","#8fe0d4","patrones91"],["menuUmbral9","Umbral de navegación","labBlock","Explora una navegación editorial y cambia la imagen de fondo según la sección activa.","portada composicion motion menuumbral9 animacion interfaz movimiento","#d2ff8d","portadas90"],["cierreContacto9","Contacto, de arriba abajo","labBlock","Revela el contacto al abrir un cierre que recorre la composición.","portada editorial motion cierrecontacto9 animacion interfaz movimiento","#f3b69e","portadas90"],["tooltipOrbita9","Detalle en órbita","labBlock","Ancla una nota circular a un detalle de imagen y guía el puntero hacia ella.","portada composicion editorial motion tooltiporbita9 animacion interfaz movimiento","#b6e6ff","portadas90"],["capitulosAcordeon9","Capítulos por abrir","labBlock","Expande un índice vertical por capítulo y conserva una guía de progreso lateral.","portada composicion editorial motion capitulosacordeon9 animacion interfaz movimiento","#d1f398","portadas90"],["lenteDescubre9","Descubre bajo la lente","labBlock","Arrastra una lente dividida que contrasta dos capas de una imagen editorial.","portada composicion motion lentedescubre9 animacion interfaz movimiento","#d6cbff","portadas90"],["prado9","Jardín flotante","site","Conserva el control inferior en el mismo punto mientras atraviesas dos profundidades.","paralaje con petalos samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#ffdae7","relatos9"],["ritual9","Trazo en la marea","site","Dibuja un círculo sobre el agua y úsalo como acceso a otro entorno.","mascara de samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#daffca","relatos9"],["carmesi9","Acto rojo","site","Usa el telón como corte de una frase a la siguiente, sin desplazar el texto.","y tipografia samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#ffb5a1","relatos9"],["hola9","Saludos en cadena","site","Alterna saludos en cuatro idiomas antes de presentar el nombre del estudio.","introduccion multilingue samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#d9ffdb","relatos9"],["origami9","Arista de papel","site","Presenta una pieza de cerámica como un catálogo de pliegues.","volumen plegado samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#d69250","relatos9"],["nigiri9","Cinco bocados","site","Desliza la carta para ver cómo se compone un menú por estaciones.","de autor samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#f48d53","relatos9"],["pigmento9","Tono sobre tono","site","Aísla el producto en un círculo y deja que el color invada la vista de detalle.","cosmetica interactiva samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#b4352d","relatos9"],["levante9","Levante","site","Desciende desde una postal de la villa a una planta con puntos de interés.","villas sobre el mar samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#f8d397","relatos9"],["eje9","Eje vertical","site","Dos volúmenes suben a ritmos diferentes para construir una fachada.","arquitectura y estructura samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#9fcfff","relatos9"],["cueva9","Interior azul","site","Una cámara atraviesa un túnel y encuentra una salida de luz sobre el mar.","hielo samana studio inmersivo cine storytelling scroll 3d scrolltrigger suave landing pagina completo animacion interfaz movimiento","#a1f9ff","relatos9"],["rally9","Ráfaga","site","Un coche de rally atraviesa una portada de polvo; la segunda pantalla despliega velocidad, etapa y ruta.","competicion automovilismo cronometro scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#d9ff35","rutas9"],["abismo9","Abisal","site","Una medusa luminosa flota sobre el archivo oceánico; una lectura de sonar localiza el registro.","oceano biologia exploracion abismo scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#8debe4","rutas9"],["retina9","Retina","site","Una lente circular crece sobre unas gafas de sol y revela una ficha de diseño óptico.","optica montura moda producto scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#efb38e","rutas9"],["meridiano9","Meridiano","site","Un refugio en bosque aparece entre capas de pinos y convierte la segunda vista en reserva de noche.","alojamiento cabana escapada scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#dbefb3","rutas9"],["tension9","Tensión","site","Auriculares orbitan una forma sonora; la ficha revela espectro y detalles de construcción.","sonido audio hi res diseno producto scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#d4ff63","rutas9"],["zumo9","Ácido","site","Una tipografía elástica rodea limones y abre una receta cítrica con pasos de preparación.","limon bebida ingredientes citricos cocina scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#f2e85a","rutas9"],["plinto9","Plinto","site","Tres recortes de exposición se ordenan en escalera y conducen a la ficha curatorial.","museo arte archivo catalogo artistas scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#f1d9af","rutas9"],["atol9","Atolón","site","Un cuaderno de navegación abre su ojo de buey y descubre una vista oceánica con datos de marea.","oceano mareas bitacora viaje scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#e3d29c","rutas9"],["lila9","Lila Pop","site","Una lata de soda Lila Pop gira sobre su plataforma y da paso a una página de sabor y composición.","bebida uva sauco marca tipografia producto scrolltrigger scroll suave landing completo animacion interfaz movimiento","#dfbaff","rutas9"],["mirador9","Mirador","site","Tres ventanas de tren muestran paisajes cambiantes y abren el itinerario del viaje.","en viajes ruta ferroviaria scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#f1cb8d","rutas9"],["vuelta9","Última vuelta","site","El cronómetro de última vuelta cambia a clasificación y anima las posiciones en pantalla.","motorsport carreras pilotos carrera scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#e5ff37","rutas9"],["marco9","Fuera de campo","site","Tres impresiones se abren en abanico y el reverso presenta el equipo y los créditos del estudio.","archivo portafolio diseno fotografia scrolltrigger scroll suave landing pagina completo animacion interfaz movimiento","#efb2a3","rutas9"],["nucleus","Esfera de partículas","grains","Dar volumen a una esfera con puntos de luz que se mueven como una membrana.","nucleo 3d nube fibonacci globo particula orb ruido giro sphere web efecto animacion canvas bolitas particles pelotitas dot","#ffffff","grains"],["surf","Marea de puntos","grains","Crear una superficie ondulante cuya profundidad se distingue por el tamaño y la separación de los puntos.","olas mar agua filas horizonte terreno relieve malla wave dots perspectiva web efecto animacion canvas bolitas particles pelotitas dot esfera","#87baff","grains"],["network","Red de nodos","grains","Destacar las relaciones entre puntos cercanos mediante enlaces que se iluminan al acercar el cursor.","constelaciones conexiones lineas aristas neuronas malla plexus network particles web efecto animacion canvas bolitas pelotitas dot esfera","#74efbf","grains"],["silk","Seda líquida","surfaces","Sugiere la textura del satén con pliegues de luz que siguen al puntero.","fondo metal plata ondas cintas tela reflejos liquid silk web efecto animacion canvas","#e5e9f0","surfaces"],["relief","Relieve vivo","surfaces","Muestra cómo cambia el relieve de un terreno al levantar una cumbre bajo el puntero.","fondo mapa topografico curvas nivel montana topografia ondas web efecto animacion canvas","#d6ff77","surfaces"],["moire","Efecto moiré","surfaces","Genera ondas de interferencia al cruzar dos tramas de líneas regulares.","fondo muare ilusion optica circulos op art web animacion canvas","#ffd4bd","surfaces"],["northern","Prisma de luz","surfaces","Separa un haz de luz en franjas de color al cruzar una lámina de vidrio acanalado.","fondo refraccion espectro arcoiris dispersion cristal web efecto animacion canvas","#a2d5ff","surfaces"],["helix","Doble hélice","space3","Dar profundidad a una doble hélice mediante el tamaño y el brillo de sus enlaces.","adn genetica cadenas biotecnologia espiral particulas moleculas dna helix web efecto animacion canvas","#54efce","space3"],["fold","Cinta de Möbius","space3","Seguir con la vista una única superficie que parece cambiar de cara al girar.","moebius banda torsion lazo infinito pliegue geometria ribbon web efecto animacion canvas","#ff532d","space3"],["letterscape","Forma líquida","letters","Hacer que una palabra se ondule como una superficie flexible sin perder su silueta.","cinetica letras organicas ondulacion fluida texto deformacion ola portada web efecto animacion canvas","#f4f4f5","letters"],["particleText","Letras de luz","letters","Construir letras con motas de luz que se apartan del puntero y vuelven a encajar.","particulas puntos polvo dispersion texto luminoso constelacion web efecto animacion canvas","#f5f7ff","letters"],["typeRing","Anillo de letras","letters","Envolver una frase alrededor de un cilindro invisible y poder inclinarlo con el puntero.","circular texto 3d orbita rotacion aro banda perspectiva web efecto animacion canvas","#e5e7eb","letters"],["typeBeat","Ritmo variable","letters","Variar el ancho de las letras al compás de una onda sin mover los márgenes de la palabra.","escala pulsacion estirar anchura condensada web efecto animacion canvas","#e5e5e3","letters"],["typeLoupe","Lente de tinta","letters","Descubrir una segunda versión de la palabra dentro de una lupa móvil.","zoom mascara negativo inversion serif cursor web efecto animacion canvas","#e7e8eb","letters"],["typeFold","Papel plegado","letters","Desplazar una frase continua sobre una tira de papel doblada en tres planos.","texto cinta pliegues acordeon marquesina infinita banda titular web efecto animacion canvas","#f0efea","letters"],["typeSlice","Corte óptico","letters","Cruzar un titular con una banda de refracción que desplaza y refleja pequeños cortes de las letras.","fragmentos barrido franjas reflejo brillo escaner texto distorsion web efecto animacion canvas","#e7e8ec","letters"],["cobalt","Estela ASCII","mouse","Convertir el recorrido del puntero en una nube de caracteres que se dispersa al perder intensidad.","cursor raton letras simbolos puntos rastro azul cobalto web efecto animacion canvas","#1045d8","mouse"],["ribbon","Cinta de luz","mouse","Dibujar una cinta luminosa que se retuerce y sigue cada cambio de dirección.","estela neon aurora cursor raton filamentos multicolor ondas web efecto animacion canvas","#8d67ff","mouse"],["lensTrail","Lupa de producto","mouse","Amplía la trama de una prenda sin perder la posición del detalle bajo el puntero.","cursor raton lente mascara revelar paisaje dia noche montana eclipse magnifier imagen macro zoom","#ff633d","mouse"],["cardWake","Abanico de sellos","mouse","Desplegar una baraja de impresos que gira con el movimiento del cursor.","raton naipes estela tarjetas estampas cartel geometria web efecto animacion canvas","#f5532c","mouse"],["helios","Helios · Eclipse solar","hero","Enmarcar la cabecera de una revista con la luz que escapa por el borde de un eclipse.","editorial espacio negro sol estrella corona fuego astronomia web efecto animacion canvas landing page pagina sitio hero portada","#ff571b","hero"],["fugaClub","Fuga · Club de carrera","hero","Anuncia una carrera urbana con una estela fotográfica que responde al puntero.","atletismo deporte velocidad deportista barrido entrenamiento cinetico web efecto animacion canvas landing page pagina sitio hero portada","#d4ff37","hero"],["pomeloSoda","Pomelo · Soda artesanal","hero","Realza las gotas de una lata fría con refracciones en movimiento.","bebida naranja destellos burbuja macro web efecto animacion canvas landing page pagina sitio hero portada","#fff5cc","hero"],["derivaMar","A la deriva · Vida marina","hero","Acompañar el título de un documental con la pulsación y el movimiento de una medusa.","oceano azul acuario mar bioluminiscencia submarino naturaleza tentaculos web efecto animacion canvas landing page pagina sitio hero portada","#53e4ff","hero"],["patioObra","Patio · Espacio y luz","hero","Superpón las cotas de una vivienda a una foto panorámica de la obra terminada.","arquitectura estudio inmueble fachada perspectiva plano web efecto animacion canvas landing page pagina sitio hero portada","#fff6e5","hero"],["ladoBDiscos","Lado B · Aguja y surco","hero","Gira la etiqueta del disco mientras la aguja y la base del tocadiscos permanecen fijas.","sello discografico audio musica giro vinilo portada web efecto animacion canvas landing page pagina sitio hero","#ffb37e","hero"],["tintaTipo","Tinta · Lupa tipográfica","hero","Comparar dos dibujos de la misma letra desplazando una lente por la portada de una fundición.","serif tipos tipografia diseno mascara contraste caligrafia web efecto animacion canvas landing page pagina sitio hero","#2441ef","hero"],["nidoSelva","Nido · Observatorio tropical","hero","Usa una retícula de enfoque que sigue el ojo del ave y permite explorar su plumaje.","aves bosque selva tucan naturaleza camara safari observacion visor foco web efecto animacion canvas landing page pagina sitio hero portada","#ffc751","hero"],["wipeFan","Abanico de láminas","wipe","Pasar de un cartel a otro con una serie de láminas que giran sobre el mismo eje.","barrido radial tarjetas paneles cortina angular capas fan wipe web efecto animacion canvas","#ff522e","wipe"],["wipePixel","Mosaico de campaña","wipe","Convierte una foto de moda en una retícula tipográfica siguiendo una ola de teselas.","transicion bloques cuadricula identidad poster rojo web efecto animacion canvas","#ff4228","wipe"],["wipeInk","Mancha de tinta","wipe","Descubrir una imagen bajo una mancha con un borde irregular y pequeñas gotas de tinta.","acuarela salpicadura mascara pintura flor gota organica ink blot web efecto animacion canvas","#e98faa","wipe"],["horizonZoom","Ventana al paisaje","scrolly","Lleva la mirada desde un detalle de la cima hasta el ancho completo de una crónica.","zoom inmersivo clip mask mountains expansion horizontal","#a2c8e7","scrolly"],["pinArticle","Capítulos anclados","scrolly","Mantén visible el índice y revela una imagen por capítulo sin que cambie la columna de lectura.","sticky editorial progreso del articulo narrativo fijar","#ff754b","scrolly"],["train","Tira de contacto continua","scrolly","Avanza por un reportaje sin cortar el fotograma que llega al centro.","carrusel horizontal portafolio cinta fotografica infinito carrete deslizamiento","#95d8bc","scrolly"],["spiralIndex","Índice en arco","scrolly","Haz girar una lista de proyectos en torno a un centro que queda fuera de pantalla.","menu radial rueda web efecto animacion canvas","#ccbbff","scrolly"],["mapWorld","Rutas del mundo","mapFx","Gira un globo de puntos y conecta regiones con arcos elevados.","mapa ubicacion ruta geografia terraqueo esfera viajes vuelos 3d web efecto animacion canvas","#92d4fc","mapFx"],["mapRail","Líneas de metro","mapFx","Distingue los transbordos y la dirección del viaje en una red de transporte.","mapa ubicacion ruta geografia publico estacion web efecto animacion canvas","#92d4fc","mapFx"],["mapTrail","Perfil y posición de ruta","mapFx","Desplaza un cursor sobre el perfil de una ruta urbana y lee la altitud del tramo.","deportivo desnivel running carrera ubicacion grafica distancia","#92d4fc","mapFx"],["astroRings","Gigante anillado","astroFx","Muestra la profundidad de un planeta con anillos que pasan delante y detrás de la esfera.","universo astronomia planetas cosmos estrellas web efecto animacion canvas","#edc39a","astroFx"],["astroHole","Agujero negro","astroFx","Sugiere la curvatura de la luz con un arco que rodea una región oscura.","universo astronomia planetas cosmos estrellas web efecto animacion canvas","#edc39a","astroFx"],["astroOrbit","Reloj orbital","astroFx","Compara varios ciclos en un mismo plano inclinado.","universo astronomia planetas cosmos estrellas web efecto animacion canvas","#edc39a","astroFx"],["dataFlow","Flujos de Sankey","dataFx","Relaciona el grosor de cada banda con la cantidad que circula entre dos etapas.","panel graficos estadisticas grafico visualizacion web efecto animacion canvas","#a5eed3","dataFx"],["dataArea","Curva con lupa","dataFx","Muestra el valor de una serie temporal al recorrer el gráfico.","panel graficos estadisticas visualizacion web efecto animacion canvas","#a5eed3","dataFx"],["dataHeat","Calendario de actividad","dataFx","Relaciona la frecuencia de una acción con el color de cada día.","panel graficos estadisticas grafico visualizacion web efecto animacion canvas","#a5eed3","dataFx"],["aiVoice","Orbe de voz","aiFx","Indica cuándo un asistente está escuchando o preparando una respuesta.","inteligencia artificial ai modelo simulacion interfaz conversacional microfono web efecto animacion canvas","#9eabff","aiFx"],["puntosPuente","Semitono al tacto","labCanvas","Revela la imagen original a través de una trama de imprenta que se retira bajo el dedo.","kobra halftone puntos impresion portada fotografia web efecto animacion canvas","#f8f894","labCanvas"],["retrato","Retrato de partículas","labCanvas","Reúne partículas de distintos tamaños hasta que el ojo reconozca un retrato. Al tocarlo, los puntos se dispersan.","motion sites pixel portrait moda cara persona 3d imagen dispersion web efecto animacion canvas","#fbf6eb","labCanvas"],["liquida","Distorsión líquida","labCanvas","Refracta una zona de la fotografía al pasar el dedo. El borde se curva y el centro sigue al puntero.","motion sites image liquid distortion wave imagen deformacion ondulacion refraccion desplazamiento shader web efecto animacion canvas","#faff7e","labCanvas"],["galPeonza","Espiral de fotografías","labCanvas","Enlaza miniaturas en una espiral que avanza hacia el espectador alrededor de un título fijo.","spiral gallery fotos circulares profundidad archivo imagen 3d motion sites web efecto animacion canvas","#e5ff6b","labCanvas"],["nieve3D","Foto con profundidad 3D","labCanvas","Separa la nieve, el horizonte y el saltador en capas que responden a la posición del puntero.","motion sites parallax depth map movimiento de camara escena deportes web efecto animacion canvas","#ffda6e","labCanvas"],["dadosTres","Muestrario de materiales","labCanvas","Separa las tres superficies de un muestrario con una franja de luz que recorre cada acabado.","piedra acabados cobre granito caliza seleccion interactiva producto arquitectura","#3160ff","autorLab"],["tornoBarro","Torno de cerámica","labCanvas","Moldea una pieza mientras gira en el torno. El perfil responde a la altura y presión de tu gesto.","spline pottery jarron arcilla modelado 3d taller web efecto animacion canvas","#df7549","autorLab"],["corteEolico","Turbina en detalle","labCanvas","Relaciona los datos de un aerogenerador con puntos situados sobre la fotografía.","spline wind turbine energia despiece mecanico aspas hotspots detalles","#00dcff","autorLab"],["umbralAutor","Mantener para entrar","labCanvas","Mantén pulsado para abrir un paisaje detrás de una superficie de luz. Al soltar, el mundo vuelve a cerrarse.","inmersivo hold revelado kpr pulsacion portal mapa cielo web efecto animacion canvas","#c2fe5c","photoLab"],["espejoAutor","Archivo en espejo","labCanvas","Refleja la arquitectura de una sala sobre un eje que se desplaza con el dedo o el puntero.","doble reflejo transferencias memoria personajes dual mirror web efecto animacion canvas","#ffb280","photoLab"],["zorroGuia","Firma sensible al movimiento","labCanvas","Adapta la apertura del monograma al movimiento del puntero y fija su posición al pulsar.","identidad marca emblema cursor bicicleta logo rotacion deportivo","#f47738","autorLab"],["reguladorGoma","Volumen con retorno elástico","labCanvas","Diseña un control de volumen profesional con respuesta elástica al arrastre y retorno amortiguado.","slider canvas audio spring elastic overshoot web efecto animacion","#92e7ce","autorLab"],["alasEnjambre","Herbario cinético","labCanvas","Reorganiza formas botánicas entre una roseta radial y una lámina abierta, con respuesta leve al cursor.","botanica abstracta campo de organicas composicion editorial web efecto animacion canvas","#bd72ff","autorLab"],["ridgePrint","Relieve fotográfico","labCanvas","La luz del mármol se convierte en curvas de nivel que recorren el retrato.","print engraving photo relief contour lines marble bust animated topography web efecto animacion canvas","#f1c47b","photoLab"],["cintaVHS","Rastro de cinta VHS","labCanvas","El desfile queda atrapado en cortes horizontales analógicos con tracking y fecha superpuesta.","analog horizontal moda date glitch scanline retro film web efecto animacion canvas","#f5e5c6","photoLab"],["hiloCruz","Bordado de píxeles","labCanvas","Una amapola bordada se forma con cruces de hilo y una aguja que remata cada fila.","pixel embroidery cross stitch x textile flower needle thread sewing rows web efecto animacion canvas","#e84d36","photoLab"],["pixelOrden","Píxeles ordenados por luz","labCanvas","Los píxeles de una corredora roja se ordenan por brillo en segmentos verticales que activa una ventana móvil.","pixel sort brightness column scan window runner red generative image sorting web efecto animacion canvas","#ef3d39","photoLab"],["prismaTexto","Texto bajo un prisma","labCanvas","Un prisma hexagonal refracta una palabra monumental y separa sus canales de color.","cristal refraccion dispersion rgb tipografia poster web efecto animacion canvas","#8df0e8","autorLab"],["voronoiVivo","Vidrio celular","labCanvas","Refracta una fotografía dentro de celdas que cambian de tamaño cerca del cursor.","voronoi mosaico movimiento organico iluminacion nitida generativo shaders refraccion","#c6ff58","autorLab"],["luzVentana","Sombras de la tarde","labCanvas","Simula el cambio de luz de una ventana sobre una portada de interiores.","animadas hojas rayos arquitectura iluminacion sombra fotografia solar","#f2aa67","autorLab"],["telaViento","Tela al viento","labCanvas","Un paño cosido ondula en perspectiva mientras una retícula acompaña cada pliegue.","editorial cosida movimiento 3d malla tejido poster web efecto animacion canvas","#eddfc9","autorLab"],["helicoide9","Hélice · catálogo de escultura","space3","Presenta una escultura con una cinta orbital que alterna entre el primer plano y el fondo.","galeria piedra pedestal museo vitrina interactiva plegado espiral web efecto animacion canvas","#ec5527","proyeccion"],["pleatOrbit9","Pliegues de una colección","space3","Abre una pieza de moda como un folleto plegado con luz y sombra en cada pliegue.","terciopelo paneles tridimensionales desfile acordeon cortina web efecto animacion canvas","#9b2233","proyeccion"],["depthBloom9","Óptica · anillos de refracción","space3","Enmarca una joya con aros ópticos que desvían el fondo a diferentes profundidades.","joyeria lente circular oro movimiento producto web efecto animacion canvas","#f5ddac","proyeccion"],["relojMecanico9","Calibre bajo la lupa","space3","Señala las oscilaciones de un mecanismo mediante una escala radial sobre una fotografía macro.","reloj mecanico engranajes oro volante escape rubi precision relojeria cronometro","#efc36f","proyeccion"],["pistonArmonico9","Biela · del plano al metal","space3","Convierte la fotografía de un mecanismo en una sección técnica con una cortina de escaneo.","industrial piston mecanica escaner matriz web efecto animacion canvas","#f7a840","proyeccion"],["tunelViento9","Túnel de viento · perfil N°8","space3","Traza corrientes suaves sobre la carrocería de un deportivo y desvía el flujo con el puntero.","automovil electrico lineas aerodinamica ingenieria coche web efecto animacion canvas","#aae5ff","proyeccion"],["ajedrezTallado9","Relieve · fachada cinética","space3","Gira una celosía de lamas para revelar una obra de arquitectura al anochecer.","aluminio museo edificio luz parasol rotacion web efecto animacion canvas","#f9ded3","proyeccion"],["brazoRobot9","Célula industrial · articulaciones","space3","Identifica las partes de un brazo industrial con un indicador que recorre la cadena de articulaciones.","robot articulacion pinza inspeccion ingenieria cursor hotspot fotografia web efecto animacion canvas","#ff7c27","proyeccion"],["manos9","Contacto de partículas","hero","Dos manos se encuentran en la oscuridad y abren espacio para el nombre de la marca.","dedos juntandose adan spctr jelllysenpaaai entrada portada intro cinematografica letras siguiendo cursor ruido grano animacion fondo web efecto canvas landing page pagina sitio hero","#fff4da","contacto"],["hero31","Portada con horizonte móvil","section","Presenta tres destinos con una línea que atraviesa el paisaje y cambia a la vez la foto, el título y las coordenadas.","ruta viaje campana cine mascara cortina estilos portadas animacion interfaz web movimiento","#f5c560","secciones310"],["producto31","Despiece con puntos de enfoque","section","Acerca tres zonas de un producto y conecta cada detalle con su explicación mediante un marcador.","tienda catalogo auriculares zoom hotspot estilos animacion interfaz web movimiento","#deff71","secciones310"],["nav31","Menú de proyectos por pestañas","section","Despliega la ficha de cada departamento sobre la anterior, con una pestaña que siempre queda accesible.","estudio carpetas tabs indice archivo diseno industrial estilos navegacion animacion interfaz web movimiento","#dde476","secciones310"],["galeria31","Tríptico de una colección","section","Convierte cada cambio de serie fotográfica en un relevo de tres paneles que se abren a distinto ritmo.","galeria portfolio direccion arte fotografia diptico escalonado estilos galerias animacion interfaz web movimiento","#fff6dc","secciones310"],["scroll31","Travesía por estaciones","section","Guía una crónica de tres etapas con una ruta fija y una fotografía que sube al pasar de capítulo.","scroll historia visual recorrido capitulos reportaje mapa viaje estilos animacion interfaz web movimiento","#e9ff71","secciones310"],["tipografia31","Palabras en imprenta","section","Usa dos líneas de tipos móviles y un recorte circular para convertir el título en un cartel interactivo.","tipografia mascara rotulo fotografia titular cinetica serif afiche estilos animacion interfaz web movimiento","#ff532b","secciones310"],["contacto31","Contacto por sede y hora local","section","Muestra el horario de atención, la dirección y el correo de la sede seleccionada.","estudio oficinas ciudad disponibilidad estilos animacion interfaz web movimiento","#e2c4aa","secciones310"],["faq31","Preguntas de taller por tema","section","Permite cambiar de tema sin perder el contexto y acompaña cada respuesta de una imagen del taller.","faq guia temas estudio materiales plazos encargos estilos frecuentes animacion interfaz web movimiento","#e84e32","secciones311"],["prueba31","Casos con cifras y citas","section","Presenta cada resultado con una cifra, una cita atribuida y una fotografía del trabajo.","resultados estudio prueba social resena retrato producto estilos testimonios animacion interfaz web movimiento","#f6fa85","secciones311"],["precios31","Precio por volumen con ahorro visible","section","Compara tres tamaños de equipo mediante un cálculo mensual que actualiza el precio unitario, el total y el ahorro.","planes precios calculadora usuarios licencias factura estilos animacion interfaz web movimiento","#f78273","secciones311"],["datos31","Perfil de altitud por tramo","section","Recorre un perfil de altitud con tres paradas que muestran la distancia, la cota y el desnivel acumulado.","ruta montana altura grafica svg datos senderismo elevacion estilos animacion interfaz web movimiento","#cee99e","secciones311"],["footer31","Cierre tipográfico de marea","section","Cierra la página con el nombre sobre un recorte de olas y ofrece tres destinos para seguir recorriendo el sitio.","pie footer navegacion troquel fotografia monumental estilos animacion interfaz web movimiento","#8de2ca","secciones311"],["espacio31","Anatomía de una edición impresa","section","Desmonta una edición fotográfica en cubierta, lámina central y contracubierta con perspectiva CSS y sin cargar un modelo externo.","3d libro impreso volumen despiece profundidad capas papel portada estilos escenas animacion interfaz web movimiento","#e9ff6b","secciones311"],["entrada31","Apertura de una sala de cine","section","Abre el cartel de una retrospectiva con un obturador que pasa de una línea estrecha a una proyección panorámica.","inicio precarga pelicula titulo recorte entrada numero cuenta atras estilos entradas animacion interfaz web movimiento","#ff734c","secciones311"],["cursor31","Negativo con luz de exploración","section","Ilumina una fotografía de campaña con una ventana circular que sigue el puntero o el dedo y conserva la lectura del encabezado.","cursor foco linterna revelado iluminacion mascara tactil estilos tacto animacion interfaz web movimiento","#eff86a","secciones312"],["cambio31","Relevo de colección por persiana","section","Alterna tres espacios arquitectónicos cubriendo el cambio con una persiana de cinco franjas escalonadas.","transicion pagina salida llegada paneles arquitectura rutas estilos transiciones animacion interfaz web movimiento","#ff603e","secciones312"],["veloz33","Motor a contraluz","section","Desplaza el encuadre hacia el piloto trasero mientras una cortina de luz sustituye la cifra de rendimiento.","cine automovil velocidad contador ficha tecnica hero descubrir animacion interfaz web movimiento","#ff6344","escenas330"],["brisa33","Arquitectura en tres planos","section","Abre una ventana a la piscina y alterna entre la panorámica de la casa, su patio y el plano del agua.","hotel interiorismo mediterraneo recorte galeria resort villa descubrir websites animacion interfaz web movimiento","#5eaaa2","escenas330"],["onda33","Escucha por frecuencias","section","Coordina un ecualizador visual con tres perfiles de escucha y mantén el precio en una posición estable.","audio cascos auriculares compra espectro tienda descubrir cta animacion interfaz web movimiento","#ffb492","escenas330"],["corte33","Moda en tres franjas","section","Revela el retrato por franjas desplazadas y alinea los titulares de campaña a los bordes de la composición.","corte diagonal lookbook editorial ropa descubrir templates animacion interfaz web movimiento","#d1f23c","escenas330"],["esencia33","Fragancia por notas","section","Separa las notas de una fragancia de la elección de tamaño y actualiza el precio dentro del botón de compra.","perfume recarga carrito dosis producto cta descubrir animacion interfaz web movimiento","#d8f581","escenas330"],["eco33","Cartel para compartir","section","Previsualiza cómo se recorta una tarjeta social en tres proporciones y conserva el nombre dentro del área segura.","open graph og imagen recorte movil editorial share descubrir images animacion interfaz web movimiento","#a9d9ff","escenas330"],["duna33","Ruta del sol","section","Mueve un indicador por el perfil de las dunas y vincula cada parada con la hora y la distancia recorrida.","app viajes itinerario senderismo solar montana descubrir screenshots animacion interfaz web movimiento","#ffdc86","escenas330"],["pliego33","Ficha de mobiliario plegable","section","Comprime la imagen principal para desplegar las medidas del mueble y un detalle ampliado del acabado.","especificaciones catalogo acordeon industrial descubrir resources animacion interfaz web movimiento","#a13421","escenas331"],["sello33","Símbolo de estudio en expansión","section","Convierte una estrella compacta en un diafragma y una roseta desplazando los radios de un mismo símbolo.","identidad marca diseno logo vector radial sello descubrir logos animacion interfaz web movimiento","#1b201b","escenas331"],["prisma33","Icono de vidrio en relieve","section","Desmonta la carcasa de un icono para ver cómo se combinan la base, el reflejo y el glifo grabado.","aplicacion capas cristal 3d blur descubrir icons animacion interfaz web movimiento","#e0bdff","escenas331"],["cierre33","Despedida a todo el ancho","section","Convierte el pie en una invitación que cambia de verbo, destinatario y dirección de contacto sin mover los enlaces.","tipografia cinetica creditos estudio footer descubrir animacion interfaz web movimiento","#fff","escenas331"],["tinta33","Prueba de tipos en vivo","section","Superpone las guías de altura y compara cómo cambian el ritmo y el espacio interior al alternar tres cortes de letra.","tipografia herramienta serif contraste tracking especimen descubrir tools animacion interfaz web movimiento","#de4e29","escenas331"],["tirada33","Presupuesto de imprenta","section","Compara el coste por ejemplar y el importe total de tres tiradas mientras se apilan las portadas en perspectiva.","precio escalonado ofertas volumen tarifa editorial tirada descubrir deals animacion interfaz web movimiento","#c4ef4b","escenas331"],["archivo33","Índice de reportajes con lupa","section","Relaciona cada titular con un recorte circular que se amplía hasta ocupar la columna fotográfica del índice.","editorial posts revista imagenes hover descubrir animacion interfaz web movimiento","#ff5834","escenas331"],["escala22","Una portada en dos pantallas","site","Convierte la maqueta de escritorio en una portada móvil reencuadrando la foto y el texto sin achicar toda la composición.","godly localcan responsive breakpoints preview arquitectura paisaje mobile desktop animacion interfaz movimiento inspiracion","#e4ff69","seleccion0"],["ramas22","Flujo que explica su decisión","site","Haz visible qué regla envía cada consulta a una persona diferente.","godly gumloop builder automatizacion bifurcacion svg workflow atencion al cliente animacion interfaz movimiento inspiracion","#d1ff39","seleccion0"],["lamina22","Guardar al despegar la lámina","microFx","Separa una lámina translúcida de un botón para revelar la confirmación en la misma posición.","recent button film peel adhesivo ozkan microinteraccion marcador pelicula animacion interfaz web movimiento inspiracion","#ffe446","seleccion0"],["guion22","Del guion al fotograma","labBlock","Explica el montaje de una campaña a partir de tres encuadres que se abren en el mismo visor.","godly posts storyboard produccion rodaje spot encuadre publicacion animacion interfaz movimiento inspiracion","#ff5736","seleccion0"],["plano22","Del plano al producto","site","Transforma la retícula de un prototipo en la pantalla de una app de fotografía deportiva.","recent website transition wireframe transicion caso estudio portfolio ropa movil animacion interfaz movimiento inspiracion","#cbff4f","seleccion0"],["bitacora22","Bitácora con páginas 3D","depthFx","Da vuelta a una sola hoja del diario para consultar dos etapas de un viaje con su fotografía y fecha.","design spells flighty pasaporte vuelo destinos libro animacion interfaz web movimiento profundidad perspectiva inspiracion","#e66337","seleccion0"],["cotaFria22","La montaña por delante","hero","Haz emerger un titular por detrás de la silueta de una montaña y conserva el pie de foto en primer plano.","portada reportaje paisaje planos glaciar andes animacion interfaz web movimiento prompt motion site inspiracion","#bee4ea","editorial0"],["turnoArcilla22","Elegir una sesión del taller","labBlock","Deja que una persona compare horarios de taller sin perder la fotografía ni el tipo de clase que está reservando.","reserva ceramica talleres inscripcion transicion seleccion animacion interfaz movimiento prompt motion site inspiracion","#d3ef86","editorial0"],["fueraCampo22","Contraplano en diagonal","scrolly","Conecta dos planos de una misma pieza audiovisual con una abertura oblicua y conserva su título.","cine montaje plano transicion pelicula wipe animacion interfaz web movimiento prompt motion site inspiracion","#ffb29c","editorial0"],["contactos22","Dos filas de contactos","scrolly","Compara una serie de formas geométricas en dos filas que se desplazan en sentidos opuestos.","archivo fotografico fotografia plancha contacto estudio forma contraflujo animacion interfaz web movimiento codrops inspiracion","#b9ddea","editorial0"],["contraforma22","Contraforma de una escultura","labBlock","Presenta una sola escultura a través de tres siluetas que cambian el encuadre.","exposicion mascaras recorte forma contorno transicion diseno animacion interfaz movimiento codrops inspiracion","#e7cfb5","editorial0"],["pase22","Pase de colección","shopFx","Revela la cara posterior de un pase coleccionable con una inclinación breve y controlada.","inclinar giro reverso acceso animacion interfaz web movimiento design spells inspiracion","#d5bb8a","gestosUI0"],["orbe22","Selector de orbes","microFx","Permite comparar perfiles de voz con una señal visual de actividad y un nombre legible.","audio visualizador elegir animacion interfaz web movimiento design spells inspiracion","#a9d6ff","gestosUI0"],["editorial22","Elegir montura de gafas","shopFx","Da protagonismo a la montura y deja accesibles el modelo, el precio y la selección de talla.","moda editorial producto fotografia animacion interfaz web movimiento refero inspiracion","#d7bb9e","gestosUI0"],["conexion22","Estado de vinculación","dataFx","Explica el estado de una conexión bancaria y la fecha del último movimiento sincronizado.","banca segura sincronizar carga fintech animacion interfaz web refero inspiracion","#6de0ba","gestosUI0"],["copiar22","Confirmación de copia","microFx","Previsualiza la confirmación visual de una copia junto a la línea seleccionada, sin acceder al portapapeles.","vista previa copiar boton check estado snippet sandbox animacion interfaz web movimiento motion inspiracion","#9bd2ff","gestosUI0"],["capitalClara22","Capital claro","labBlock","Compara el rendimiento y el riesgo de tres carteras sin perder de vista el objetivo ni el plazo.","finanzas inversion metricas resumen etapas sticky showcase ripplix finance scroll animacion interfaz movimiento inspiracion","#d2f27a","ripplix0"],["capitulosValor22","Valor por etapas","scrolly","Explica cómo cambia el valor de una inversión a lo largo de sus etapas, con el concepto y la evidencia visual juntos.","finanzas titulos acumulados fotografia fondo capitulo ripplix features j vers animacion interfaz web movimiento inspiracion","#f0d8a7","ripplix0"],["microchipTaller22","Anatomía de un chip","labBlock","Muestra cómo cooperan el procesamiento, la memoria y la energía en un módulo de cómputo.","microchip capas tecnologia infraestructura ensamblaje isometrico hover ripplix drone ci animacion interfaz movimiento inspiracion","#b8e4d0","ripplix0"],["menuAtlas22","Índice con contexto","labBlock","Ayuda a explorar un estudio por tipo de trabajo y anticipa cada categoría con una imagen distinta.","mega menu categorias hover navegacion imagenes exploracion portafolio ripplix categories trawelt animacion interfaz movimiento inspiracion","#d5e7c8","ripplix0"],["pulsoEquipo22","Consumo del equipo","dataFx","Permite localizar qué recurso se acerca a su límite y comparar el consumo del equipo en una sola vista.","recursos capacidad almacenamiento uso panel indicadores filtros shadcn space dashboard shell animacion interfaz web movimiento inspiracion","#8ee8c4","spaceui0"],["tablaPlanes22","Suscripciones activas","dataFx","Ayuda a revisar el estado y la próxima renovación de cada servicio desde una tabla con detalle contextual.","renovaciones equipo facturacion fila seleccionable shadcn space data tables tanstack table animacion interfaz web movimiento inspiracion","#ea9a7b","spaceui0"],["envioFactura22","Entrega de factura","microFx","Ayuda a elegir cómo entregar una factura y deja claro el destino y el formato antes de confirmarla.","canal correo portal descarga metodo envio selector grupo botones shadcn space button group animacion interfaz web movimiento inspiracion","#dfa5f2","spaceui0"],["griffinCuenta22","Tarjeta y categorías de gasto","shopFx","Presenta una cuenta integrada con tarjeta metálica y controles de gasto sin atribuirle saldos ni resultados reales.","neobanco control interfaz editorial animacion web movimiento godly inspiracion","#d7c39d","productosUI0"],["agentworkNotas22","Notas de proyecto con fuente","galleryFx","Relaciona cada imagen de material con una nota breve y la ficha de muestra de la que procede.","busqueda visual interiorismo materiales citas fuentes fragmento animacion interfaz web movimiento godly inspiracion","#d7c8a7","productosUI0"],["amplia12","Del cartel a la entrada","labBlock","Amplía la misma foto con su título y mantén visible el acceso a la función elegida.","app store card expand shared layout flip detail ballet animacion scroll suave interfaz movimiento","#e3ff9b","edicion0"],["rueda12","Carrusel cilíndrico","galleryFx","Gira seis fotografías en el mismo espacio 3D y detén la colección en una cara elegida.","carousel ring infinite draggable galeria rueda perspectiva animacion scroll suave interfaz web movimiento","#d1f59c","edicion0"],["texto12","Lectura ligada al scroll","letters","Acompaña la lectura iluminando cada palabra a medida que avanza el texto.","text reveal scrolltrigger stagger blur por split animacion suave interfaz web movimiento","#f9eecb","edicion0"],["ancla12","Campaña en scroll horizontal","scrolly","Fija el nombre de la colección mientras el desplazamiento vertical descubre una secuencia de tres encuadres.","story pin scrolltrigger lenis galeria fijada animacion suave interfaz web movimiento","#eff66f","edicion0"],["capas12","Repetición en perspectiva","wipe","Convierte una foto de arquitectura en una transición de página con marcos sucesivos.","repeating image transition portal clip path animacion scroll suave interfaz web movimiento","#f0e7d3","edicion0"],["indice12","Índice con imagen al puntero","labBlock","La foto emerge junto a la línea activa, sigue el gesto y permanece visible al navegar con teclado.","portfolio image trail mouse follower hover menu listado cursor animacion scroll suave interfaz movimiento","#b74429","edicion0"],["universo13","El origen de Trama","grains","Conecta las referencias de un proyecto con una galaxia de puntos que termina formando el nombre de la marca.","apertura intro presentacion cosmos galaxy galaxias estrellas espacio perspectiva universo datos fuentes constelacion mano web efecto animacion canvas bolitas particles pelotitas dot esfera","#f4dfc5","origen"],["sala16","Sala de control de Trama","wipe","Abre la puerta de la sala, pasa junto al operador y entra en la galería por el monitor central.","apertura intro entrada seguridad camaras cctv monitores pared pantallas cine doble profundidad parallax zoom transicion video web efecto animacion canvas","#ffd5a0","sala"]];
const recent=["encuentro13","filterChip","bulkPick"];
const demand={"drag":[2400,"drag and drop"],"contrast":[1600,"contrast ratio"],"prototype":[49500,"prototyping"],"wire":[27100,"wireframing"],"heat":[22200,"heat maps"],"system":[14800,"design systems"],"ab":[12100,"a/b testing"],"usability":[5400,"usability testing"],"journey":[5400,"user journey mapping"],"sorting":[2400,"card sorting"]};
const popular=["prototype","wire","heat","system","ab","usability","journey","drag","sorting","contrast"];
const collections={"buscados":["Más buscados","Temas con una estimación de búsquedas mensuales, ordenados de mayor a menor.",["prototype","wire","heat","system","ab","usability","journey","drag","sorting","contrast"],"trend"],"novedades":["Novedades","Prueba los últimos ejemplos y prepara una investigación con las nuevas plantillas.",["encuentro13","filterChip","bulkPick"]],"efectos":["Efectos interactivos","Explora el movimiento, la luz y las respuestas al puntero usando ejemplos ajustables.",[]],"prof":["Métodos de uso frecuente","Una selección basada en el uso declarado por profesionales en la encuesta UXPA de 2024.",["interview","usability","heuristic","sorting","wire"],"study"],"estilo":["Define un estilo visual","Construye una identidad con color, tipografía y componentes coherentes.",["contrast","system"]],"idea":["Valida una idea","Pasa de las primeras entrevistas a un prototipo que puedas probar.",["wire","prototype","interview","usability","click"]],"tienda":["Mejora una tienda","Detecta fricciones en el catálogo, el carrito y el pago.",["funnel","ab","heat","journey","steps"]],"panel":["Diseña un panel de datos","Organiza, compara y consulta la información clave de un vistazo.",[]],"acceso":["Una web más accesible","Revisa la lectura, el teclado, los estados y el movimiento.",["contrast"]],"detalles":["Interacciones que orientan","Haz visibles los cambios y permite que cada acción tenga una respuesta.",["drag"]]};
const files={"grains":"grains.e4520d58d.js","surfaces":"surfaces.caf1299dc.js","space3":"space3.ac1005f59.js","letters":"letters.7376ed2ff.js","mouse":"mouse.799e913d8.js","hero":"hero.002cfe453.js","wipe":"wipe.420b01cd6.js","scrolly":"scrolly.f3846a1a9.js","mapFx":"mapFx.24dfde26e.js","astroFx":"astroFx.ec4d13622.js","dataFx":"dataFx.c9153e9b5.js","aiFx":"aiFx.90c33f441.js","labCanvas":"labCanvas.aa5c067fa.js","autorLab":"autorLab.786844ff1.js","photoLab":"photoLab.43ec8a3cf.js","proyeccion":"proyeccion.65444b895.js","contacto":"contacto.81e7adbf3.js","origen":"origen.675053533.js","sala":"sala.b9add896f.js","gestos0":"gestos0.df134d782.js","gestos1":"gestos1.42f825f1f.js","gestos2":"gestos2.54920d78f.js","gestos3":"gestos3.fc02abd33.js","muestras0":"muestras0.f8b089c53.js","muestras1":"muestras1.198544bda.js","muestras2":"muestras2.1a4773590.js","muestras3":"muestras3.1eab00e90.js","muestras4":"muestras4.65115b10e.js","muestras5":"muestras5.7d669d6b9.js","series0":"series0.40f38a61b.js","series1":"series1.7e9d9f2c0.js","series2":"series2.6e2b14d72.js","series3":"series3.f73f8dccb.js","interacciones0":"interacciones0.b8fedc798.js","interacciones1":"interacciones1.c97d84d02.js","focos90":"focos90.a68508fee.js","cristal90":"cristal90.c3e492980.js","cristal91":"cristal91.a52010921.js","patrones90":"patrones90.dd428be47.js","patrones91":"patrones91.e45ff2144.js","portadas90":"portadas90.f55f1a55d.js","secciones310":"secciones310.d18225cc0.js","secciones311":"secciones311.1867964b0.js","secciones312":"secciones312.1293612fa.js","escenas330":"escenas330.fa408e15f.js","escenas331":"escenas331.0daa0eebd.js","seleccion0":"seleccion0.230ec75a1.js","editorial0":"editorial0.7c98cce0d.js","gestosUI0":"gestosUI0.80a854cca.js","ripplix0":"ripplix0.b08f86d82.js","spaceui0":"spaceui0.b977fe8e9.js","productosUI0":"productosUI0.9daa89383.js","edicion0":"edicion0.0f6788524.js","general":"general.7ee84e124.js","historias":"historias.7f49c16bc.js","ejercicios35":"ejercicios35.126022f75.js","fotos35":"fotos35.157e50678.js","inspiracion":"inspiracion.673b48fb9.js","estilos31":"estilos31.97f9b6632.js","descubrir33":"descubrir33.87ece8e95.js","panel":"panel.213526504.js","integrar9":"integrar9.551776a45.js","relatos9":"relatos9.657159ae5.js","rutas9":"rutas9.c8c57e92c.js","cursos":"cursos.bb1806e1c.js"};
function tramaCSS(prefix,rows){
 for(const [id,markup,style,background,frames,seconds,asset,transition,tip,example,steps,ref] of rows){
  const d=webFx[id];Object.assign(d,{css:true,markup,style:prefix+style,background,frames,seconds,asset,transition});
  Object.assign(methods[id],{example,steps,ref});cssIds.add(id);
  D(id,'#141414',markup,'','Velocidad|25|220|100|%',null,tip)
 }
}
const methods={};
for(const [id,title,category,goal,terms,flag,chunk] of fichas)methods[id]={id,title,category,goal,terms,fields:flag===1};

'use strict';
const scouts=[
 ['originKit','Originkit','https://www.originkit.dev/','Materiales y partículas','Un selector de acabados y una figura construida con partículas.','dadosTres','alasEnjambre','','components/swarm-morph'],
 ['ditther','Ditther','https://ditther.com/','Imagen en movimiento','Curvas de nivel y fallos de cinta analógica.','ridgePrint','cintaVHS','effects/ridgeline-effect/','effects/vhs-effect/'],
 ['reactBits','React Bits','https://reactbits.dev/','Controles y texto','Letras mecánicas y un control con inercia.','aletasTexto','reguladorGoma','text-animations/split-flap-text','components/elastic-slider'],
 ['unicornStudio','Unicorn Studio','https://www.unicorn.studio/','Luz y materiales','Luz entre hojas y una tela azotada por el viento.','luzVentana','telaViento','docs/effects/','docs/effects/'],
 ['spline','Spline','https://spline.design/','Producto 3D','Modelado en torno y puntos de información sobre una turbina.','tornoBarro','corteEolico','examples/pottery-studio','examples/wind-turbine'],
 ['rive','Rive','https://rive.app/','Identidad interactiva','Un emblema de ciclismo y una ficha botánica que responden a gestos.','zorroGuia','broteRive','use-cases/product-design','use-cases/websites'],
 ['shaders','Shaders','https://shaders.com/','Óptica digital','Cristal con dispersión de color y geometría celular.','prismaTexto','voronoiVivo','','docs/components/textures'],
 ['smoothUI','SmoothUI','https://smoothui.dev/','Interfaces de producto','Respuestas breves y revisión de cambios de un asistente.','opinionMini','aprobarIA','docs/components/morph-surface','docs/guides/ai-approval-flow'],
 ['componentry','Componentry','https://componentry.dev/','Contenido interactivo','Un rasgado de papel y una ruta aérea animada.','papelRoto','vueloPanel','docs/components/paper-tear','docs/components/flight-status-card'],
 ['efecto','Efecto','https://efecto.app/','Fotografía experimental','Bordado con cruces y ordenación de píxeles por brillo.','hiloCruz','pixelOrden','docs/fx/effects/halftone/cross-stitch','docs/fx/effects/glitch/pixel-sort']
];
const scoutLinks={},scoutLibraries=[],scoutOrder='dadosTres papelRoto tornoBarro aletasTexto zorroGuia ridgePrint prismaTexto luzVentana opinionMini hiloCruz vueloPanel corteEolico alasEnjambre cintaVHS reguladorGoma pixelOrden telaViento broteRive aprobarIA voronoiVivo'.split(' ');
for(const [key,name,url,kind,desc,a,b,la,lb] of scouts){
 sources[key]=[name,url];scoutLibraries.push([key,kind,desc,a+' '+b]);
 for(const [id,slug] of [[a,la],[b,lb]]){scoutLinks[id]='ref'+id;sources['ref'+id]=[name,url+slug]}
}
const surveyPictures={ridgePrint:'estudio.webp',cintaVHS:'archivo211.webp',hiloCruz:'proyectos.webp',pixelOrden:'estudio.webp',umbralAutor:'proyectos.webp',espejoAutor:'estudio.webp'};


"use strict";
const glyphs={
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',save:'<path d="M6.5 3h11A1.5 1.5 0 0 1 19 4.5V21l-7-4.6L5 21V4.5A1.5 1.5 0 0 1 6.5 3Z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
 moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/>',down:'<path d="m6 9 6 6 6-6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15.5 5V4.5A1.5 1.5 0 0 0 14 3H5a2 2 0 0 0-2 2v9a1.5 1.5 0 0 0 1.5 1.5H5"/>',
 check:'<path d="m4.5 12 5 5L20 6.5"/>',all:'<path d="M5 3h4v6H3V5a2 2 0 0 1 2-2zm10 0h4a2 2 0 0 1 2 2v4h-6zM3 15h6v6H5a2 2 0 0 1-2-2zm12 0h6v4a2 2 0 0 1-2 2h-4z"/>',
 ui:'<path d="m12 21 8-8-3-9L4 3l1 13zM4 3l7 7m0 12 10-10"/><circle cx="12" cy="11" r="2"/>',
 motion:'<path d="M5 4l15 8-6.5 1.5L12 20zM15 4l-.7 2M20 7l-2 1M3 14l2-.6"/>',
 nav:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
 form:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/>',
 research:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5v1"/>',
 ux:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 test:'<path d="M8 3h8M10 3v6l-6 10a1.4 1.4 0 0 0 1 2h14a1.4 1.4 0 0 0 1-2L14 9V3M8 14h8"/>',
 access:'<circle cx="12" cy="4" r="2"/><path d="M3 8l9 1 9-1M12 9v5m-5 7 5-7 5 7"/>',
 sort:'<path d="M3 6h18M6 12h12M9 18h6"/>', code:'<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/>',
 paper:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.1"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 star:'<path d="M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z"/>',
 home:'<path d="M3 10 12 3l9 7v10h-6v-7H9v7H3z"/>',
 heart:'<path d="M12 21 3.2 12A5.8 5.8 0 0 1 12 4.8 5.8 5.8 0 0 1 20.8 12Z"/>',
 link:'<path d="M10 14l4-4m-5 1 5-6a4 4 0 0 1 6 6l-4 4M15 13l-5 6a4.25 4.25 0 0 1-6-6l4-4"/>',
 layers:'<path d="M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 pen:'<path d="M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4"/>',
 reset:'<path d="M3 10a9 9 0 1 1 1 8M3 4v6h6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 bars:'<path d="M4 19V9m5 10V4m5 15v-6m5 6V7"/>',
 music:'<path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/>'
};
const icon=(name,size=20,fill='none')=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const pointer=(color='#161617',size=58)=>`<svg class="cursor" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 60 60" style="filter:drop-shadow(1px 4px 3px #13203744)"><path d="M6 6Q4 2 10 4L53 26Q58 30 51 31L33 34L25 52Q22 57 20 49Z" stroke-linejoin="round" fill="${color}" stroke="white" stroke-width="3.2"/></svg>`;
const sparkLogo=`<svg width="42" height="42" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">${repeat(8,i=>`<path transform="rotate(${i*45} 20 20)" d="M18 2q0-2 2-2h5q1 0 1 2l-3.8 13.5q-1 2-3.7 1z"/>`)}</svg>`;
const scenes={};
function D(id,bg,body,css='',range='',js=null,tip=''){
 scenes[id]={id,bg,body,css,range,js,tip};
}
"use strict";
if(!Object.hasOwn)Object.hasOwn=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const webFx={},generalIds=order.slice(),webCats={grains:'Partículas',surfaces:'Fondos',space3:'3D',letters:'Tipografía',mouse:'Cursores',hero:'Portadas',wipe:'Transiciones',scrolly:'Scroll'};
Object.assign(categories,webCats);
Object.assign(glyphs,{
 grains:'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="19" cy="17" r="2"/><circle cx="12" cy="12" r="1.6"/><path d="M5 7h.1M19 7h.1M12 20h.1"/>',
 surfaces:'<path d="M2 7q5-5 10 0t10 0M2 12q5-5 10 0t10 0M2 17q5-5 10 0t10 0"/>',
 space3:'<path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10"/>',
 letters:'<path d="M3 19 10 4l7 15M5 14h10M17 10q4-3 4 1v8m0-5q-6 .2-4 4 2 2 4-1"/>',
 mouse:glyphs.motion,hero:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h.1M9 6.5h.1"/>',
 wipe:'<circle cx="9" cy="12" r="7"/><circle cx="15" cy="12" r="7"/>',
 scrolly:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v5"/>',
 play:'<path fill="currentColor" stroke-width="1.3" d="M6 4q0-1.5 1.5-.7l13 7.9q1.1.8 0 1.6l-13 7.9Q6 21.5 6 20Z"/>',
 pause:'<rect x="5" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="15" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
 expand:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>'
});
function FX(id,category,title,color,terms,goal,steps,example,draw){
 const tip=category==='scrolly'?'Desliza en horizontal o usa las flechas para recorrer la escena. El recorrido también se reproduce solo.':category==='wipe'?'Pulsa la escena para lanzar la transición. Vuelve a tocar para repetirla.':category==='hero'?'Mueve el puntero y pulsa para volver a reproducir la portada.':'Mueve el puntero o desliza el dedo. Pulsa para repetir la animación.';
 methods[id]={id,title,category,goal,example,steps:steps.split('~'),ref:category==='wipe'?'animate':'frames',terms:terms+' web efecto animacion canvas '+(category==='grains'?'bolitas puntos particles pelotitas dot esfera ':'')+(category==='hero'?'landing page pagina sitio hero portada ':'')};
 const isPhoto=['retrato','liquida','galPeonza','nieve3D'].includes(id);
 if(isPhoto)draw.artURL='estudio.webp';
 webFx[id]={draw,color,asset:isPhoto?'estudio.webp':''};
 if(surveyPictures[id])webFx[id].asset=draw.artURL=surveyPictures[id];
 if(scoutLinks[id]||['paseoAutor','umbralAutor','espejoAutor'].includes(id))webFx[id].pack=surveyPictures[id]?'photoLab':'autorLab';
 const demoRef=scoutLinks[id]||({mapaTermico:'bencho',puntosPuente:'kobra',filamento:'tiktok2',retrato:'msites',liquida:'msites',galPeonza:'tiktok2',disparo:'tiktok2',galope:'tiktok2',nieve3D:'tiktok2'})[id];
 if(demoRef)methods[id].ref=demoRef;
 if(id.endsWith('9')){webFx[id].pack='proyeccion';methods[id].ref='aw3d'}
 const frameAsset={tunelViento9:'estampas11.webp',pistonArmonico9:'estampas11.webp',brazoRobot9:'estampas11.webp',helicoide9:'estampas11.webp',depthBloom9:'archivo211.webp',pleatOrbit9:'editorial11.webp',retrato:'archivo211.webp',fugaClub:'editorial11.webp',pomeloSoda:'producto11.webp',nidoSelva:'editorial11.webp',patioObra:'producto11.webp',ladoBDiscos:'producto11.webp',wipePixel:'revista11.webp',ajedrezTallado9:'editorial11.webp'}[id];if(frameAsset)webFx[id].asset=draw.artURL=frameAsset;
 if(id==='manos9'){webFx[id].pack='contacto';webFx[id].asset=draw.artURL='gesto.webp';methods[id].ref='postContact'}
 D(id,'#171717','<canvas></canvas>','','Velocidad|15|240|100|%',null,tip);
}
// Coordenadas lógicas independientes de la resolución de la pantalla.
function createMotion(canvas,draw,color,speed=100,mini=false,lite=false){
 const c=canvas.getContext('2d',{alpha:false});
 const {PI,sin,cos,abs,exp,sqrt,pow,floor,ceil,min,max,hypot,atan2,round,log}=Math,T=2*PI;
 const clamp=(v,l=0,h=1)=>max(l,min(h,v)),fract=v=>v-floor(v),smooth=v=>clamp(v)**2*(3-2*clamp(v)),mix=(a,b,f)=>a+(b-a)*f;
 function rnd(i){let n=Math.imul((i*1153+95819)|0,0x45d9f3b);n=Math.imul(n^n>>>16,0x45d9f3b);return ((n^n>>>16)>>>0)/4294967296}
 const cache={lite};
 let disposed=false;
 if(draw.artURL){
  const img=new Image();
  img.onload=()=>{if(disposed)return;cache.image=img;if(canvas.isConnected)drawNow()};
  img.src=draw.artURL
 }
 let t=draw.artURL?1.85:.78,tx=300,ty=180,x=300,y=180,manual=0,hit=0,hold=0,pressed=0,age=10,last=0;
 // Medidas reales de la tarjeta o del inspector. El modo ligero reduce
 // las partículas y la frecuencia de las vistas secundarias, nunca la densidad.
 function resize(width){
  if(!(width>0))return false;
  const w=min(mini?1440:2560,max(1,round(width*max(1,window.devicePixelRatio||1))));
  const h=max(1,round(w*.6));
  if(canvas.width===w&&canvas.height===h&&cache.sized)return false;
  canvas.width=w;canvas.height=h;
  c.setTransform(w/600,0,0,h/360,0,0);
  c.imageSmoothingEnabled=true;
  c.imageSmoothingQuality='medium';
  cache.sized=true;return true
 }
 resize(canvas.clientWidth||600);
 if(!c.roundRect)c.roundRect=function(x,y,w,h,r){const q=Math.min(Math.abs(w)/2,Math.abs(h)/2,Number(r)||0);this.moveTo(x+q,y);this.arcTo(x+w,y,x+w,y+h,q);this.arcTo(x+w,y+h,x,y+h,q);this.arcTo(x,y+h,x,y,q);this.arcTo(x,y,x+w,y,q);this.closePath()};
 function rect(a,b,w,h,col,r=0){c.fillStyle=col;if(r&&c.roundRect){c.beginPath();c.roundRect(a,b,w,h,r);c.fill()}else c.fillRect(a,b,w,h)}
 function dot(a,b,r,col){if(r<=0)return;c.beginPath();c.arc(a,b,r,0,T);c.fillStyle=col;c.fill()}
 function ring(a,b,r,col,w=1,start=0,end=T){if(r<=0)return;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(a,b,r,start,end);c.stroke()}
 function line(ax,ay,bx,by,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()}
 function curve(n,fn,col,w=1,fill=false){c.beginPath();for(let i=0;i<=n;i++){const p=fn(i/n,i);if(!i)c.moveTo(p[0],p[1]);else c.lineTo(p[0],p[1])}if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}}
 function label(str,a,b,size,col,font='Arial',weight=600,align='center'){
   c.fillStyle=col;c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillText(str,a,b)
 }
 function grad(a,b,d,e,...colors){const g=c.createLinearGradient(a,b,d,e);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function glow(a,b,r,col,p=1){const g=c.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,col);g.addColorStop(1,col.length===7?col+'00':'#00000000');const old=c.globalAlpha;c.globalAlpha*=clamp(p);rect(a-r,b-r,2*r,2*r,g);c.globalAlpha=old}
 function rot(X,Y,Z,u,v,w=0){let a=X*cos(u)-Z*sin(u),b=Z*cos(u)+X*sin(u),d=Y*cos(v)-b*sin(v);return [a*cos(w)-d*sin(w),a*sin(w)+d*cos(w),b*cos(v)+Y*sin(v)]}
 function project(A,cx=300,cy=180,f=620){const k=f/(f-A[2]);return [cx+k*A[0],cy+k*A[1],k]}
 function grain(n=1200){if(lite)return;c.fillStyle='#ffffff12';for(let i=0;i<n;i++)c.fillRect(600*rnd(i),360*rnd(i+5607),1.25,1.25)}
 function stars(n,col,rate=.06){if(lite)n*=.5;for(let i=0;i<n;i++){c.globalAlpha=.25+.6*(sin(i*4+t*1.7)+1)/2;dot(600*fract(rnd(i)+t*rate*rnd(i+804)),360*rnd(i+203),.4+1.05*rnd(i+23),col)}c.globalAlpha=1}
 // Encuadra una de las nueve fotografías de la hoja sin estirarla.
 function photo(n,a=0,b=0,w=600,h=360,zoom=1,offsetX=0,offsetY=0){
   const f=cache.image;if(!f)return;
   const W=f.naturalWidth/3,H=f.naturalHeight/3,s=min((W-8)/w,(H-8)/h)/max(1,zoom);
   const dx=clamp(offsetX,-1,1)*(W-w*s-8)/2,dy=clamp(offsetY,-1,1)*(H-h*s-8)/2;
   c.drawImage(f,(n%3+.5)*W-w*s/2+dx,(floor(n/3)+.5)*H-h*s/2+dy,w*s,h*s,a,b,w,h)
 }
 function print(txt,a,b,size,col='#fff',type='Arial',weight=500,align='left',tracking=-.045){
    c.save();if('letterSpacing' in c)c.letterSpacing=size*tracking+'px';label(txt,a,b,size,col,type,weight,align);c.restore()
 }
 function note(txt,a,b,col='#fff',align='left'){print(txt,a,b,14,col,'monospace',500,align,.027)}
 function drawNow(dt=0){
   if(hold<=0)t+=dt*speed/100;age+=dt;hold-=dt;manual-=dt;
   const l=1-exp(-dt*8);
   x+=((manual>0?tx:300+sin(t*1.13)*158+cos(t*.49)*45)-x)*l;
   y+=((manual>0?ty:180+sin(t*1.9)*82)-y)*l;
   const pulse=exp(-age*2.9),u=(x-300)/300,v=(y-180)/180;
   c.save();rect(0,0,600,360,'#171717');c.lineCap='round';c.lineJoin='round';
   draw({photo,print,note,c,t,dt,x,y,u,v,hit,age,pulse,pressed,ink:color,PI,T,sin,cos,abs,exp,sqrt,pow,floor,ceil,min,max,hypot,atan2,round,log,clamp,fract,smooth,mix,rnd,cache,rect,dot,ring,line,curve,label,grad,glow,rot,project,grain,stars,mini});
   c.restore();
 }
 function point(ev){
  const r=canvas.getBoundingClientRect();
  tx=clamp(600*(ev.clientX-r.left)/r.width,0,600);ty=clamp(360*(ev.clientY-r.top)/r.height,0,360);
  manual=2.4
 }
 function replay(ev){if(ev&&ev.clientX)point(ev);x=tx;y=ty;t=0;age=0;hit++;hold=0;drawNow(0)}
 function scrub(f){t=Math.max(0,f);hold=1.35;drawNow()}
 return {drawNow,replay,point,scrub,resize(w){if(resize(w))drawNow()},dispose(){disposed=true;canvas.width=canvas.height=1;cache.image=null},seek(v){t=v;drawNow()},get time(){return t},set speed(s){speed=s},set ink(i){color=i},set pressed(i){pressed=i},leave(){manual=0;pressed=0},advance(stamp){const dt=last?clamp((stamp-last)/1000,0,.075):0;last=stamp;drawNow(dt)}};
}


// El archivo exportado funciona sin bibliotecas ni conexión.
function runWeb(canvas,effect,color,speed,scrollMode,onState=()=>{}){
 const player=createMotion(canvas,effect,color,speed),pref=matchMedia('(prefers-reduced-motion: reduce)');
 new ResizeObserver(([entry])=>player.resize(entry.contentRect.width)).observe(canvas);
 let running=!pref.matches,visible=true,raf=0,origin=0,time=0,moved=false;
 const start=()=>{onState(running);cancelAnimationFrame(raf);if(running&&visible)raf=requestAnimationFrame(tick)};
 let previous=0;function tick(now){if(now-previous>=15){player.advance(now);previous=now}raf=requestAnimationFrame(tick)}
 function reset(e){running=true;player.replay(e);start()}
 function scrub(delta){player.scrub(player.time+delta)}
 canvas.onpointerdown=e=>{player.point(e);player.pressed=1;origin=e.clientX;time=player.time;moved=false;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{player.point(e);if(scrollMode&&e.buttons&&Math.abs(origin-e.clientX)>3){moved=true;player.scrub(time+(origin-e.clientX)*.03)}};
 canvas.onpointerleave=()=>player.leave();canvas.onpointerup=canvas.onpointercancel=()=>player.pressed=0;
 canvas.onclick=e=>{if(!moved)reset(e)};
 canvas.onkeydown=e=>{if(e.key===' '){running=!running;start()}else if(e.key==='Enter')reset(e);else if(e.key==='ArrowRight')scrub(.5);else if(e.key==='ArrowLeft')scrub(-.5);else return;e.preventDefault()};
 if(scrollMode)canvas.addEventListener('wheel',e=>{if(!e.ctrlKey&&canvas===document.activeElement){scrub((e.deltaY+e.deltaX)*.006);e.preventDefault()}},{passive:false});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;start()}).observe(canvas);
 pref.onchange=()=>{running=!pref.matches;start()};
 player.drawNow();start();
 return {player,toggle(v){running=v;start()},reset}
}
function webSource(id,speed,color,embedded=false){
 if(webFx[id].css)return cssDocument(id,speed,color,embedded);
 const f=webFx[id],m=methods[id];
 return '<!doctype html>\n<html lang="es"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+m.title+' · Trama</title>\n<style>body{margin:0;background:#171717;display:grid;place-items:center;min-height:100dvh}canvas{width:min(100vw,166.66666dvh);height:auto;aspect-ratio:5/3;touch-action:pan-y;cursor:crosshair}canvas:focus-visible{outline:2px solid white;outline-offset:-3px}</style></head>\n<body>\n<canvas tabindex="0" role="img" aria-label="'+m.title+'. Intro para repetir y espacio para pausar."></canvas>\n<script>\n// '+m.title+'\n// '+m.steps.join('\n// ')+'\nconst efecto = '+f.draw.toString()+';\n'+(f.asset?'efecto.artURL='+JSON.stringify(fileImage(id,true))+';\n':'')+'\n'+createMotion.toString()+'\n'+runWeb.toString()+'\nconst vista=runWeb(document.querySelector("canvas"),efecto,"'+(color||f.color)+'",'+Number(speed)+','+(m.category==='scrolly')+(embedded?',value=>parent.postMessage({running:value},"*")':'')+');\n'+
 (embedded?'addEventListener("message",e=>{if(e.source!==parent)return;const v=e.data;if(typeof v==="number")vista.player.speed=v;else if(v?.ink){vista.player.ink=v.ink;vista.player.drawNow()}else if(v?.reset)vista.reset();else if(typeof v?.play==="boolean")vista.toggle(v.play)});':'')+
 '\n</script></body></html>'
}


'use strict';
const motionTypes={enterFx:'Entradas',leaveFx:'Salidas',depthFx:'Tarjetas 3D',microFx:'Controles',galleryFx:'Galerías',shopFx:'Tiendas',mapFx:'Mapas',dataFx:'Datos',aiFx:'IA',astroFx:'Espacio'};
const motionUrls={enterFx:'entradas',leaveFx:'salidas',depthFx:'tarjetas-3d',microFx:'controles',galleryFx:'galerias',shopFx:'tiendas',mapFx:'mapas',dataFx:'datos',aiFx:'ia',astroFx:'espacio',grains:'particulas',surfaces:'fondos',space3:'3d',letters:'tipografia',mouse:'cursores',hero:'portadas',wipe:'transiciones',scrolly:'scroll'};
Object.assign(categories,motionTypes);
Object.assign(glyphs,{enterFx:'<path d="M3 12h13m-5-5 5 5-5 5M14 3h6v18h-6"/>',leaveFx:'<path d="M9 3H3v18h6m0-9h12m-5-5 5 5-5 5"/>',depthFx:glyphs.space3,microFx:glyphs.motion,galleryFx:glyphs.layers,shopFx:'<path d="M4 7h16l1 14H3zM8 9V6a4 4 0 0 1 8 0v3"/>',mapFx:'<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17"/>',dataFx:glyphs.bars,aiFx:glyphs.star,astroFx:'<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="12" ry="3" transform="rotate(-28 12 12)"/>',fresh:'<path d="m10 3 2.3 7L19 12l-6.7 2L10 21l-2.1-7L1 12l6.9-2ZM19 2v6m-3-3h6"/>',topics:'<path d="M3 6h7m4 0h7M3 18h12m4 0h2M3 12h2m4 0h12"/><circle cx="12" cy="6" r="2"/><circle cx="7" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',git:'<circle cx="6" cy="5" r="2.6"/><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="19" r="2.6"/><path d="M6 8v8M18 8c0 6-12 1-12 8"/>'});
const cssIds=new Set();
const stages={
  dark:'radial-gradient(ellipse at 51% 41%,#292a2d,#111113 92%)',
  black:'#101013',blue:'linear-gradient(147deg,#2053ff,#0929d2)',paper:'#e8e6df',wine:'linear-gradient(140deg,#411b30,#180c15)',
  fog:'linear-gradient(140deg,#e4ece9,#acb9bf)',dusk:'linear-gradient(125deg,#332f49,#161620 77%)'
};
function cssMotion(id,category,title,ink,terms,goal,steps,example,background,body,style,keyframes,seconds=3.7){
 const transition=category==='enterFx'||category==='leaveFx';
 methods[id]={id,category,title,terms:terms+' animación css html interfaz web movimiento '+(transition?'entrada salida inicio fin aparece desaparecer enter exit ':'')+(category==='depthFx'?'3d profundidad perspectiva ':''),goal,steps:steps.split('~'),example,ref:'animate'};
 cssIds.add(id);webFx[id]={css:true,color:ink,markup:body,style,frames:keyframes,seconds,transition,background:stages[background]||background};
 D(id,'#141414',body,'','Velocidad|25|220|100|%',null,transition?'El ciclo incluye la entrada y la salida. En «Solo CSS» puedes copiar cada movimiento por separado.':'Toca la vista para reiniciar el movimiento. En «Insertar» puedes copiar el ejemplo para tu web.');
}
function cssRules(id,variant='loop',standalone=false){
 const d=webFx[id],name='trama-'+id+'-'+variant;
 const target=standalone?'.'+name:'.piece',ease='cubic-bezier(.22,.72,.22,1)',full=variant==='loop';
 let frames=d.frames;
 if(d.transition){
   const [enter,hold,exit,over='']=d.frames;
   const on=hold||'transform:none;opacity:1';
   frames=variant==='in'?'0%{'+enter+'}'+(over?'76%{'+over+'}':'')+'100%{'+on+'}':variant==='out'?'0%{'+on+'}100%{'+exit+'}':'0%{'+enter+'}'+(over?'21%{'+over+'}':'')+'30%,65%{'+on+';animation-timing-function:cubic-bezier(.62,.03,.81,.38)}100%{'+exit+'}';
 }
 const duration=full?d.seconds:variant==='in'?.75:.59;
 return '@keyframes '+name+' {\n  '+frames.replaceAll('}', '}\n  ').trim()+'\n}\n'+target+' {\n  animation: '+name+' '+duration+'s '+ease+' calc(var(--n, 0) * 88ms) '+(full?'infinite':'1')+' both;\n}';
}
function shortCSS(id,speed,variant){
 const name='trama-'+id+'-'+variant,d=webFx[id];
 let str=cssRules(id,variant,true);
 const original=variant==='loop'?d.seconds:variant==='in'?.75:.59;
 str=str.replace(name+' '+original+'s',name+' '+Number((original*100/speed).toFixed(3))+'s');
 return '/* Añade la clase '+name+' al elemento que quieres animar. */\n'+str+'\n@media (prefers-reduced-motion: reduce) {\n  .'+name+' { animation: none; }\n}';
}
function motionStyle(id,color,exporting=false){
 const d=webFx[id];
 return '*{box-sizing:border-box} .scene{--ink:'+color+';display:grid;place-items:center;overflow:hidden;position:relative;width:600px;height:360px;background:'+d.background+';color:#fff;font:500 22px/1.12 Arial, sans-serif;letter-spacing:-.03em;transform-origin:0 0;isolation:isolate;perspective:950px}.scene b{font-weight:700}.scene i{font-style:normal}.scene svg{display:block}.piece{position:relative}.center{display:grid;place-items:center}.row{display:flex;align-items:center;gap:16px}.scene small{font-size:16px;letter-spacing:0}.scene .dim{opacity:.66}'+(d.story?storyStyle(id,chosenMotion(id),fileImage(id,exporting)):cssRules(id)+'\n'+d.style+(d.asset?'\n.scene{--image:url("'+fileImage(id,exporting)+'")}':''));
}
function managedMotion(stage,speed,running,onState=()=>{},startTime=1000){
 let active=running,shown=true;
 if(typeof stage.getAnimations!=='function'){
  let active=running,shown=true;
  const members=stage.querySelectorAll('*');
  function sync(){for(const node of members)node.style.animationPlayState=active&&shown?'running':'paused'}
  function play(v){active=v;sync();onState(active)}
  function reset(){for(const e of members)e.style.animation='none';stage.getBoundingClientRect();for(const e of members)e.style.removeProperty('animation');play(true)}
  function rate(n){for(const e of members){const d=e.dataset.secs||parseFloat(getComputedStyle(e).animationDuration);if(+d>0){e.dataset.secs=d;e.style.animationDuration=(+d*100/n)+'s'}}}
  rate(speed);play(active);
  return {play,rate,reset,setVisible(v){shown=v;sync()},get running(){return active},set ink(col){stage.style.setProperty('--ink',col)},dispose(){}}
 }
 let all=stage.getAnimations({subtree:true});const isOn=()=>active&&shown;
 function resume(){for(const a of all)if(isOn()){if(a.playState!=='running')a.play()}else a.pause()}
 function rate(n){speed=n;all.forEach(a=>{a.playbackRate=n/100})}
 function reset(){all=stage.getAnimations({subtree:true});rate(speed);all.forEach(a=>{a.currentTime=0});active=true;resume();onState(true)}
 function play(v){active=v;resume();onState(v)}
 rate(speed);all.forEach(a=>{a.currentTime=startTime});resume();onState(active);
 function seek(p,start=false){
  const scrub=Number(stage.querySelector('[data-scrub]')?.dataset.scrub);
  const t=1000*(scrub||parseFloat(getComputedStyle(stage).getPropertyValue('--time'))||6.5);
  const q=Math.min(1,Math.max(0,p));
  const phase=scrub?(scrub===7.5?.025+.41*q:.07+.64*q):.32+.24*q;
  for(const a of all)a.currentTime=phase*t;
  play(start)
 }
 return {play,reset,rate,seek,setVisible(v){shown=v;resume()},set ink(v){stage.style.setProperty('--ink',v)},get running(){return active},dispose(){all.forEach(a=>a.cancel())}}
}
function runCSS(stage,speed,onState){
 const q=matchMedia('(prefers-reduced-motion: reduce)');
 const r=managedMotion(stage,speed,!q.matches,onState);
 function scale(){stage.style.transform='scale('+stage.parentElement.clientWidth/600+')'}
 new ResizeObserver(scale).observe(stage.parentElement);scale();
 new IntersectionObserver(a=>r.setVisible(a[0].isIntersecting)).observe(stage);
 const piece=stage.querySelector('.piece');
 const readout=piece?.querySelector('[data-readout]'),initialText=readout?.textContent;
 const values=Array.from(piece?.querySelectorAll('[data-values]')||[],el=>[el,el.textContent,el.dataset.values.split('|')]);
 const defaults=Array.from(piece?.querySelectorAll('[aria-pressed]')||[],el=>[el,el.getAttribute('aria-pressed')]);
 function restore(){
  if(!piece)return;
  piece.querySelector('[data-lightspot]')?.removeAttribute('data-follow');delete piece.dataset.active;delete piece.dataset.favorite;piece.style.removeProperty('--index');
  for(const b of piece.querySelectorAll('[data-choice],[data-flip]'))b.removeAttribute('aria-pressed');
  for(const [el,initial] of defaults)el.setAttribute('aria-pressed',initial);
  for(const [el,initial] of values)el.textContent=initial;
  if(readout)readout.textContent=initialText
 }
 let holdTimer;
 const choice=k=>{
  piece.dataset.active=k;
  for(const [el,initial,choices] of values)el.textContent=choices[k]??initial;
  if(Number.isFinite(+k))piece.style.setProperty('--index',k);
  for(const b of piece.querySelectorAll('[data-choice]'))b.setAttribute('aria-pressed',String(b.dataset.choice===k))
 };
 const spot=piece?.querySelector('[data-lightspot]');
 if(spot){
  const stop=()=>spot.removeAttribute('data-follow');
  const light=e=>{
   if(e.target.closest('button')){stop();return}
   const bounds=piece.getBoundingClientRect();
   spot.style.setProperty('--mx',(e.clientX-bounds.left)/bounds.width*100+'%');
   spot.style.setProperty('--my',(e.clientY-bounds.top)/bounds.height*100+'%');
   spot.setAttribute('data-follow','');
  };
  piece.style.touchAction='pan-y';
  piece.addEventListener('pointerdown',light);
  piece.addEventListener('pointermove',light);
  piece.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')stop()});
  piece.addEventListener('pointercancel',stop);
  piece.addEventListener('focusin',stop);
 }
 let swiped=false;
 if(piece?.hasAttribute('data-index12')){
  const select=button=>{
    if(!button)return;
    choice(button.dataset.choice);
    piece.style.setProperty('--yy',(Number(button.dataset.choice)-1)*34+'px')
  };
  piece.addEventListener('focusin',e=>select(e.target.closest('[data-choice]')));
  piece.addEventListener('pointermove',e=>{
    const b=e.target.closest('[data-choice]');
    if(!b||e.pointerType==='touch')return;
    const rect=piece.getBoundingClientRect();
    if(piece.dataset.active!==b.dataset.choice)select(b);
    piece.style.setProperty('--xx',(e.clientX-rect.x)/rect.width*52-35+'px');
    piece.style.setProperty('--yy',Math.max(-53,Math.min(53,((e.clientY-rect.y)/rect.height-.5)*154))+'px')
  })
 }
 if(piece?.hasAttribute('data-drag')||piece?.hasAttribute('data-scrub')){
  const amount=Number(piece.dataset.drag)||0,period=Number(piece.dataset.scrub)*1000;
  const nudge=d=>{
   const turn=piece.querySelector('.cylinder')?.getAnimations?.()[0]?.effect?.getComputedTiming?.()?.progress||0;
   const from=piece.dataset.active!==undefined?Number(piece.dataset.active):piece.querySelector('.tracks12')?1:Math.round(turn*amount);
   choice(String((from+d+amount)%amount))
  };
  let base=null;
  const readTo=p=>{r.play(false);for(const a of stage.getAnimations({subtree:true}))a.currentTime=period*(period===7500?.025+.41*p:.07+.64*p)};
  piece.style.touchAction='pan-y';
  piece.onpointerdown=e=>{swiped=false;if(e.target.closest('button')&&!piece.querySelector('.tracks12'))return;base=e.clientX;if(!e.target.closest('button'))piece.setPointerCapture(e.pointerId)};
  piece.onpointermove=e=>{
    if(base===null)return;
    const x=e.clientX-base;
    if(Math.abs(x)>6&&!swiped){swiped=true;piece.setPointerCapture(e.pointerId)}
    if(swiped&&!amount){const b=piece.getBoundingClientRect();readTo(Math.min(1,Math.max(0,(e.clientX-b.x)/b.width)))}
  };
  piece.onpointerup=e=>{if(amount&&base!==null&&swiped)nudge(e.clientX<base?1:-1);base=null};
  piece.onpointercancel=()=>{base=null;swiped=false};
  let step=0;stage.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();const dir=e.key==='ArrowLeft'?-1:1;
   if(amount)nudge(dir);
   else {step=Math.max(0,Math.min(10,step+dir));readTo(step/10)}
  })
 }
 stage.onclick=e=>{
  if(swiped){swiped=false;return}
  if(spot&&!e.target.closest('button')&&spot.hasAttribute('data-follow'))return;
  const b=e.target.closest('button');
  if(!b){
   r.reset();return
  }
  if(b.hasAttribute('data-choice')){
   choice(b.dataset.choice);
   const read=piece.querySelector('[data-readout]');if(read&&b.dataset.name)read.textContent=b.dataset.name;
  }else if(b.hasAttribute('data-favorite')){
   const liked=b.getAttribute('aria-pressed')!=='true';
   b.setAttribute('aria-pressed',String(liked));piece.dataset.favorite=String(liked)
  }else if(b.hasAttribute('data-flip')){const showing=piece.dataset.active==='1'||(!piece.hasAttribute('data-active')&&((b.matches('.playbill')&&b.getBoundingClientRect().width&&parseFloat(getComputedStyle(b).clipPath.split('(')[1])<36)||(b.matches('.flavors')&&parseFloat(getComputedStyle(b.querySelector('.lime')).maskSize)>150)));choice(showing?'0':'1');b.setAttribute('aria-pressed',String(piece.dataset.active==='1'))}
 };
 const slider=piece?.querySelector('[data-slide]');
 if(slider){
  slider.onclick=e=>e.stopPropagation();
  const move=finished=>{
   const position=finished?(+slider.value>=90?100:0):+slider.value;
   choice(finished?(position===100?'1':'0'):'drag');
   slider.value=String(position);piece.style.setProperty('--slide',position);
   slider.setAttribute('aria-valuetext',position===100?'Envío confirmado':position+'%');
  };
  slider.oninput=()=>move(false);slider.onchange=()=>move(true);
  slider.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();slider.value=100;move(true)}};
 }
 const hold=piece?.querySelector('[data-hold]');
 if(hold){
  const label=hold.firstElementChild||hold;
  const begin=()=>{clearTimeout(holdTimer);choice('run');label.textContent='Mantén para borrar';holdTimer=setTimeout(()=>{choice('done');label.textContent='Borrado de ejemplo'},1200)};
  const cancel=()=>{clearTimeout(holdTimer);if(piece.dataset.active!=='done')choice('idle')};
  hold.onpointerdown=begin;hold.onpointerleave=hold.onpointercancel=hold.onpointerup=hold.onblur=cancel;
  hold.onkeydown=e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter'))begin()};hold.onkeyup=cancel;
 }
 stage.onkeydown=e=>{if(e.target!==stage)return;if(e.key==='Enter')r.reset();else if(e.key===' '){e.preventDefault();r.play(!r.running)}};
 const reset=r.reset;r.reset=()=>{restore();reset()};
 q.onchange=()=>r.play(!q.matches);return r
}
function cssDocument(id,speed,color,embedded){
 const d=webFx[id],title=methods[id].title;
 return '<!doctype html>\n<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+title+'</title>\n<style>body{margin:0;background:#121212;display:grid;place-items:center;min-height:100dvh}.box{width:min(100vw,166.6667dvh);aspect-ratio:5/3;overflow:hidden}.scene{cursor:pointer;outline-offset:-4px}'+motionStyle(id,color||d.color,true)+'</style></head>\n<body><main class="box"><div class="scene" tabindex="0" role="group" aria-label="'+title+'. Pulsa espacio para pausar o Intro para reiniciar.">'+d.markup+'</div></main>\n<script>\n'+managedMotion.toString()+'\n'+runCSS.toString()+'\nconst vista=runCSS(document.querySelector(".scene"),'+Number(speed)+(embedded?',v=>parent.postMessage({running:v},"*")':'')+');\n'+(embedded?'addEventListener("message",e=>{if(e.source!==parent)return;const v=e.data;if(typeof v==="number")vista.rate(v);else if(v?.ink)vista.ink=v.ink;else if(v?.reset)vista.reset();else if(typeof v?.seek==="number")vista.seek?.(v.seek,v.start);else if(typeof v?.play==="boolean")vista.play(v.play)});':'')+(embedded&&d.story?'\nconst pan=document.querySelector(".first"),movie=pan.getAnimations()[0];if(movie){const ms=movie.effect.getTiming().duration;let last=-1;setInterval(()=>{if(!vista.running||document.hidden)return;const t=(movie.currentTime%ms)/ms;const n=Math.round(Math.max(0,Math.min(1,t<.8?(t-.32)/.24:(1-t)/.2))*100);if(n!==last){last=n;parent.postMessage({progress:n},"*")}},76)}':'')+'\n</script></body></html>'
}


for(const [id,,,,,color,chunk] of fichas)if(chunk)webFx[id]={color,chunk,preset:!canvasPacks.includes(chunk)};
fichas.length=0;
"use strict";
const siteIds=[],blockIds=[],storyOptions=Object.create(null);
const stylesByName={parallax:'Paralaje',slide:'Desplazamiento lateral',unveil:'Revelado',zoom:'Acercamiento',tilt:'Giro 3D',rise:'Subida suave'};
const recipes={
 parallax:['Mueve el fondo al 35 % de la velocidad del contenido.','Deja que la sección siguiente suba desde abajo y cubra la portada.','Vincula el avance a ScrollTrigger con scrub y conserva el recorrido al subir.'],
 slide:['Coloca las dos vistas en un contenedor sin desborde horizontal.','Desplaza la vista actual un tercio de su ancho mientras entra la segunda.','Usa la misma línea de tiempo al volver hacia atrás.'],
 unveil:['Mantén la composición anterior visible debajo.','Revela la siguiente sección desde un borde con clip-path e inset.','Retrasa el texto una décima de segundo después de abrir la máscara.'],
 zoom:['Fija el origen de escala sobre el motivo de la foto.','Acerca la imagen hasta 1,16 veces su tamaño inicial.','Cruza las opacidades y estabiliza la siguiente sección a escala natural.'],
 tilt:['Da perspectiva al contenedor y fija el eje de cada panel en su borde.','Gira la primera vista sobre Y y trae la segunda desde el ángulo opuesto.','Suaviza la llegada al plano frontal y elimina el giro en pantallas pequeñas.'],
 rise:['Alinea el contenido en su posición final antes de animar.','Eleva los bloques desde 32 píxeles por debajo y cambia su opacidad.','Escalona los elementos con 0,09 s de diferencia siguiendo el orden de lectura.']
};
Object.assign(categories,{site:'Sitio web',section:'Sección'});
Object.assign(sources,{gsap:['GSAP · ScrollTrigger','https://gsap.com/docs/v3/Plugins/ScrollTrigger/'],smoother:['GSAP · ScrollSmoother','https://gsap.com/docs/v3/Plugins/ScrollSmoother/']});
const photoURL='proyectos.webp';
const storyPhoto=k=>'<div class="photo" style="--px:'+([.53,50,99.47][k%3])+'%;--py:'+([.53,50,99.47][Math.floor(k/3)])+'%"></div>';
const panelStyleWeb=`
.pan{position:absolute;inset:0;overflow:hidden;isolation:isolate;transform-origin:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--paper,#121212);color:var(--fg,#fff)}
.pan *{box-sizing:border-box}.pan h1,.pan h2,.pan p,.pan h3{margin:0}.pan span,.pan b,.pan strong{display:block}.pan h1,.pan h2,.pan h3{line-height:.96;letter-spacing:-.061em;font-weight:550;text-wrap:balance}
.pan h1{font-size:72px}.pan h2{font-size:45px}.pan h3{font-size:28px}.pan p{font:400 16px/1.4 Arial;letter-spacing:-.02em}.pan small{font:500 12px/1.2 Arial;letter-spacing:.025em}.pan .mini{font:500 11px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase}
.photo,.photo:before,.shade{position:absolute;inset:0}.photo{overflow:hidden;container-type:size;background:#313133}
.photo:before{content:"";background-image:var(--image);background-size:306% 306%;background-position:var(--px) var(--py);background-repeat:no-repeat;transform:scale(1.04);animation:drift 8s ease-in-out infinite alternate}
@supports(width:1cqw){.photo:before{inset:auto;left:50%;top:50%;width:max(100cqw,150cqh);height:max(100cqh,66.667cqw);translate:-50% -50%}}
@keyframes drift{0%{transform:scale(1.01)}100%{transform:scale(1.13)}}
.shade{background:linear-gradient(#0004,transparent 39%,#0002 67%,#0008)}
.pan .serif{font-family:Georgia,'Times New Roman',serif;font-weight:400;letter-spacing:-.065em}
.pan .italic{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400}
.pan .pill{display:inline-flex;align-items:center;font:550 13px Arial;letter-spacing:-.018em;padding:9px 15px;border:1px solid currentColor;border-radius:35px;width:max-content}
.pan .filled{background:var(--ink);color:#121212;border:0}
.pan .nav,.pan .base{position:absolute;display:flex;align-items:center;justify-content:space-between;gap:16px;left:26px;right:26px;z-index:5;letter-spacing:-.01em}
.pan .nav{top:20px}.pan .base{bottom:22px}.pan .nav b{font-size:20px;letter-spacing:-.055em;margin-right:auto;white-space:nowrap}
.burger{width:22px;height:8px;border-block:1.5px solid currentColor}.pan .burger{border-top-color:var(--ink)}
.pan .cl{display:flex;align-items:center;justify-content:space-between}.pan .stack{display:flex;flex-direction:column;gap:14px}
.pan .central{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.pan .side{position:absolute;left:29px;width:239px;top:85px}
.pan .bar{width:92px;height:2px;background:#ffffff55;overflow:hidden}.pan .bar:before{content:"";display:block;height:100%;background:var(--ink);width:48%;animation:reading 2.4s ease-in-out infinite alternate}
@keyframes reading{to{transform:translateX(112%)}}
.pan .lift{animation:lift 3.8s ease-in-out infinite alternate}@keyframes lift{to{transform:translateY(-10px)}}
.pan .swivel{animation:spin 14s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.pan .tidy{position:absolute;inset:27px}.pan .accent{color:var(--ink)}
.pan .heroTitle{font-size:78px;line-height:.92}.pan .foot{position:absolute;bottom:24px;left:27px;right:27px}
.pan .rule{border-top:1px solid #8887;padding:13px 0}
.pan .cover{position:absolute;inset:0}
.pan .round{border-radius:17px;overflow:hidden}
.pan .kicker:before{display:inline-block;content:"";width:8px;height:8px;border-radius:50%;background:var(--ink);box-shadow:inset 0 0 0 1px #0001;margin-right:8px}.pan .kicker{font:500 13px/1.2 monospace;text-transform:uppercase;letter-spacing:.045em}
.pan .outline{border:1px solid #ffffff61}
.pan .big{font-weight:700;letter-spacing:-.075em}
`;
function chosenMotion(id){return storyOptions[id]?.motion||webFx[id].motion}
function storyStyle(id,motion,asset){
 const d=webFx[id],screens={
 parallax:['transform:translateY(-19%) scale(1.05)','transform:translateY(101%)'],
 slide:['transform:translateX(-36%)','transform:translateX(101%)'],
 unveil:['transform:scale(1.07)','clip-path:inset(0 100% 0 0)'],
 zoom:['transform:scale(1.16);opacity:0','transform:scale(.81);opacity:0'],
 tilt:['transform:perspective(900px) rotateY(-67deg) scale(.8);opacity:0','transform:perspective(900px) rotateY(65deg) scale(.82);opacity:0'],
 rise:['transform:translateY(-32px);opacity:0','transform:translateY(32px);opacity:0']
 },[old,enter]=screens[motion]||screens.rise;
 const normal='transform:none;opacity:1;'+(motion==='unveil'?'clip-path:inset(0 0 0 0);':'');
 return panelStyleWeb+d.extras+'\n.scene{--image:url("'+asset+'");--time:'+d.duration+'s;perspective:none;background:'+d.background+'} .pan{--paper:'+d.background+';animation:pageOld var(--time) cubic-bezier(.62,0,.25,1) infinite both}.pan.second{animation-name:pageNew} .pan.first{transform-origin:0% 50%}.pan.second{transform-origin:100% 50%}.pan.second .enter{animation:enterNext var(--time) ease-out infinite both} .pan.first .enter{animation:enterFirst var(--time) ease-out infinite both}'+
 '@keyframes pageOld{0%,34%,100%{'+normal+'visibility:visible}53%,80%{'+old+';visibility:hidden}}@keyframes pageNew{0%,34%,100%{'+enter+';visibility:hidden}53%,80%{'+normal+'visibility:visible}}'+
 '@keyframes enterNext{0%,44%,99%,100%{opacity:0;transform:translateY(24px)}55%,81%{opacity:1;transform:none}}@keyframes enterFirst{0%{transform:translateY(19px);opacity:.2}11%,39%{transform:none;opacity:1}60%,84%{transform:translateY(-20px);opacity:0}100%{transform:translateY(19px);opacity:.2}}'
}
function registerStory(id,cat,name,sub,motion,accent,bg,goal,first,second,extra='',keywords=''){
 const site=cat==='site';
 if(!(site?siteIds:blockIds).includes(id))(site?siteIds:blockIds).push(id);
 const body='<div class="pan first">'+first+'</div><div class="pan second">'+second+'</div>';
 cssMotion(id,cat,name,accent,sub+' '+keywords+' '+goal+' GSAP ScrollTrigger scroll suave landing web '+(site?'página sitio completo':'sección módulo componente'),goal,recipes[motion].join('~'),sub+'. '+goal,bg,body,'','0%,100%{opacity:1}',8);
 const d=webFx[id];Object.assign(d,{story:true,motion,sub,extras:extra,duration:(site?7.6:6)+((site?siteIds:blockIds).length*3%7)*.2});
 methods[id].ref=motion==='parallax'?'smoother':'gsap';
 scenes[id].tip='Pulsa la vista para repetir. Arrastra «Recorrer» para ver la transición paso a paso.';
}
const broadGroups={all:'Destacados',sites:'Sitios',blocks:'Secciones',fx:'Efectos'};
const broadPath={sites:'sitios',blocks:'secciones',fx:'efectos'};
function webGroup(id){
 const k=methods[id].category;
 if(k==='site')return 'sites';
 if(['section','labBlock','hero','scrolly','galleryFx','shopFx'].includes(k))return 'blocks';
 return 'fx'
}
function broadLabel(id){
 const m=methods[id],d=webFx[id];
 if(!d)return categories[m.category];if(id==='carga9')return 'Dashboard';if(id.startsWith('cristal'))return 'Cristal';
 return d.story?d.sub:categories[m.category];
}
function basicFilters(){
 const web=state.page==='web',subset=web?broadGroups:{all:'Todos',uiGroup:'Interfaz',uxGroup:'Experiencia'};
 const legacy=web&&state.cat!=='all'&&!Object.hasOwn(broadGroups,state.cat);
 const k=legacy?(state.cat==='all'?'all':state.cat==='fresh'?'fresh':state.cat):state.cat;
 const items=legacy?{[k]:k==='all'?'Resultados':k==='fresh'?'Nuevos':categories[k],...subset}:subset;
 filters.innerHTML=Object.entries(items).map(([key,value])=>'<button data-cat="'+key+'" aria-pressed="'+(key===state.cat)+'">'+value+'</button>').join('');
}
function webPlayTitle(id){const d=webFx[id];return d.story?stylesByName[chosenMotion(id)]:(d.css||d.preset)?'CSS':'Canvas'}
function applyStoryChoice(id,key,val){
 const o=storyOptions[id]||(storyOptions[id]={});o[key]=val;
 if(key==='motion'){
  const styleBox=$('.notes .motionNote');if(styleBox){styleBox.textContent=stylesByName[val];$('.notes .lead').textContent=storyLead(id)}
  $$('.notes ol li').forEach((li,i)=>li.textContent=steps9(id)[i]);
  for(const [el,player] of [...players])if(el.dataset.art===id){
    const tag=el.closest('.card')?.querySelector('[data-kind]');if(tag)tag.textContent=stylesByName[val];
    player.dispose?.();players.delete(el);el.shadowRoot?.replaceChildren();paint(el);players.get(el)?.pause?.()
  }
 }
}
function storyInfo(id){
 const d=webFx[id];
 if(!d?.story)return '';
 const labels=storyLabels(id);
 return '<h3>Recorrido</h3><p class="storyTrail"><span>'+html(labels[0])+'</span><span>'+html(labels[1])+'</span></p>'
}
const imagesData={},imagesLoading={};
function assetFile(id){if(id==='filterChip'||id==='wire')return 'autor12.webp';if(scenes[id]?.css?.includes('casos13.webp'))return 'casos13.webp';return webFx[id]?.asset||(webFx[id]?.story?photoURL:'')}
function fileImage(id,inline){
 const source=assetFile(id);
 return inline&&imagesData[source]||(typeof document==='undefined'?source:new URL(source,document.baseURI).href)
}
function loadPhotos(name=photoURL){
 if(!imagesLoading[name]){
  imagesLoading[name]=fetch(name,{cache:'force-cache'}).then(r=>{
   if(!r.ok)throw Error('Imagen no disponible');
   return r.blob()
  }).then(b=>new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onload=()=>{imagesData[name]=reader.result;resolve(reader.result)};
   reader.onerror=reject;reader.readAsDataURL(b)
  })).catch(()=>{delete imagesLoading[name];return ''})
 }
 return imagesLoading[name]
}
function assignPreview(frame,id,value){
 const run=()=>{if(frame.isConnected)frame.srcdoc=previewDoc(id,value)};
 const file=assetFile(id);if(file&&!imagesData[file])loadPhotos(file).then(run);else run()
}
function motionPick(id){
 return '<label class="motionPick"><span>Movimiento</span><select aria-label="Movimiento" id="styleChoice">'+Object.entries(stylesByName).map(([k,n])=>'<option value="'+k+'" '+(k===chosenMotion(id)?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'
}
function configureStory(id,iframe){
 const d=webFx[id];if(!d?.story)return;
 const scr=document.createElement('div');scr.className='timelineCtrl';
 scr.innerHTML='<label for="timelineSeek">Recorrer</label><input id="timelineSeek" type="range" min="0" max="100" value="0" aria-label="Recorrer la animación"><span>Final</span>';
 $('.controlLine').before(scr);
 const track=$('input',scr);
 track.oninput=()=>{iframe.contentWindow.postMessage({seek:+track.value/100},'*')};
 iframe.addEventListener('load',()=>{track.value='0'});
 $('#styleChoice').onchange=e=>{
  applyStoryChoice(id,'motion',e.target.value);
  drawPlay(true);
  $('#styleChoice').focus({preventScroll:true});
 };
}


siteIds.push(...["folioLab","corteLab","cumbre","taza","galeriaCompra","nodoLab","aeroLab","cintaLab","irisLab","clubFlor","boletinSur","auricular","senda","pulso","formaCasa","onda","petalo","brava","arcilla","savia","dunaWeb","estudio","indice","archivo","altitudAutor","especimenAutor","orbitaAutor","tableroAutor","cocinaAutor","prado9","ritual9","carmesi9","hola9","origami9","nigiri9","pigmento9","levante9","eje9","cueva9","rally9","abismo9","retina9","meridiano9","tension9","zumo9","plinto9","atol9","lila9","mirador9","vuelta9","marco9"]);blockIds.push(...["menuSitio","portadaSitio","galeriaSitio","antesSitio","productoSitio","valoresSitio","sobreSitio","planesSitio","resenasSitio","faqSitio","ctaSitio","footerSitio"]);
for(const [id,[motion,sub]] of Object.entries({...baseStories,...story9}))Object.assign(webFx[id],{motion,sub,preset:true,story:true});
"use strict";
const motionSources=[
 ['GSAP','Controla el ritmo de varias animaciones y vincula la escena al scroll.','greensock/GSAP','','https://gsap.com/docs/v3/','JavaScript · ScrollTrigger'],
 ['Lenis','Suaviza el desplazamiento y sincroniza su avance con GSAP.','darkroomengineering/lenis','','https://github.com/darkroomengineering/lenis#readme','JavaScript · Scroll'],
 ['AffectUI','Consulta patrones de movimiento para diseñar interacciones.','flohoeller/affectui','','https://github.com/flohoeller/affectui#readme','Componentes · UI'],
 ['Motion Design Skill','Principios prácticos para describir y evaluar el movimiento.','LottieFiles/motion-design-skill','','https://github.com/LottieFiles/motion-design-skill#readme','Diseño · LottieFiles'],
 ['Remotion','Crea videos a partir de composiciones y fotogramas de React.','remotion-dev/remotion','','https://www.remotion.dev/docs/','React · Video'],
 ['Motion','Componentes que animan la entrada y la salida al cambiar de vista.','motiondivision/motion','main','LICENSE.md','React · JavaScript'],
 ['Animate.css','Animaciones de entrada, salida y énfasis con clases CSS.','animate-css/animate.css','main','LICENSE','CSS'],
 ['Three.js','Geometría, materiales y cámaras para escenas 3D.','mrdoob/three.js','dev','LICENSE','3D · WebGL'],
 ['Anime.js','Secuencias, líneas de tiempo y animación de vectores.','juliangarnier/anime','master','LICENSE.md','JavaScript · SVG'],
 ['VanillaTilt','Inclinación en perspectiva y reflejos que siguen al puntero.','micku7zu/vanilla-tilt.js','master','LICENSE','JavaScript · 3D'],
 ['React Bits','Ejemplos interactivos de texto, fondos y componentes.','DavidHDev/react-bits','main','LICENSE.md','React']
];
const stateChunks=new Map();
function ready(id){return !webFx[id]?!!scenes[id]:!!(webFx[id].draw||webFx[id].css)}
function acquire(id){
 if(ready(id))return Promise.resolve();
 return acquireChunk(webFx[id]?.chunk||'general')
}
function acquireChunk(name){
 if(!stateChunks.has(name)){
 const bundle=new Promise((resolve,reject)=>{
   let s=document.createElement('script');
   s.onload=()=>{s.remove();resolve()};
   s.onerror=()=>{s.remove();stateChunks.delete(name);reject(new Error(name))};
   s.src=files[name];document.head.append(s)
 });
 stateChunks.set(name,bundle)
 }
 return stateChunks.get(name)
}
function needs(id,next){
 if(ready(id))return false;
 acquire(id).then(next,()=>notice('No se pudo cargar el ejemplo. Vuelve a tocar para reintentar.'));return true
}
function shareText(id){
 const key=methods[id].ref;
 let text=title(id)+' · Trama · '+linkFor(id);
 if(originals[id])text+='\nInspiración · Motion In · '+displayName(originals[id])+' · '+motionLink(id);
 if(key&&key!=='motionIn'&&sources[key])text+='\nReferencia · '+sources[key].join(' · ');
 if(awardList[id])text+='\n'+awardList[id].name+' · '+awardCaption(awardList[id])+' · '+awardList[id].url;
 return text
}
function linkFor(id){return location.origin+location.pathname+'#metodo/'+id}
function snippet(id){
 const s=sourceCode(id,currentValue);
 return '<!-- '+shareText(id)+' -->\n<iframe title="'+html(title(id))+'" loading="lazy" sandbox="allow-scripts" width="600" height="360" style="width:100%;height:auto;aspect-ratio:5/3;display:block;border:0" srcdoc="'+html(s)+'"></iframe>';
}
function showSources(repos=false){
 info.innerHTML=libraryHub(repos);
 if(repos==='kit'){
  const box=$('.kit9',info);
  acquireChunk('integrar9').then(()=>{if(box.isConnected)montarKit9(box)}).catch(()=>{box.innerHTML='<button class="tButton" data-hub="kit">Volver a cargar</button>'})
 }
 if(!info.open)info.showModal();info.scrollTop=0
}
function focusActive(){
 const el=filters.querySelector('[aria-pressed=true]');
 if(el&&filters.scrollWidth>filters.clientWidth){
  if(state.cat==='all'||state.cat==='fresh')filters.scrollLeft=0;
  else filters.scrollLeft+=el.getBoundingClientRect().left-filters.getBoundingClientRect().left-10
 }
}
function selectTopic(k){
 state.cat=k;state.sort='featured';
 if(state.page==='web'){
  const route=k==='all'?'#web':'#web/'+(k==='fresh'?'nuevos':broadPath[k]||motionUrls[k]);
  if(location.hash!==route)history.pushState(null,'',route);
  if(state.sort==='new')state.sort='featured';
  state.query='';q.value='';window.scrollTo(0,0)
 }
 render();focusActive()
}
let showing=[],drawn=0,showStats=false;
const moreBtn=document.querySelector('#loadMore');
function addGroup(){
 if(drawn>=showing.length)return;
 const last=drawn;drawn=Math.min(showing.length,drawn+18);
 grid.insertAdjacentHTML('beforeend',showing.slice(last,drawn).map(id=>galleryCard(id,showStats)).join(''));
 bindGallery(last);
 moreBtn.hidden=drawn>=showing.length
}
moreBtn.onclick=addGroup;
new IntersectionObserver(list=>{if(list[0].isIntersecting&&!moreBtn.hidden)addGroup()},{rootMargin:'580px 0px'}).observe(moreBtn);
// Se conserva la transición principal. En las miniaturas ligeras se evitan
// los acercamientos secundarios de las fotos y las capas de sombra.
const quietCSS='.scene[data-still],.scene[data-still] *,.scene[data-still] *:before,.scene[data-still] *:after{animation-play-state:paused!important}:host([data-eco]) .photo:before{animation:none!important}:host([data-eco]) .leaf,:host([data-eco]) .obra,:host([data-eco]) .cel{box-shadow:none!important}:host([data-eco]) .foto:before{will-change:auto}';
function cssPreview(el,shadow,id){
 el.toggleAttribute('data-eco',lightMode);
 const f=webFx[id];shadow.innerHTML='<style>'+motionStyle(id,colors[id]||f.color)+quietCSS+'</style><div class="scene">'+f.markup+'</div>';
 const w=el.clientWidth;sizeArt(el,w,el.clientHeight);resizer.observe(el);
 const stage=shadow.querySelector('.scene');
 // Las animaciones CSS se reproducen en el navegador. Agruparlas evita
 // escribir la hora de todas las animaciones al desplazar la galería.
 let active=true;
 function control(v){
   if(v===active)return;
   active=v;stage.toggleAttribute('data-still',!v)
 }
 function replay(){
  control(true);if(stage.getAnimations)for(const a of stage.getAnimations({subtree:true})){a.currentTime=0}
 }
 if(paused||document.hidden||document.querySelector('dialog[open]'))control(false);
 if((f.story||paused)&&stage.getAnimations){
  const at=paused?1100:480+((siteIds.indexOf(id)+blockIds.indexOf(id)+1)*5%9)*178;
  for(const a of stage.getAnimations({subtree:true}))a.currentTime=at
 }
 const r={reset:replay,play:control,dispose(){},set ink(v){stage.style.setProperty('--ink',v)}};
 return {native:true,replay:r.reset,pause:()=>r.play(false),resume:()=>r.play(true),dispose:r.dispose,set ink(ink){r.ink=ink}}
}
function allowMotion(el,p){
 if(el===playingInline||!onScreen.has(el)||document.hidden||document.querySelector('dialog[open]')||paused&&el!==pinned)p.pause?.();
 else p.resume?.()
}
function syncMotion(){for(const [el,p] of players)allowMotion(el,p);wake()}
window.presentacion?.then(syncMotion);
const modalsWatch=new MutationObserver(syncMotion);
document.querySelectorAll('dialog').forEach(d=>modalsWatch.observe(d,{attributes:true,attributeFilter:['open']}));


'use strict';
const premios=[["tableroAutor","Lando Norris",2025,"Deporte","Telemetría editorial","Combina un dorsal de escala exagerada con una franja de resultados. Mueve las cifras en dirección contraria a la imagen para transmitir velocidad.","lando-norris"],
["altitudAutor","Mammut Expedition Baikal",2020,"Narrativa","Crónica de expedición","Ancla la foto de fondo y dibuja la ruta conforme avanza el relato. Sitúa la cota al lado de la línea y adelanta el siguiente capítulo antes de salir.","mammut-expedition-baikal"],
["especimenAutor","Pangram Pangram Foundry",2021,"Tipografía","Espécimen variable","Empieza con una palabra que llene todo el ancho. La misma letra sirve de ancla al cambiar hacia la tabla de glifos y la muestra de pesos.","pangram-pangram-foundry"],
["orbitaAutor","Opal Tadpole",2024,"Producto","Presentación de producto","Acerca el producto desde su punto de giro y congela el movimiento al mostrar las cotas. La etiqueta debe aparecer después de que se asiente la pieza.","opal-tadpole"],
["umbralAutor","KPR",2022,"Interacción","Pulsación prolongada","Usa el mismo valor de progreso para el indicador y el radio del portal. Permite invertirlo en cualquier punto y deja un enlace para saltar la animación.","kpr"],
["espejoAutor","Dark: Official Netflix Guide",2020,"Narrativa","Eje de simetría","Duplica una sola imagen y refleja una mitad en el eje que sigue al cursor. La tipografía permanece fija mientras cambian las dos caras del encuadre.","dark-official-netflix-guide"],
["burbujas","Mana Yerba Mate",2023,"Producto","Transición por fusión","Expande varias formas hasta cubrir el corte entre dos sabores. Conserva un color común antes de separar las formas y descubrir la segunda ficha.","mana-yerba-mate"],
["ingredientes","Umami Land",2021,"Producto","Recorrido gastronómico","Convierte cada ingrediente en una etapa. Respeta el orden de montaje y alinea los centros para que se entienda el plato al recomponerlo.","umami-land"],
["pieMenu","Chungi Folio",2021,"Interacción","Índice con vista previa","Vincula cada enlace con una miniatura en un espacio reservado. Usa el foco y el toque además del gesto de pasar el puntero.","chungi-folio"],
["pieSello","Synchronized studio",2020,"Tipografía","Firma de estudio","Haz que el cierre de la página funcione como pieza de identidad. Gira el texto circular alrededor de un enlace de contacto bien separado.","synchronized-studio"],
["wipeFan","MA",2019,"Interacción","Cambio de color por capas","Cubre la escena con láminas de la misma familia cromática. Sustituye el contenido solo cuando la última lámina tape la imagen anterior.","ma"],
["folioLab","The Cool Club x FWA",2019,"Producto","Colección de cartas","Orienta la baraja en perspectiva y aumenta el espacio alrededor de la carta elegida. Haz que la vista de detalle nazca de su propio rectángulo.","the-cool-club-x-fwa"],
["historiaWeb","Immersive Garden",2025,"Narrativa","Índice cronológico","Conecta la fecha activa con la imagen y la posición del lector. Al saltar varios años, actualiza el destino sin reproducir las escalas intermedias.","immersive-garden-website","SOTD"],
["vuelo","The Power of Storytelling",2026,"3D","Viaje por planos","Distribuye los contenidos en planos cercanos y lejanos. Desplaza la cámara hacia el centro y conserva una salida visible.","the-power-of-storytelling/49404","WOTD"],
["corteLab","The Spark",2025,"Narrativa","Montaje cinematográfico","Relaciona el recorrido con una línea de tiempo. Alterna un plano general con un detalle y usa el mismo acento para señalar dónde está el lector.","the-spark/48435","WOTD"],
["pinArticle","Inkwell",2025,"Narrativa","Lectura por capítulos","Fija la imagen dentro de su sección y cambia la explicación al cruzar cada capítulo. Libera el bloque al terminar el último.","inkwell/47447","WOTD"],
["vivo","emblematica agency",2026,"Tipografía","Manifiesto cinético","Intercala imágenes dentro del titular. Fija la altura de las líneas para que las entradas y salidas no desplacen el texto siguiente.","emblematica-agency/50704","WOTD"],
["maquina","Looking for D. V.",2026,"Interacción","Selección de proyectos","Sincroniza el índice de proyectos y la vista previa. La pieza activa debe destacarse con una señal de posición además del color.","looking-for-d-v/50883","WOTD"],
["typeFold","The Fold",2026,"Tipografía","Papel y pliegues","Corta la palabra por la línea base y enfrenta dos planos con un eje compartido. Cierra las caras al mismo tiempo para evitar huecos.","the-fold/50839","WOTD"],
["typeBeat","1367 Studio",2026,"Tipografía","Ritmo tipográfico","Cambia el ancho o el peso por grupos y conserva un borde alineado. Usa el desplazamiento para marcar el ritmo entre frases.","1367-studio/50191","WOTD"],
["cromoPortada","LITESHOP2",2026,"Producto","Dirección de arte","Alterna fotografías con cambios tipográficos. Conserva una zona de lectura tranquila y un único movimiento dominante en cada etapa.","liteshop2/48831","WOTD"]];

const yearRoll='https://www.awwwards.com/websites/sites_of_the_year/';
const awardList=Object.fromEntries(premios.map(([id,name,year,kind,style,note,slug,type='SOTY'])=>[id,{name,year,kind,style,note,type,url:!slug?yearRoll:type==='WOTD'?'https://www.cssdesignawards.com/sites/'+slug+'/':'https://www.awwwards.com/sites/'+slug}]));
let awardMode='';
const awardCaption=e=>(e.type==='WOTD'?'CSS Design Awards':'Awwwards')+' · '+({WOTD:'Website of the Day',SOTY:'Site of the Year',SOTD:'Site of the Day'})[e.type]+' '+e.year;
function extraCollections(){
 const ids=Object.keys(awardList);
 collections.premios=['Técnicas de sitios premiados','Ejemplos originales de Trama. En «Inspeccionar» puedes comparar la técnica con el sitio premiado y copiar el código.',ids];
 collections.scout=['Tool Scout','Dos demostraciones de Trama por cada herramienta de la lista de @toolfinds_daily. Puedes copiar el código sin instalar esas aplicaciones.',scoutOrder,'postTF'];
 for(const [id,e] of Object.entries(awardList))methods[id].terms+=' premios premiados awards awwwards '+e.style+' '+e.name+' '+e.kind+' '+e.year+' '+e.type;
 for(const id of scoutOrder){
   methods[id].terms+=' tool scout toolfinds daily efectos';
   reelCredits[id]=sources[scoutLinks[id]][0];
 }
}
function awardStrip(){
 return '<div class="awardBar" aria-label="Estilo de la referencia">'+['',...new Set(premios.map(e=>e[3]))].map(k=>'<button data-estilo="'+k+'" aria-pressed="'+(awardMode===k)+'">'+(k||'Todos')+'</button>').join('')+'</div>'
}
function awardInfo(id){
 const p=awardList[id];
 if(!p)return '';
 return '<aside class="awardNote"><span>Referencia · '+awardCaption(p)+'</span><h3>'+p.name+'</h3><p>'+p.note+'</p>'+openRepo(p.url,'Ver premio '+icon('link',14))+'</aside>'
}
function showTen(){
 return '<details class="directorio"><summary>Ver las 10 herramientas</summary><div class="reelLinks">'+scouts.map(([key,name])=>'<a href="#coleccion/'+key+'">'+name+'</a>').join('')+'</div></details>';
}


const alexKeys='inspora affectUI fondos footer iconly modulify libraries landdding motionIn boardui'.split(' ');
const alexRepos=["flohoeller/affectui","juliangarnier/anime","blender/blender","airbnb/lottie-web","konvajs/konva","motiondivision/motion","lume/lume","ManimCommunity/manim","mattdesl/gifenc","remotion-dev/skills","franciscop/ola","jonobr1/two.js","motion-canvas/motion-canvas","jeremyckahn/shifty","CreateJS/TweenJS"];
const motionIDs='muroVertical huecoFotos vidriera maquina typeLoupe tendedero geometria indiceRemolino pantallaAncha diafragma recortes laminas galCover irisLab mapWorld horizonZoom montaje hilosLuz vuelo galPeonza vivo pixelServicios cumbre esferaEstado liquida escritorio enSala auricular reticulas giroBanco scrollDeck terminalVerde silk mapaPixel spiralIndex pistaSalto pupitre boletinSur bolsaAscii clubFlor taza biblio movilGiro folioLab galFilm tarjetasFila galeriaCompra galColumn cintaLab train galSpread relief cardWake letterscape'.split(' ');
const motionNames='aperture moments boutique cabinet loupe morph amour dimension burst lens-bloom cutout emulsion frieze iris atlas reverie assembly filament fathom helix alive pixels nova isle fluid-gallery desk-95 pantheon benchmark formation revolver riffle console aurora overworld rotunda rooster-rush atelier spring cipher aster crema hardback marathon folio cinema-reel cardwall picasso-ecommerce portfolio-photographer stream-showcase momentum-slider drag-gallery membrane shape-trail liquid-type'.split(' ');
for(let i=motionIDs.length-1;i>=0;i--)if(!methods[motionIDs[i]]){motionIDs.splice(i,1);motionNames.splice(i,1)}
const originals=Object.fromEntries(motionIDs.map((key,i)=>[key,motionNames[i]]));
const displayName=slug=>slug.replaceAll('-',' ').replace(/\b[a-z]/g,c=>c.toUpperCase());
const motionLink=id=>'https://motionin.design/gallery/'+originals[id];
const alexIDs='vidriera pieSello taza iconoArco muroVertical rostroBot cumbre geometria vivo movilGiro huecoFotos cambioFoco giroBanco pulso irisColor reticulas durazno pieMenu imanes lagunaColor consolaAgente cargaReflejo hilosLuz auricular'.split(' ');
const newLibraries=[
 ['motionIn','Portafolios y tiendas','Explora una técnica por referencia. Abre la ficha para comparar el ejemplo de Trama con la pieza original.',motionIDs.join(' ')],
 ['affectUI','Interfaz para IA','Efectos para acompañar una espera, mostrar un resultado o presentar una acción.','durazno cambioFoco pisoLuz textoColor lineasFondo irisColor lagunaColor counterPop cargaReflejo inMask depthPass'],
 ['inspora','Dirección visual','Composición, identidad y movimiento para estudios creativos.','reticulas geometria diafragma vivo folioLab indice mapaMosaico'],
 ['fondos','Fondos animados','Prueba pliegues, anillos de luz y texturas en movimiento.','irisColor lagunaColor durazno pisoLuz lineasFondo moire silk polar puntosPuente'],
 ['footer','Pie de página','Prueba cierres con tipografía, menús ilustrados y llamadas a la acción.','pieSello pieMenu footerSitio ctaSitio'],
 ['iconly','Iconos','Trazo, reacción y cambios de estado de símbolos originales.','iconoArco morphIcon micBell micFab likePop'],
 ['modulify','Composición web','Combina portada, producto, precios y reserva en tu sitio.','auricular portadaSitio reticulas productoSitio planesSitio reservarWeb faqSitio'],
 ['landdding','Páginas de inicio','Portadas para una app, una editorial, una tienda y un viaje.','taza clubFlor boletinSur galeriaCompra cumbre auricular formaCasa irisLab']
];


function groupCredits(){
 const accent={vidriera:'motionIn',movilGiro:'motionIn',pieSello:'footer',pieMenu:'footer',cumbre:'motionIn',taza:'motionIn',iconoArco:'iconly',rostroBot:'libraries',imanes:'libraries',reticulas:'inspora',irisColor:'affectUI',cambioFoco:'affectUI'};
 for(const [id,k] of Object.entries(accent))if(methods[id])reelCredits[id]=sources[k][0];
 for(const id of motionIDs)methods[id].terms+=' '+displayName(originals[id])+' motionin';
 for(const id of alexIDs.filter(k=>methods[k]))methods[id].terms+=' alexpursue';
 collections.alex=['Selección de Alex','Diez recursos de diseño y movimiento. Prueba las adaptaciones de Trama o explora cada colección.',alexIDs.filter(k=>methods[k]),'postAlex'];
}
function sourceFor(id,key){
 const link=originals[id]?'<a class="source" target="_blank" rel="noopener noreferrer" href="'+motionLink(id)+'">'+icon('link',17)+'Motion In · '+displayName(originals[id])+'</a>':'';
 return (key==='motionIn'&&link?'':ref(key))+link
}
function relatedBar(group){
 if(group==='videos')return reelLinks();
 if(group==='premios')return awardStrip();
 if(group==='scout')return showTen();
 if(group==='alex')return '<details class="directorio"><summary>Ver las 10 bibliotecas</summary><div class="reelLinks">'+alexKeys.map(k=>'<a href="#coleccion/'+k+'">'+sources[k][0]+'</a>').join('')+'</div></details>';
 if(group==='motionIn')return '<details class="directorio"><summary>Índice de '+motionIDs.length+' referencias</summary><ol>'+motionIDs.map(id=>'<li><a href="#metodo/'+id+'">'+methods[id].title+'</a>'+openRepo(motionLink(id),displayName(originals[id])+' ↗')+'</li>').join('')+'</ol></details>';
 return ''
}
function repoLists(){
 const both=[...new Set([...alexRepos,...linksFromX])],repeated=both.filter(k=>linksFromX.includes(k)&&alexRepos.includes(k));
 const projects=both.map(k=>'<li>'+openRepo('https://github.com/'+k,k.replace('/tree/main/','/'))+'<small>'+(repeated.includes(k)?'Ambos':alexRepos.includes(k)?'Alex':'StopSlopAI')+'</small></li>').join('');
 return '<details class="fromX"><summary>'+both.length+' enlaces de GitHub compartidos en X</summary><p>15 de Alex y 19 de StopSlopAI. Los que coinciden aparecen una sola vez.</p>'+ref('gitAlex')+ref('postDeck')+'<ol>'+projects+'</ol></details>';
}

"use strict";
const reelIDs=['prado9','ritual9','carmesi9','manos9','carga9',...scoutOrder,...'vidriera pieSello cumbre rostroBot movilGiro reticulas iconoArco irisColor imanes folioLab biblio filamento cintaLab retrato clima galPeonza ingredientes puntosPuente corteLab avatares ondaFoto galSqueeze galope liquida mapaTermico antesSitio arcos nieve3D disparo mapaMosaico embudoGraf consolaAgente nodoLab'.split(' ')];
const librariesUI=[...scoutLibraries,...newLibraries,
 ['msites','Sitios y secciones','Portadas, efectos sobre fotos y composiciones de producto.','mapaMosaico aeroLab focosWeb ingredientes retrato galSqueeze liquida antesSitio productoSitio petalo formaCasa senda'],
 ['horizonx','Galerías y 3D','Carruseles en perspectiva, refracciones y escenas inmersivas.','cintaLab irisLab historiaWeb galPeonza astroRings cobalt depthTunnel fold galCover nucleus'],
 ['libraries','Efectos visuales','Fotos en movimiento, materiales líquidos y señales de voz.','rostroBot aiVoice direccionVoz imanes filamento aiPixels loaderOrbit ondaFoto metalLab burbujas breathLab waveLab boxLab scanLab'],
 ['bencho','Interacciones','Previsualización de música, gráficos y controles con respuesta inmediata.','mapaTermico viniloWeb capitulosWeb estadoWeb retener pistaRecorte matrizPanel velasPanel donaGraf nivelGraf counterPop privateSum claveVer segundaAccion facturaLista puntosClave estrellas ticket dotsLab matLab morphLab loaderOrbit votar dataRadar mapWorld'],
 ['boardui','Paneles','Métricas, automatizaciones y resultados por periodo.','embudoGraf flujoWeb barrasPanel dataBars dataArea dataTiles aiNodes'],
 ['beui','Componentes','Libros, carpetas y objetos que reaccionan al tacto.','biblio cajaArchivo likePop cantidadPaso esferaEstado particleText depthPass'],
 ['transitions','Cambios de estado','Transiciones entre vistas, texto y acciones confirmadas.','clima copyPulse txtStates sacudir brilloTexto confeti cambioPlan micBell micPay inMask'],
 ['arcui','Bloques','Perfiles, comparadores, rangos y accesos por correo.','checkoutDireccion9 reservarWeb desplegarAv rangoPanel magicLink antesSitio planesSitio'],
 ['kobra','Texturas e IA','Semitonos interactivos, firmas y respuestas de un asistente.','puntosPuente conexionWeb inputGone morphIcon dayCode firmar fichasEntrada pilaAvisos consolaAgente aiStream aiTokens'],
 ['evil','Gráficos','Series temporales, anillos y comparación de categorías.','arcos barrasPartes mixtoPanel dataHeat dataFlow dataRadar donaGraf']
];
const reelCredits={prado9:'@samanastudio',ritual9:'@samanastudio',carmesi9:'@samanastudio',manos9:'SPCTR. · @jelllysenpaaai',carga9:'@settigation',folioLab:'X · @stopslopai',corteLab:'X · VBASE',consolaAgente:'AffectUI',nodoLab:'Devalley',biblio:'beUI',avatares:'Arc UI',arcos:'Evil Charts',cintaLab:'HorizonX',mapaMosaico:'MotionSites',ondaFoto:'Libraries.dev',embudoGraf:'BoardUI',clima:'Transitions.dev',puntosPuente:'Kobra',mapaTermico:'Bencho'};
function studioCollections(){
 groupCredits();extraCollections();
 const names={ingredientes:'exploded food hero exploded view despiece',antesSitio:'before after hero slider image compare',liquida:'venom fluid distortion pixels displace',filamento:'filament light button',galPeonza:'spiral gallery',retrato:'particle portrait',galSqueeze:'image accordion',galope:'ascii animation horse',nieve3D:'3d parallax photo',disparo:'dither explosion',avatares:'customer galaxy',biblio:'3d bookshelf',puntosPuente:'halftone bridge',mapaTermico:'heatmap logo thermal'};
 for(const id of reelIDs.filter(k=>methods[k]))methods[id].terms+=' video '+(reelCredits[id]?'':'tiktok ')+(names[id]||'');
 collections.videos=['De los videos','Explora las versiones de Trama y abre «Inspeccionar» para ver el código y la referencia.',reelIDs.filter(k=>methods[k])];
 for(const [k,,desc,str] of librariesUI){
  const items=[...new Set(str.split(' '))].filter(k=>methods[k]);
  for(const id of items)methods[id].terms+=' '+sources[k][0]+' '+k+' libreria';
  collections[k]=[sources[k][0],desc+(k==='motionIn'?'':' Ejemplos de Trama inspirados en el catálogo.'),items,k]
 }
}
const linksFromX=["flohoeller/affectui","greensock/GSAP","openai/plugins/tree/main/plugins/remotion","openai/whisper","mrdoob/three.js","openai/skills/tree/main/skills/.curated/hatch-pet","LottieFiles/motion-design-skill","openai/codex","openai/plugins/tree/main/plugins/game-studio","motiondivision/motion","openai/openai-fm","openai/skills/tree/main/skills/.system/imagegen","remotion-dev/remotion","openai/plugins/tree/main/plugins/figma","openai/shap-e","openai/openai-sora-sample-app","openai/plugins","openai/skills/tree/main/skills/.curated/speech","openai/plugins/tree/main/plugins/hyperframes"];
const openRepo=(url,txt)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+txt+'</a>';
function libraryHub(repos=false){
 const kit=repos==='kit';
 const buttons='<nav class="variants" aria-label="Recursos"><button data-hub="libraries" aria-pressed="'+!repos+'">Bibliotecas</button><button data-hub="repos" aria-pressed="'+(repos===true)+'">GitHub</button><button data-hub="kit" aria-pressed="'+kit+'">Integrar</button></nav>';
 if(kit)return '<div class="dialogTop"><h2 id="aboutTitle">Recursos</h2><button class="iconBtn" data-dismiss aria-label="Cerrar" autofocus>'+icon('close')+'</button></div><div class="hub">'+buttons+'<section class="kit9">Preparando la vista previa…</section></div>';
 const cards=repos?motionSources.map(([name,intro,repo,branch,license,type])=>'<article><span>'+type+'</span><h3>'+name+'</h3><p>'+intro+'</p><div class="actions">'+openRepo('https://github.com/'+repo,icon('git',16)+'Repositorio')+openRepo(branch?'https://github.com/'+repo+'/blob/'+branch+'/'+license:license,branch?'Licencia':'Guía')+'</div></article>').join(''):
 librariesUI.map(([k,tag,desc])=>'<article><span>'+tag+'</span><h3>'+sources[k][0]+'</h3><p>'+desc+'</p><div class="actions"><a href="#coleccion/'+k+'">'+icon('play',14)+'Probar '+collections[k][2].length+'</a>'+openRepo(sources[k][1],'Catálogo '+icon('link',15))+'</div></article>').join('');
 const desc=repos?'Proyectos para integrar en tu web o estudiar cómo funcionan. Revisa los términos de cada proyecto antes de publicarlo.':'En «Inspeccionar → Código» puedes probar GSAP y Motion. Las escenas de dos vistas también incluyen Lenis. Los ejemplos son de Trama. Algunos catálogos externos incluyen recursos de pago.';
 const extra=repos?repoLists():'<div class="hubNav"><a href="#inspiracion">Inspiración</a><a href="#estilos">Estilos</a><a href="#inspiracion/sitios">Sitios de referencia</a><a href="#coleccion/samana">Samana</a><a href="#coleccion/cristal">Cristal</a><a href="#coleccion/scout">Tool Scout ↗</a><a href="#coleccion/videos">'+icon('play',14)+' De los videos</a><a href="#coleccion/alex">Lista de Alex '+icon('next',16)+'</a></div>';
 return '<div class="dialogTop"><h2 id="aboutTitle">Recursos</h2><button class="iconBtn" data-dismiss aria-label="Cerrar" autofocus>'+icon('close')+'</button></div><div class="hub">'+buttons+'<p>'+desc+'</p>'+extra+'<div>'+cards+'</div></div>'
}
function reelLinks(){
 return '<div class="reelLinks"><a href="#recursos">'+icon('layers',17)+' Bibliotecas</a><a href="#coleccion/samana">Samana</a><a href="#coleccion/cristal">Cristal</a><a href="#coleccion/scout">Tool Scout</a><a href="#coleccion/alex">Lista de Alex</a><a href="#coleccion/motionIn">Motion In</a></div><details class="directorio"><summary>Publicaciones originales</summary><div class="reelLinks">'+[['postSamana','TikTok · Samana'],['samana9','Samana Studio'],['postContact','TikTok · Manos'],['postRail','TikTok · Logística'],['postAlex','X · Alex'],['postTF','X · @toolfinds_daily'],['tiktokLiu','TikTok 1'],['tiktok2','TikTok 2'],['postDeck','X · Repos'],['postEdit','X · Editor']].map(([k,name])=>openRepo(sources[k][1],name+icon('link',14))).join('')+'</div></details>'
}

"use strict";
// La misma lista protege la web, las prácticas y las descargas. Comparar
// cada archivo con el paquete npm de la versión exacta antes de actualizar.
const integridadTrama=Object.freeze({
 "https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js": "sha384-3vCAhD+a3BOliP3QqjQINn6ZWiZxoqu0WFxX5ZQZgqekDZuSb1mJBrrLMmu94H8f",
 "https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js": "sha384-H2WL1iy/jKQQ7MTHU2hskZKNHTYWWD/KgKE1vCNnaWY8An2ESTh23KN/fTp8XS3j",
 "https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollSmoother.min.js": "sha384-/C2cDDwGB0jhhPHLe5DWCnoH9+EU9xX+NC+dk0kDNn6HwMNznOW3/ToIBgU+PCzg",
 "https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.min.js": "sha384-RQrdVij4tV17GVCNldm7ZbzebBRU7iihAQXwoA4F85FcNnzI8ONL7CQz4U/GWj1D",
 "https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.css": "sha384-kbvAmC9zTF/bItyokOLFBOFcefR5Q+Yk7b4uBaKl8HeG7r9tG+VK7QAvB5vdv1Pw",
 "https://cdn.jsdelivr.net/npm/motion@12.23.24/dist/motion.js": "sha384-nBgsjHMooWkZSws+BwZCIUfFVZTogsEqtZPFOlTYB/0EAQ2VEKdgw1WsP9A90HER"
});
function huellaTrama(url){
 if(!Object.prototype.hasOwnProperty.call(integridadTrama,url))throw Error('Biblioteca sin verificar');
 return integridadTrama[url]
}
function atributosTrama(url){
 return ' integrity="'+huellaTrama(url)+'" crossorigin="anonymous" referrerpolicy="no-referrer"'
}
function scriptTrama(url){
 return '<script'+atributosTrama(url)+' src="'+url+'"></script>'
}
let engine='native';
const engineNames={native:'HTML',gsap:'GSAP',motion:'Motion',scroll:'Scroll suave'};
const engineHints={
 native:'El HTML funciona sin instalar librerías. Descárgalo y ábrelo en tu navegador.',
 gsap:'GSAP controla la reproducción, la pausa y la velocidad. El HTML carga GSAP desde jsDelivr y necesita conexión.',
 motion:'Motion.animate sincroniza cada fotograma. El HTML carga Motion desde jsDelivr y necesita conexión.',
 scroll:'Desliza o toca la escena para avanzar y volver. GSAP y ScrollTrigger sincronizan la animación con el desplazamiento suave de Lenis. Requiere conexión.'
};
function engineMenu(id){
 return '<div class="variants engines" role="group" aria-label="Librería del ejemplo">'+Object.keys(engineNames).filter(k=>k!=='scroll'||webFx[id]?.story||webFx[id]?.markup?.includes('data-scrub')).map(k=>'<button data-engine="'+k+'" aria-pressed="'+(engine===k)+'">'+engineNames[k]+'</button>').join('')+'</div>'
}
function gsapDriver(frame){
 const clock={ms:0};
 const tween=gsap.to(clock,{
  ms:3600000, duration:3600, repeat:-1, ease:'none', paused:true,
  onUpdate(){frame(clock.ms)}
 });
 return {play:()=>tween.play(),pause:()=>tween.pause(),rate:v=>tween.timeScale(v),seek:ms=>tween.time(ms/1000),stop:()=>tween.kill()}
}
function motionDriver(frame){
 const tween=Motion.animate(0,3600000,{
  duration:3600,repeat:Infinity,ease:'linear',autoplay:false,onUpdate:frame
 });
 return {play:()=>tween.play(),pause:()=>tween.pause(),rate:v=>{tween.speed=v},seek:ms=>{tween.time=ms/1000},stop:()=>tween.stop()}
}
function libraryCSS(stage,speed,running,onState=()=>{},startTime=1000){
 let animations=[];
 function read(){animations=stage.getAnimations({subtree:true});animations.forEach(a=>a.pause())}
 read();
 const clock=makeDriver(ms=>{for(const a of animations)a.currentTime=ms});
 let active=running,visible=true;
 function play(value){
  active=value;
  if(active&&visible)clock.play();else clock.pause();
  onState(active)
 }
 function rate(n){clock.rate(n/100)}
 function reset(){read();clock.seek(0);play(true)}
 for(const a of animations)a.currentTime=startTime;
 rate(speed);clock.seek(startTime);play(active);
 return {play,rate,reset,get running(){return active},setVisible(v){visible=v;play(active)},dispose(){clock.stop()}}
}
function storyScroll(stage){
 const parts=stage.getAnimations({subtree:true});
 const scrub=stage.querySelector('[data-scrub]');
 const seconds=Number(scrub?.dataset.scrub)||parseFloat(getComputedStyle(stage).getPropertyValue('--time'))||6.5;
 parts.forEach(a=>a.pause());
 function render(progress){
  const phase=scrub?(seconds===7.5?.025+.41*progress:.07+.64*progress):.32+.24*progress;
  for(const a of parts)a.currentTime=seconds*1000*phase
 }
 function scale(){stage.style.transform='scale('+stage.parentElement.clientWidth/600+')'}
 scale();new ResizeObserver(scale).observe(stage.parentElement);
 render(0);
 const label=document.querySelector('aside');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.body.style.minHeight='100dvh';
  let end=false;
  const change=()=>{end=!end;render(+end)};
  stage.onclick=change;
  stage.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();change()}};
  label.textContent='Toca la escena o pulsa Intro para cambiar de vista';
  return
 }
 gsap.registerPlugin(ScrollTrigger);
 const lenis=new Lenis({autoRaf:false,smoothWheel:matchMedia('(pointer:fine)').matches,syncTouch:false,lerp:.095});
 lenis.on('scroll',ScrollTrigger.update);
 gsap.ticker.add(seconds=>lenis.raf(seconds*1000));
 gsap.ticker.lagSmoothing(0);
 const position={value:0};
 let atEnd=false;
 gsap.to(position,{
  value:1,ease:'none',
  scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:.27},
  onUpdate(){
   render(position.value);
   if(atEnd!==(position.value>.54)){atEnd=!atEnd;label.textContent=atEnd?'Vuelve al inicio ↑':'Desliza para avanzar ↓'}
  }
 });
 stage.onclick=()=>lenis.scrollTo(position.value>.5?0:document.documentElement.scrollHeight);
 stage.onkeydown=e=>{if(e.key==='Enter')stage.click()}
}
function librarySource(id,value,which){
 let source=sourceCode(id,value);
 if(!webFx[id]||which==='native')return source;
 const gsapBase='https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/';
 const lenis='https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis';
 const deps=which==='motion'?['https://cdn.jsdelivr.net/npm/motion@12.23.24/dist/motion.js']:[gsapBase+'gsap.min.js'];
 if(which==='scroll'){
  deps.push(gsapBase+'ScrollTrigger.min.js',lenis+'.min.js');
  const css='body{display:block;min-height:'+Math.round(100+15000/value)+'dvh}main.box{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%)}aside{position:fixed;bottom:12px;left:50%;transform:translateX(-50%);font:14px system-ui;background:#111c;border-radius:30px;color:white;padding:8px 16px;text-align:center;pointer-events:none}';
  source=source.split('<script>')[0].replace('</style>',css+'</style>\n<link rel="stylesheet"'+atributosTrama(lenis+'.css')+' href="'+lenis+'.css">').replace('Pulsa espacio para pausar o Intro para reiniciar.','Desplázate o pulsa Intro para avanzar.')+'<aside>Desliza para avanzar ↓</aside>\n<script>\n'+storyScroll.toString()+'\nstoryScroll(document.querySelector(".scene"));\n</script></body></html>';
 }else{
  const driver=which==='motion'?motionDriver:gsapDriver;
  const adapter=driver.toString().replace(driver.name,'makeDriver')+'\n';
  if(webFx[id].css){
   source=source.replace(managedMotion.toString(),()=>adapter+libraryCSS.toString().replace('libraryCSS','managedMotion'))
  }else{
   const player=runWeb.toString();
   const loop=player.slice(0,player.indexOf('const start=')).replace('raf=0,','')+
    'const clock=makeDriver(ms=>player.advance(ms));\n function start(){onState(running);if(running&&visible)clock.play();else clock.pause()}\n '+
    player.slice(player.indexOf('function reset('));
   source=source.replace(runWeb.toString(),()=>adapter+loop)
  }
 }
 const scripts=deps.map(scriptTrama).join('\n');
 return source.replace('<title>',scripts+'\n<title>')
}
function tryLabel(){return engine==='scroll'?'Probar scroll suave':'Probar con '+engineNames[engine]}
function tryLibrary(id,value,btn){
 const area=$('#output'),box=$('.engineBox',area);
 const opened=!!box;
 if(box)box.remove();
 if(!opened){
  const frame=document.createElement('iframe');
  frame.setAttribute('sandbox','allow-scripts');
  frame.title='Demostración con '+engineNames[engine];frame.className='engineBox';
  const doc=librarySource(id,value,engine);
  const fail='La librería no se pudo descargar. Revisa la conexión o prueba la versión nativa.';
  frame.srcdoc=doc.replace('<title>','<script>window.addEventListener("error",e=>{if(e.target.tagName==="SCRIPT")window.fallo=true},true);</script><title>').replace('<script>\n','<script>\nif(window.fallo){document.body.innerHTML="<p style=\\"font:16px system-ui;color:white;padding:28px\\">'+fail+'</p>";throw Error("Sin conexión")}\n');
  $('.editor',area).before(frame)
 }
 $('.editor',area).hidden=!opened;
 btn.textContent=opened?tryLabel():'Ver código';
 btn.setAttribute('aria-pressed',String(!opened))
}

"use strict";
const front='nucleus depthPass letterscape mapWorld inSpring astroRings silk depthGlass shopAmbar dataFlow inMask galCover aiVoice depthCube micDock knot outFold mapRail galFilm shopBag aiScan cobalt astroHole inSteps dataArea depthBook galSpread outSwipe helios surf fold dunes vortex archive particleText orbitals geode eclipse swarm scrollDeck helix typeRing spiral voxel polar moire network lensTrail gridfall snow'.split(' ');
const debuts=siteIds.filter(k=>k.endsWith('Autor'));
const spotlight='papelRoto vueloPanel marcaTrazo cromoPortada dadosTres tornoBarro zorroGuia aletasTexto ridgePrint vidriera pieSello muroVertical movilGiro rostroBot huecoFotos vivo cambioFoco tendedero hilosLuz imanes giroBanco biblio filamento galPeonza retrato clima puntosPuente focosWeb viniloWeb ingredientes mapaTermico avatares galope galSqueeze liquida ondaFoto nieve3D arcos mapaMosaico disparo embudoGraf capitulosWeb reservarWeb historiaWeb flujoWeb conexionWeb estadoWeb cajaArchivo metalLab ticket consolaAgente pistaRecorte retener'.split(' ');
const owns=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const stars9='ingredientes ancla12 cristalRutas amplia12 escala22 shopAmbar prado9 rueda12 carga9 capas12 fugaClub indice12 forno9 sala16 microchipTaller22 cotaFria22 bitacora22 universo13 tintaTipo burbujas altitudAutor texto12 menuUmbral9 ingredientes carga9 prado9 cristalRutas shopAmbar rally9 forno9 manos9 fugaClub abismo9 islaViaje9 retina9 wipePixel cueva9 helicoide9 cristalHogar altitudAutor carmesi9 aeroLab ritual9 folioLab broteRive tension9 depthPass menuUmbral9 pixelOrden origami9 depthGlass galCover lila9 inMask marco9 inSteps parallaxWell9 dataArea lenteDescubre9 irisLab papelRoto giroBanco satelitePanal9'.split(' ');
const primicias33=Object.keys(webFx).filter(k=>k.endsWith('33'));
const styles31=Object.keys(webFx).filter(id=>id.endsWith('31'));
const webNew22=Object.keys(webFx).filter(id=>id.endsWith('22'));
const webIds=[...new Set([...stars9.slice(0,3),...primicias33.slice(0,3),...stars9.slice(3,9),...primicias33.slice(3),...stars9.slice(9),...styles31,...webNew22,...siteIds,...spotlight,...scoutOrder,'espejoAutor','umbralAutor',...blockIds,...front,...Object.keys(webFx)])].filter(id=>owns(webFx,id));
order.unshift(...webIds);
studioCollections();
const freshIds=webIds.filter(id=>id==='sala16'||id.endsWith('33')||id.endsWith('31')||id.endsWith('22')||id.endsWith('12')||id.endsWith('9')||id.startsWith('cristal')||siteIds.slice(0,12).includes(id)||methods[id].category.startsWith('lab')&&id!=='galSqueeze');
recent.unshift(...freshIds);
collections.elegidos=['Selección web','Seis formas de dar movimiento a un sitio. Prueba los gestos y abre el código para adaptar cada una.', 'ancla12 amplia12 rueda12 capas12 indice12 texto12'.split(' ')];
collections.novedades=['Novedades','Nuevas portadas, efectos para fotos y controles animados.',freshIds];
collections.animar=['Entradas y salidas','Prueba el ciclo y copia el movimiento que quieras aplicar.',webIds.filter(id=>['enterFx','leaveFx'].includes(methods[id].category))];
collections.profundidad=['Explora en 3D','Combina perspectiva CSS, capas y escenas animadas.',webIds.filter(id=>['depthFx','space3'].includes(methods[id].category)||['ingredientes','forno9','carga9','prado9','cueva9','folioLab','cintaLab','nieve3D','biblio','galPeonza','vidriera','movilGiro','giroBanco','enSala','vuelo','indiceRemolino','rueda12','galCover','capas12','tornoBarro','orbitaAutor'].includes(id))];
collections.tienda[2].unshift('shopAmbar','shopWatch','shopSize','shopBag','shopTags','shopPack');
collections.panel[2].unshift('dataArea','dataBars','dataRadar','dataHeat','dataFlow','dataTiles');
collections.cristal=['Paneles de cristal','Combina vidrio, luz y datos legibles sobre una foto.',webIds.filter(k=>k.startsWith('cristal')||k==='carga9'),'glassDoc'];
collections.samana=['Escenas inmersivas','Diez interpretaciones originales inspiradas en el trabajo de Samana Studio. Cada ficha incluye el código y los pasos para adaptarlo.','prado9 ritual9 carmesi9 hola9 origami9 nigiri9 pigmento9 levante9 eje9 cueva9'.split(' '),'samana9'];
collections.panel[2].unshift(...collections.cristal[2].filter(k=>methods[k].category==='labBlock'));
const priorityUX=[...new Set([...'prototype interview ab encuentro13 drag heat wire contrast journey filterChip sorting steps usability system funnel click bulkPick heuristic'.split(' '),...generalIds])].filter(id=>generalIds.includes(id));
generalIds.splice(0,generalIds.length,...priorityUX);
for(const [key,ids] of Object.entries({
 efectos:'sala16 universo13 particleText galPeonza horizonZoom lensTrail mapWorld depthBook rueda12',panel:'carga9 cristalHogar cristalTiempo arcos mixtoPanel',detalles:'retener outSwipe micPay firmar privateSum filtroVivo9',estilo:'aeroLab especimenAutor retina9'
})){
 const c=collections[key];c[2]=[...new Set([...ids.split(' '),...c[2]])].filter(k=>methods[k]);
}
for(const c of Object.values(collections))c[2]=c[2].filter(k=>methods[k]);
const preferStill=window.matchMedia('(prefers-reduced-motion:reduce)');
let paused=preferStill.matches,pinned=null,playingInline=null,fxRAF=0;
const players=new Map(),onScreen=new Set();
const colors={};
// Adelanta solo el código de las fichas próximas. El movimiento espera a que entren en pantalla.
const ahead=new IntersectionObserver(entries=>{
 if(navigator.connection?.saveData)return;
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting||!target.isConnected)continue;
  ahead.unobserve(target);
  const k=target.dataset.art;
  if(!ready(k))acquire(k).catch(()=>{});
 }
},{rootMargin:'240px 0px'});
// Durante un cambio de dirección se reutilizan unas pocas tarjetas en pausa.
const resting=new Map();
function unmount(el){
 clearTimeout(resting.get(el));resting.delete(el);
 players.get(el)?.dispose?.();players.delete(el);el.shadowRoot?.replaceChildren();resizer.unobserve(el)
}
const watching=new IntersectionObserver(entries=>{
 for(const {target:el,isIntersecting} of entries){
  if(isIntersecting&&el.isConnected){
    if(resting.has(el)){clearTimeout(resting.get(el));resting.delete(el)}
    onScreen.add(el);paint(el);players.get(el)?.resume && allowMotion(el,players.get(el));
  }else{
    onScreen.delete(el);
    if(el===playingInline)stopInline();
    if(el===pinned)clearPin();
    players.get(el)?.pause?.();
    if(webFx[el.dataset.art]&&el.shadowRoot&&!resting.has(el)){
     resting.set(el,setTimeout(()=>unmount(el),lightMode?540:940));
     if(resting.size>(lightMode?2:4))unmount(resting.keys().next().value)
    }
  }
 }
 wake()
},{threshold:0});
function wake(){
 if(fxRAF||document.hidden||!onScreen.size||document.querySelector('dialog[open]')||paused&&!pinned)return;
 fxRAF=requestAnimationFrame(advanceGallery)
}
let thinFrame=false,busy=0,quiet=0,prevStamp=0,turn=0;
const modestDevice=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4||!!navigator.connection?.saveData||matchMedia('(pointer: coarse) and (max-width: 700px)').matches;
let lightMode=modestDevice;
function applyLite(){
 document.documentElement.classList.toggle('lite',lightMode);
 const b=$('#lite');
 b.setAttribute('aria-pressed',String(lightMode));
 b.title=lightMode?'Desactivar modo ligero':'Activar modo ligero';
}
function advanceGallery(t){
 fxRAF=0;if(document.hidden||document.querySelector('dialog[open]'))return;
 const start=performance.now(),elapsed=prevStamp?t-prevStamp:0;
 let moving=0;
 // Se reparte el trabajo entre vistas reales, manteniendo la tarjeta elegida en primer lugar.
 const visibles=[];
 for(const el of onScreen){
  const p=players.get(el);
  if(!p||p.native||el===playingInline||paused&&el!==pinned)continue;
  if(el===pinned){
   if(!p.stamp||t-p.stamp>=14){p.stamp=t;p.advance(t)}
   moving++;
  }else visibles.push(p)
 }
 const n=visibles.length,limited=thinFrame||lightMode;
 let drawn=0;
 // Si se agota el tiempo de este cuadro, el siguiente empieza en la primera vista pendiente.
 const budget=limited?6:10;
 for(let j=0;j<n;j++){
  const p=visibles[turn%n];turn=(turn+1)%n;
  if(p.stamp&&t-p.stamp<(limited?30:14))continue;
  p.stamp=t;p.advance(t);drawn++;
  if(performance.now()-start>=budget||limited&&elapsed<23&&drawn>=Math.ceil(n/2))break
 }
 moving+=n;
 prevStamp=t;
 if(performance.now()-start>12||elapsed>24&&elapsed<120){busy++;quiet=0}
 else{busy=Math.max(0,busy-1);quiet++}
 if(busy>=4)thinFrame=true;
 if(quiet>100&&thinFrame){thinFrame=false;quiet=0}
 if(moving)wake()
}
function clearPin(){
 if(pinned){if(paused)players.get(pinned)?.pause?.();const a=pinned.closest('.card');a?.classList.remove('running');const btn=a?.querySelector('[data-live]');if(btn)btn.hidden=true}
 pinned=null;
}
function stopInline(){
 if(!playingInline)return;
 const root=playingInline.closest('.card');
 root?.querySelector('iframe.live')?.remove();root?.classList.remove('testing');const prev=playingInline;playingInline=null;if(!paused&&players.has(prev))allowMotion(prev,players.get(prev))
}
function clearGallery(){
 for(const t of resting.values())clearTimeout(t);resting.clear();turn=0;prevStamp=0;ahead.disconnect();watching.disconnect();onScreen.clear();for(const p of players.values())p.dispose?.();players.clear();stopInline();clearPin();cancelAnimationFrame(fxRAF);fxRAF=0
}
function toggleLabel(){
 const b=$('#animate'),s=paused?'Reproducir galería':'Pausar galería';
 b.innerHTML=icon(paused?'play':'pause',17)+'<span>'+s+'</span>';b.title=s;b.setAttribute('aria-label',s);
 $$('.card .replay').forEach(el=>el.innerHTML=icon(paused?'play':'reset',16))
}
function toggleAll(value){
 paused=value;stopInline();clearPin();toggleLabel();
 if(paused){players.forEach(p=>p.pause?.());cancelAnimationFrame(fxRAF);fxRAF=0}
 else syncMotion();
}
function setupGallery(){
 lightMode=read('lite',modestDevice);applyLite();
 $('#lite').onclick=()=>{
  lightMode=!lightMode;keep('lite',lightMode);applyLite();thinFrame=false;busy=quiet=0;
  for(const el of onScreen){
   if(!webFx[el.dataset.art]||!el.shadowRoot)continue;
   if(webFx[el.dataset.art].css){el.toggleAttribute('data-eco',lightMode);continue}
   const t=players.get(el)?.time;players.get(el)?.dispose?.();players.delete(el);el.shadowRoot.replaceChildren();paint(el);
   if(t)players.get(el)?.seek?.(t)
  }
  notice(lightMode?'Modo ligero activo · Menor consumo':'Modo ligero desactivado');wake()
 };
 paused=preferStill.matches||read('pause',false);
 $('#animate').onclick=()=>{toggleAll(!paused);keep('pause',paused)};
 preferStill.onchange=()=>toggleAll(preferStill.matches||read('pause',false));
 document.addEventListener('visibilitychange',syncMotion);
 for(const d of $$('dialog'))d.addEventListener('close',wake);
 toggleLabel()
}
function bindGallery(startAt=0){
 for(const card of Array.from(grid.children).slice(startAt)){
  card.onpointerenter=()=>$('.art',card).toggleAttribute('data-hover',true);
  card.onpointerleave=()=>$('.art',card).removeAttribute('data-hover')
 }
 $$('.art',grid).slice(startAt).forEach((el,i)=>{
  watching.observe(el);if(!ready(el.dataset.art))ahead.observe(el);
  if(!startAt&&i<3&&webFx[el.dataset.art]&&ready(el.dataset.art)&&el.getBoundingClientRect().top<window.innerHeight)paint(el);
  const root=el.closest('.card'),pad=el.closest('.player');
  if(!pad)return;
  const btn=$('[data-play]',pad),id=el.dataset.art;
  if(methods[id].category==='scrolly'&&!webFx[id].preset)btn.addEventListener('wheel',e=>{if(!e.ctrlKey&&pinned===el&&players.has(el)){const p=players.get(el);if(!p?.scrub)return;p.scrub(p.time+(e.deltaY+e.deltaX)*.006);e.preventDefault()}},{passive:false});
  let origin=0,start=0,dragged=false;
  btn.onpointerdown=e=>{origin=e.clientX;start=players.get(el)?.time||0;dragged=false;if(webFx[id]){btn.setPointerCapture(e.pointerId);if(players.has(el)){players.get(el).point?.(e);players.get(el).pressed=1}}};
  btn.onpointermove=e=>{
   const p=players.get(el);p?.point?.(e);
   if(p?.scrub&&methods[id].category==='scrolly'&&e.buttons&&Math.abs(e.clientX-origin)>4){dragged=true;p.scrub(start+(origin-e.clientX)*.03)}
  };
  btn.onpointerleave=()=>players.get(el)?.leave?.();
  btn.onpointerup=btn.onpointercancel=()=>{const p=players.get(el);if(p)p.pressed=0};
  btn.onkeydown=e=>{if(webFx[id]&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const p=players.get(el);if(p?.scrub)p.scrub(p.time+(e.key==='ArrowRight'?.5:-.5))}};
  btn.onclick=e=>{
   if(dragged&&e.detail){dragged=false;return}
   if(needs(id,()=>{if(btn.isConnected)btn.click()}))return;
   if(!players.has(el))paint(el);
   stopInline();clearPin();pinned=el;root.classList.add('running');
   $('[data-live]',pad).hidden=false;
   players.get(el)?.replay?.(e);
   if(!webFx[id]&&!guide(id)||webFx[id]?.css&&/data-(choice|flip|hold|drag|scrub|slide)/.test(webFx[id].markup)){
     const iframe=document.createElement('iframe');iframe.setAttribute('sandbox','allow-scripts');iframe.title='Probar '+title(id);iframe.className='live';
     pad.appendChild(iframe);assignPreview(iframe,id,initial(id));playingInline=el;root.classList.add('testing');players.get(el)?.pause?.()
   }
   wake()
  };
  $('[data-live]',pad).onclick=()=>{
    stopInline();clearPin();if(paused)players.get(el)?.pause?.();
    btn.focus({preventScroll:true});wake()
  };
 });
 toggleLabel()
}
function buildPreview(el,shadow,id){
 if(webFx[id]?.css){players.set(el,cssPreview(el,shadow,id));return true}
 if(webFx[id]){
   shadow.innerHTML='<canvas style="width:100%;height:100%;display:block"></canvas>';
   const f=webFx[id],p=createMotion(shadow.querySelector('canvas'),f.draw,colors[id]||f.color,100,true,lightMode);
   players.set(el,p);resizer.observe(el);p.drawNow();return true
 }
 return false
}
function enhancePreview(el,shadow,id){
 if(!el.closest('.card'))return;
 const anim=previewGeneral(id,shadow,el);players.set(el,anim);if(paused)anim.pause()
}
function galleryCard(id,stats){
 const m=methods[id],label='Copiar '+target(id)+' · '+m.title,tag=state.page==='inspiracion'?credit22(id):state.collection==='premios'?'Ref. · '+awardList[id].name:['videos','scout'].includes(state.collection)?reelCredits[id]||'Charles Liu':stats&&demand[id]?num(demand[id][0])+' búsquedas/mes':guide(id)?'Plantilla':webFx[id]?webPlayTitle(id):'Código';
 const inspect='Inspeccionar · '+m.title;
 return `<article class="card" data-item="${id}"><div class="player">${art(id)}
 <button class="playSurface" data-play="${id}" aria-label="Reproducir · ${m.title}" title="Reproducir aquí"><span class="replay">${icon('reset',16)}</span></button>
 <button data-live aria-label="Terminar prueba" title="Terminar prueba" hidden>${icon('close',16)}<span>En vivo</span></button>
 <button class="enlarge" data-expand="${id}" aria-label="Ampliar · ${m.title}" title="Ampliar">${icon('expand',18)}</button>
 </div><div class="cardInfo"><div><h2><button class="playTitle" data-repeat="${id}">${m.title}</button></h2>
 <div class="meta" title="${broadLabel(id)}">${state.page==='inspiracion'||webFx[id]?.story||['videos','scout','premios'].includes(state.collection)?'':broadLabel(id)+'<i></i>'}<span data-kind>${tag}</span></div><p class="cardDesc">${m.goal}</p></div>
 <div class="cardButtons"><a class="inspect" href="#metodo/${id}" aria-label="${inspect}" title="${inspect}"><span>Inspeccionar</span></a><button class="code9" data-code-view="${id}" aria-label="Ver ${target(id)} · ${m.title}" title="Ver ${target(id)}">${icon(guide(id)?'pen':'code',18)}</button><button class="action copy" title="${label}" aria-label="${label}" data-copy="${id}">${icon('copy')}</button>${saveBtn(id)}</div></div></article>`
}
let reportStatus=null;
window.addEventListener('message',e=>{
 const frame=document.querySelector('#detail iframe');
 if(!frame||e.source!==frame.contentWindow)return;
 if(typeof e.data?.running==='boolean')reportStatus?.(e.data.running);
 const track=$('#timelineSeek');
 if(track&&typeof e.data?.progress==='number'&&!track.matches(':active'))track.value=e.data.progress
});
function inspectorExtras(id,iframe){
 reportStatus=null;
 if(!webFx[id])return;
 const f=webFx[id],row=document.createElement('div');
 row.className='toneRow';row.innerHTML='<label class="tone">Color <input aria-label="Color del efecto" type="color" value="'+(colors[id]||f.color)+'"></label><button title="Color original" aria-label="Restablecer color" class="iconBtn" data-default>'+icon('reset',17)+'</button><button data-stop class="tButton"></button><button aria-label="Repetir efecto" title="Repetir efecto" data-again class="iconBtn">'+icon('reset',18)+'</button>';
 $('.controlLine').after(row);
 const field=$('input',row),send=data=>iframe.contentWindow.postMessage(data,'*'),pause=$('[data-stop]',row);
 field.oninput=()=>{colors[id]=field.value;send({ink:field.value});for(const [el,p] of players){if(el.dataset.art===id){p.ink=field.value;p.drawNow?.()}}};
 $('[data-default]',row).onclick=()=>{field.value=f.color;field.oninput()};
 let runs=!preferStill.matches;
 const label=()=>pause.innerHTML=icon(runs?'pause':'play',16)+(runs?'Pausar':'Iniciar');label();
 reportStatus=value=>{runs=value;label()};
 pause.onclick=()=>{runs=!runs;send({play:runs});label()};
 $('[data-again]',row).onclick=()=>{runs=true;send({reset:true});label()};
}


// Reproductor independiente del inspector.
let expanded='',availableFx=[],expandedPos=-1;
function expandEffect(id){
 if(needs(id,()=>{if(showing.includes(id))expandEffect(id)}))return;
 const box=$('#cinema'),m=methods[id];
 expanded=id;availableFx=showing;expandedPos=availableFx.indexOf(id);
 stopInline();clearPin();
 box.innerHTML='<div class="dialogTop"><h2 id="largeTitle">'+m.title+'</h2><button class="iconBtn" data-theater-close aria-label="Cerrar reproducción" autofocus>'+icon('close')+'</button></div>'+
 '<div class="screen">'+(guide(id)?art(id):'<iframe sandbox="allow-scripts" title="Probar '+m.title+'"></iframe>')+'</div><div class="cinemaBar"><button aria-label="Anterior" class="iconBtn" data-prev>'+icon('prev')+'</button><span>'+(expandedPos+1)+' / '+availableFx.length+'</span><button class="iconBtn" aria-label="Siguiente" data-next>'+icon('next')+'</button><button class="iconBtn" data-replay title="Repetir" aria-label="Repetir">'+icon('reset')+'</button><button class="primary" data-inspect>'+icon('code')+' Inspeccionar</button></div>';
 if(!box.open)box.showModal();
 const change=dir=>expandEffect(availableFx[(expandedPos+dir+availableFx.length)%availableFx.length]);
 $('[data-prev]',box).onclick=()=>change(-1);$('[data-next]',box).onclick=()=>change(1);
 $('[data-inspect]',box).onclick=()=>{box.close();openByLink(id)};
 $('[data-theater-close]',box).onclick=()=>box.close();
 $('[data-replay]',box).onclick=()=>expandEffect(id);
 box.onkeydown=e=>{if(e.key==='ArrowLeft')change(-1);if(e.key==='ArrowRight')change(1)};
 box.onclick=e=>{if(e.target===box)box.close()};
 const frame=$('iframe',box);
 if(frame){frame.onload=()=>{if(webFx[id])frame.contentWindow.postMessage({reset:true},'*')};assignPreview(frame,id,initial(id))}
 else{const el=$('.art',box);paint(el);const p=previewGeneral(id,el.shadowRoot,el);p.replay();const loop=t=>{if(box.open&&el.isConnected){if(!p.native){p.advance(t);requestAnimationFrame(loop)}}};requestAnimationFrame(loop)}
}
function dismissCinema(){
 const box=$('#cinema'),a=$('.art',box);if(a)resizer.unobserve(a);box.replaceChildren();expanded=''
}


"use strict";
const storyAction={
 menuSitio:'Al pulsar el botón Menú, despliega los enlaces y cambia la etiqueta a Cerrar. Actualiza aria-expanded, gestiona el foco y permite cerrar con Escape.',
 antesSitio:'Conecta el progreso a un deslizador accesible entre la fotografía original y su versión con color.',
 planesSitio:'Usa un selector mensual o anual y actualiza cada precio en su columna sin cambiar el ancho.',
 faqSitio:'Usa botones con aria-expanded. Al abrir una respuesta, cierra la anterior y desplaza las preguntas siguientes.',
 resenasSitio:'Avanza una reseña por pulsación. Ofrece controles anterior y siguiente, y conserva el nombre junto a la cita.',
 productoSitio:'Muestra los detalles al pulsar el producto y permite regresar a la ficha inicial.',
 galeriaSitio:'Sincroniza las fotografías con el desplazamiento y permite avanzar también con botones accesibles.'
};
function storyLabels(id){
 const custom={
  folioLab:['Objetos en órbita · Siete portadas en perspectiva','Mármol · Ficha de la obra y acceso a la serie'],
  corteLab:['Haz el corte · Editor, línea de tiempo y cabezal','Sin límites · Reproducción a pantalla completa'],
  nodoLab:['Tres cursores seleccionan texto y fotografía','Forma libre · Proyecto de arquitectura y contacto'],
  aeroLab:['Aero · Modelo flotando sobre el nombre','Ficha de producto y selección de talla'],
  cintaLab:['Óptica · Carrusel de fotografías en arco','Impulso · Obra seleccionada a pantalla completa'],
  irisLab:['Enfoque · Paisaje dividido en ocho franjas','IRIS / 35 · Cámara en primer plano']
 };
 if(custom[id])return custom[id];
 const source=document.createElement('template');source.innerHTML=webFx[id].markup;
 return Array.from(source.content.children,el=>Array.from(el.querySelectorAll('h1,h2,h3,p,b,.pill,.mini,.kicker')).slice(0,7).map(n=>n.innerHTML.replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()).filter(Boolean).join(' · '));
}
function storyLead(id){
 const d=webFx[id],k=chosenMotion(id);
 return k===d.motion?methods[id].goal:'Prueba «'+stylesByName[k]+'» para pasar de la primera vista a la segunda en '+methods[id].title+'.'
}
function animationPrompt(id,value,accent){
 const m=methods[id],d=webFx[id],story=d?.story,k=story?chosenMotion(id):'',desc=story?d.sub.toLowerCase():categories[m.category].toLowerCase();
 const steps=steps9(id);
 if(id==='sala16'){
  const speed=Number(value)||100;
  return [
   'Crea una apertura cinematográfica para [mi marca] con GSAP 3 y Canvas. Usa fotos o renders propios, respeta la tipografía de mi sitio y aplica '+(accent||d.color)+' al punto de luz de la marca.',
   'Prepara una puerta metálica dividida en dos hojas, una sala oscura con 15 monitores en tres filas, una consola y la silueta de quien la opera. Mantén a la persona en otra capa. Usa fotogramas de mis proyectos en cada monitor y escalona los cambios. Empaqueta los recursos en una textura para teléfono y otra para escritorio. Carga solo una.',
   'Programa una única línea de tiempo a '+speed+' %. Prepara cada plano una vez y anima solo transformaciones y opacidad. Abre la puerta desde los 0,20 s. Proyecta cada plano según su distancia a la cámara para pasar a la derecha del asiento. A los 2,06 s enciende el nombre de la marca en el monitor central. Acércate hasta cubrir la pantalla a los 3,40 s. Separa las mitades del título entre 3,82 y 4,45 s para revelar mi página, con el contenido oculto hasta ese momento.',
   'Reproduce la entrada en cada carga sin esperar un clic. Cuando termine, elimina la capa, recupera el foco y el desplazamiento y libera sus superficies de dibujo. Si falla la imagen, muestra el sitio. Con movimiento reducido, presenta una toma fija breve.',
   'Conserva el scroll nativo en iOS. En escritorio activa el scroll suave con Lenis después de la entrada y sincronízalo con ScrollTrigger si ya se usa en mi sitio. Verifica el centrado en vertical y horizontal. Entrega HTML, CSS y JavaScript, con instrucciones para cambiar la marca y las escenas.',
   'Referencia — '+linkFor(id)
  ].join('\n\n')
 }
 const kind=id.endsWith('22')&&m.category==='site'?'la portada interactiva de un sitio de ':story?(m.category==='site'?'el inicio de un sitio de ':'una sección web de '):'un componente de ';
 const input=scenes[id].range.split('|'),speed=Number(value)||100;
 const brief=['Diseña y programa '+kind+desc+' para [mi marca]. Usa «'+m.title+'» de Trama como referencia visual. Adapta las imágenes y el texto a [mi contenido]. Conserva la familia tipográfica, los tamaños, el interlineado y los pesos de mi sitio. Limita los estilos del efecto a su contenedor.'];
 if(story){
  const [first,second]=storyLabels(id);
  brief.push('Vista inicial — '+first+'\nVista siguiente — '+second+'\nMovimiento elegido — '+stylesByName[k]+'. '+(storyAction[id]||'Conecta las dos vistas al desplazamiento de la página. Usa ScrollTrigger desde "top top" hasta "+=100%" con scrub: true y fija solo la escena en escritorio. Al subir, revierte la misma transición.'));
 }else brief.push(m.goal+'\nEjemplo de uso — '+m.example);
 brief.push('Movimiento con GSAP 3\n'+steps.map((s,i)=>(i+1)+'. '+s).join('\n'));
 if(d){
  brief.push('Usa '+(accent||d.color)+' como acento con contraste legible. Velocidad al '+speed+' %. '+(story?'Para los controles directos usa una transición de '+Number((.8*100/speed).toFixed(2))+' s con power2.inOut. En los tramos ligados al scroll, adapta la distancia al ritmo elegido.':d.transition?'Separa entrada, pausa y salida en una línea de tiempo reversible.':'Conserva la interacción propia del efecto. Usa gsap.timeline para coordinar el inicio y el final.'));
 }else if(input.length>2)brief.push('Ajuste de la demostración — '+input[0]+' '+value+input[4]+'.');
 brief.push('Scroll suave y rendimiento\nRegistra ScrollTrigger. En escritorio sincroniza Lenis con gsap.ticker y ScrollTrigger.update. Si mi web ya usa Lenis o ScrollSmoother, reutiliza esa instancia y evita duplicar los bucles de animación. En iOS y pantallas táctiles conserva el desplazamiento nativo. '+(story&&storyAction[id]?'Anima la entrada de la sección con ScrollTrigger al llegar al 80 % de la ventana. El usuario controla los cambios internos.':!story?'Usa ScrollTrigger para activar la escena cuando sea visible y pausarla fuera de pantalla.':'')+' Prioriza transform y opacity. Con gsap.matchMedia adapta los tiempos al móvil. Con prefers-reduced-motion muestra todo el contenido sin animación y sin fijar la sección.');
 brief.push('Entrega HTML semántico, CSS responsive y JavaScript funcional con las importaciones exactas. Mantén navegación por teclado, foco visible y una alternativa legible si falla JavaScript. Limpia listeners, timelines y triggers al desmontar. Incluye instrucciones breves para integrarlo en mi sitio.\n\nReferencia — '+linkFor(id));
 if(/(?:22|31|33)$/.test(id)&&sources[m.ref])brief.push('Inspiración visual · '+sources[m.ref].join(' · ')+'. Crea una implementación propia con contenido y recursos autorizados.');
 return brief.join('\n\n')
}

const pasosBase={"altitudAutor":["Fija la foto de montaña y coloca la ruta SVG encima.","Anima stroke-dashoffset hasta dibujar el ascenso; mantén visible la cota.","Pasa a la bitácora oscura y alinea texto y datos en el mismo eje."],"especimenAutor":["Centra un glifo enorme sobre un panel marfil con marco fino.","Varía peso y anchura; mueve el valor de peso junto con la muestra.","Cambia al índice 5×2 y escalona el brillo de cada celda."],"folioLab":["Ordena siete tarjetas con translate3d y rotateY dentro de perspectiva.","Desplaza la fila y saca una tarjeta al frente con un retardo breve.","Revela la ficha con imagen a la izquierda y texto a la derecha."],"tableroAutor":["Combina foto oscura, franjas oblicuas y dorsal grande verde.","Anima el dorsal y desplaza las franjas con un vaivén corto.","Sustituye la portada por filas de resultados y cifras alineadas."],"orbitaAutor":["Superpón un visor con cuatro trazos al objetivo.","Acerca las esquinas mientras el encuadre avanza hacia la cámara.","Recorta la segunda foto en un círculo para mostrar la óptica ampliada."],"cocinaAutor":["Mantén el plato a la derecha y reserva el lado oscuro para el titular.","Desplaza el encuadre de la fotografía sin mover la navegación.","Eleva los platos del menú y alinea cada precio a la derecha."],"corteLab":["Monta dos clips y una forma de onda bajo una ventana de edición.","Avanza el cabezal y revela el segundo clip con clip-path.","Abre el fotograma elegido a pantalla completa con título inferior."],"cumbre":["Apila cielo y relieve; recorta la montaña con clip-path de pico.","Eleva el relieve y cambia su escala entre dos posiciones suaves.","Desliza la ficha desde la derecha y presenta ruta y descripción."],"taza":["Distribuye tres pantallas estrechas en perspectiva sobre la portada.","Despliega cada teléfono con translate y retardo según su índice.","Desplaza la vista a una sola pantalla con el resumen del pedido."],"galeriaCompra":["Enmarca la obra con borde claro y una segunda tarjeta inclinada.","Gira la tarjeta pequeña mientras se desplaza a la posición frontal.","Deja la obra a la izquierda y muestra edición y precio a la derecha."],"nodoLab":["Crea una cuadrícula tenue y coloca título, foto y botón separados.","Anima tres cursores hacia sus elementos con retrasos distintos.","Quita cuadrícula y contornos al revelar la portada terminada."],"aeroLab":["Pon el rótulo gigante detrás de la zapatilla centrada.","Inclina y escala el producto; ensancha el rótulo durante el giro.","Trae las especificaciones desde el lateral junto al producto."],"cintaLab":["Distribuye tarjetas de imagen alrededor de un arco diagonal.","Rota el arco y separa bandas de color durante el recorrido.","Detén las bandas y deja una imagen principal como nueva portada."],"irisLab":["Divide la foto en ocho franjas verticales con imagen compartida.","Desfasa la entrada de cada franja y alinea la foto al final.","Revela el rótulo y la ficha cuando las bandas encajan."],"clubFlor":["Centra la marca y la invitación sobre una flor de gran escala.","Rota y reduce la flor con una curva lenta de apertura.","Mantén la posición y reemplaza la invitación por confirmación."],"boletinSur":["Superpone marca, titular y campo sobre una foto costera.","Escala el campo desde abajo mientras la ola queda de fondo.","Cambia el texto del formulario por la confirmación en el mismo sitio."],"auricular":["Coloca el producto grande y reserva espacio para titular inferior.","Acerca la imagen mientras las barras de autonomía crecen desde cero.","Muestra cifras y barras en una ficha oscura de producto."],"senda":["Usa paisaje a pantalla completa y centra título con datos de ruta.","Desplaza la foto más despacio que el contenido para crear paralaje.","Sube la ficha del itinerario desde abajo y cubre la portada."],"pulso":["Alinea nombre de campaña y botón sobre una foto azul intensa.","Abre una máscara lateral con clip-path sobre la vista siguiente.","Acomoda modelo y descripción a la derecha al terminar el revelado."],"formaCasa":["Presenta una foto arquitectónica ancha con nombre del proyecto abajo.","Mueve la portada a un lado mientras entra la ficha horizontal.","Fija la foto junto a título y descripción de la obra."],"onda":["Alinea el teclado con la diagonal de la imagen y reserva el margen oscuro para el titular.","Gira el panel en perspectiva alrededor de su borde vertical.","Termina frontal y revela materiales y datos técnicos."],"petalo":["Compón la portada oscura con título serif sobre la imagen.","Escala la foto desde 1 hasta 1,16 alrededor del motivo.","Cruza opacidades hacia el artículo en una página clara."],"brava":["Usa titular deportivo grande y botón sobre foto de costa.","Eleva titular y botón en secuencia con una demora de 0,09 s.","Entra el calendario debajo del título sin cambiar el acento."],"arcilla":["Sitúa la pieza a la derecha y el nombre del taller a la izquierda.","Desplaza ambas vistas en horizontal dentro de un marco recortado.","Alinea el catálogo con texto de materiales y proceso."],"savia":["Deja el frasco protagonista con título y acción sobre foto oscura.","Acerca lentamente la imagen manteniendo fijo el origen del motivo.","Cruza a una ficha clara con volumen y descripción del sérum."],"dunaWeb":["Coloca titular de viaje sobre paisaje y deja libre la navegación.","Retira una máscara desde el borde para descubrir la segunda vista.","Aparece la crónica con texto legible sobre fondo tierra."],"estudio":["Combina símbolo circular animado con titular de estudio.","Gira el panel en perspectiva y conserva el símbolo como ancla visual.","Revela el archivo en filas de proyectos con el mismo color de marca."],"indice":["Equilibra titular a la izquierda y tarjeta de métricas a la derecha.","Eleva bloques de abajo con opacidad creciente y orden de lectura.","Abre el panel con tres tarjetas y conserva el acento verde."],"archivo":["Ordena tres fotos como mesa de trabajo sobre fondo negro.","Desplaza las imágenes a distinta velocidad para crear paralaje.","Amplía la foto seleccionada y añade su título en la base."]};

'use strict';
const pasosEspeciales={
 rally9:['Superpón el dorsal a la imagen de pista.','Anima la nube de polvo sin mover la cabecera.','Pasa al panel de tiempos con la ruta de la etapa.'],
 abismo9:['Sitúa la medusa en un fondo azul profundo.','Radia ondas desde el centro para simular el sonar.','Acerca la imagen hasta la ficha de la especie.'],
 retina9:['Alinea el retrato con el titular.','Anima un recorte sobre la montura para enfocar la lente.','Revela la ficha de color y material.'],
 meridiano9:['Usa la cabaña como fondo con sombra para el texto.','Sube las letras con un pequeño desfase.','Desliza el calendario sin cambiar la altura de la portada.'],
 tension9:['Sitúa el producto sobre el fondo rojo.','Separa las barras del espectro y varía sus alturas.','Ancla el giro al borde de la fotografía.'],
 zumo9:['Combina la foto de fruta con letras de gran tamaño.','Estira el título sin mover su punto de apoyo.','Eleva los detalles de la receta en orden.'],
 plinto9:['Coloca la foto de la escalera en un marco.','Recórtala en tres rectángulos escalonados.','Desplaza los fragmentos a ritmos diferentes.'],
 atol9:['Centra la isla dentro de un recorte circular.','Amplía el recorte hasta llenar la portada.','Mantén las coordenadas legibles sobre el agua.'],
 lila9:['Aísla la lata en una zona de color lila.','Desplaza el producto y las letras en planos distintos.','Retira la máscara para presentar el sabor.'],
 mirador9:['Monta tres paisajes en marcos con bordes redondos.','Mueve las ventanas como un recorrido en tren.','Extiende el destino elegido sobre todo el ancho.'],
 vuelta9:['Coloca el cronómetro sobre la foto de carrera.','Anima las cifras en un espacio de ancho fijo.','Despliega los tiempos por vuelta con retrasos sucesivos.'],
 marco9:['Apila tres fotografías con el centro alineado.','Gira cada impresión con un ángulo distinto.','Pasa a los créditos sin cambiar el eje de la imagen.'],
 ingredientes:['Recorta cinco franjas de burger.webp con background-size de 100% 500%.','Asigna la altura de reposo en --y y la altura abierta en --dy.','Anima unpack durante 5,4 s. El botón data-flip fija cada estado.'],
 forno9:['Centra cinco capas sobre la masa y ajusta su giro con --r.','Inclina .spin mientras se separan las coberturas.','Desfasa cada ingrediente 95 ms y reduce la sombra al subir.'],
 carga9:['Divide .dash en cuatro columnas y tres filas con CSS Grid.','Anima el vagón en train. Déjalo quieto del 24 al 77 %.','Traza la ruta con stroke-dashoffset y edita las barras con --h.'],
 manos9:['Muestrea la luz de la foto en cache.grain para crear los puntos.','Usa spread para separar las manos tras el contacto.','Desplaza cada letra con su propio desfase y suma la posición vertical del puntero.'],
 cristalRutas:['Coloca la gráfica sobre la foto de montaña.','Aplica blur(16px) al fondo de la tarjeta translúcida.','Anima stroke-dashoffset para trazar el perfil de altura.']
};
function steps9(id){
 const d=webFx[id];
 if(d?.story&&chosenMotion(id)!==d.motion)return recipes[chosenMotion(id)];
 return pasosEspeciales[id]||pasosBase[id]||methods[id].steps;
}
function pretty9(v){
 return v.replace(/data:image\/(?:webp|png|jpeg);base64,[\w+/=]{180,}/g,fileImage(current,false)).replace(/<style>([\s\S]*?)<\/style>/g,(_,css)=>'<style>\n'+css.replace(/}\s*(?=[.#@a-zA-Z_:])/g,'}\n')+'\n</style>');
}
function ficha9(id){
 const f=webFx[id];
 if(!f)return '';
 if(f.draw)return f.draw.toString();
 const css=f.story?f.extras+'\n'+storyStyle(id,chosenMotion(id),'imagen.webp').split('animation:pageOld').slice(1).map(s=>'.pan{animation:pageOld'+s).join(''):(f.style+'\n'+cssRules(id));
 return css.replace(/}/g,'}\n').replace(/\n{3,}/g,'\n\n').trim();
}
function compact9(id){
 const output=$('#output'),frame=$('.frame',output);
 if(!frame||!webFx[id])return;
 const extras=document.createElement('details');extras.className='adjust9';
 extras.open=!!storyOptions[id]?.settings;
 extras.innerHTML='<summary>Ajustar movimiento</summary>';
 const controls=document.createElement('div');controls.className='quickPlay9';
 const row=$('.toneRow',output);if(row)for(const button of $$('button[data-stop],button[data-again]',row))controls.append(button);
 for(const el of $$('.motionPick,.timelineCtrl,.controlLine,.toneRow,.hint',output))extras.append(el);
 const bar=document.createElement('div');bar.className='fold9';bar.append(extras,controls);frame.after(bar);
 extras.ontoggle=()=>{const opt=storyOptions[id]||={};opt.settings=extras.open};
}

"use strict";
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const html=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('trama-'+key))??fallback}catch{return fallback}};
const keep=(key,value)=>{try{localStorage.setItem('trama-'+key,JSON.stringify(value));return true}catch{return false}};
const saved=new Set([read('saved',[])].flat().filter(id=>order.includes(id)));
const state={page:'web',collection:'',cat:'all',sort:'featured',view:read('view','grid')==='list'?'list':'grid',query:''};
const sorts={featured:'Destacados',new:'Novedades',pop:'Más buscados',alpha:'A a Z',code:'Con código',templates:'Con plantilla'};
const grid=$('#catalogue'),detail=$('#detail'),info=$('#info'),q=$('#q'),filters=$('#filters');
const guide=id=>!!methods[id].fields;
const target=id=>guide(id)?'plantilla':'código';
const title=id=>methods[id].title;
const ref=k=>`<a class="source" target="_blank" rel="noopener noreferrer" href="${sources[k][1]}">${icon('link',17)}${sources[k][0]}</a>`;
const num=n=>n.toLocaleString('es-BO');
const aliases={investigar:'investigacion',evaluar:'evaluacion',diseñar:'diseno',entrevista:'entrevistas',sombras:'sombra',tarjetas:'tarjeta',botones:'boton',pruebas:'prueba',microinteraccion:'microinteracciones',accesible:'accesibilidad',colors:'color',carga:'carga',colores:'color',vidrios:'vidrio',tipografias:'tipografia',gradientes:'gradiente'};
const extra={form:'formulario campos datos',grid:'estructura layout',motion:'animacion efectos movimiento',test:'evaluar pruebas usabilidad',ux:'planificar estrategia prototipo',ui:'estilo diseño visual',nav:'menu navegacion',research:'investigar usuarios',access:'accesibilidad wcag'};
const index=Object.fromEntries(order.map(id=>{const m=methods[id];return [id,fold([m.title,m.terms,webFx[id]?'gsap motion libreria biblioteca '+(webFx[id].story?'scroll suave lenis scrolltrigger':''):'',id==='ab'?'abtesting':'',m.goal,m.example,categories[m.category],extra[m.category],guide(id)?'ux guia plantilla':'ui codigo html css',demand[id]?.[1]].join(' '))]}));
let current='',mode='preview',currentValue,noticeTimer,variant='in';
const drafts={},requests={};
function notice(message){let n=messageEl;(document.querySelector('dialog[open]')||document.body).append(n);n.textContent=message;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),2400)}
function updateTheme(){
 const light=document.documentElement.dataset.theme==='light';
 $('#theme').innerHTML=icon(light?'moon':'sun',22);
 $('#theme').title='Usar tema '+(light?'oscuro':'claro');
 $('#theme').setAttribute('aria-label',$('#theme').title);
 $('meta[name=theme-color]').content=light?'#ffffff':'#000000';
}
$('#theme').onclick=()=>{let t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;try{localStorage.setItem('trama-theme',t)}catch{}updateTheme()};
function initial(id){return scenes[id].range.split('|')[3]||0}
const sceneStyle=(d,v)=>demoBase+'\n.scene{background:'+d.bg+';--v:'+Number(v)+'}\n'+d.css;
const sceneBody=d=>'<div class="scene">'+d.body+'</div>';
function sourceCode(id,value=initial(id)){
 if(webFx[id])return webSource(id,value,colors[id]).replace('<!doctype html>', '<!doctype html>\n<!-- '+shareText(id)+' -->');
 const d=scenes[id];
 const runtime=d.js?'('+d.js.toString()+')(sel=>document.querySelector(sel),sel=>Array.from(document.querySelectorAll(sel)));':'';
 return `<!doctype html>
<!-- ${shareText(id)} -->
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${html(title(id))} · Trama</title>
<style>
body{margin:0;min-height:100dvh;display:flex;justify-content:center;align-items:center;background:#181818}
.example{width:min(100vw,166.66666dvh,900px);aspect-ratio:5/3;overflow:hidden;overflow:clip;position:relative;contain:layout paint}
.example>.scene{position:absolute;top:0;left:0}
${sceneStyle(d,value).replace(/(?:autor12|casos13)\.webp/g,()=>fileImage(id,true)).replaceAll(/:host\(:hover\)/g,'.scene:hover').replaceAll('}', '}\n')}
</style>
</head>
<body>
<main class="example">
${sceneBody(d)}
</main>
<script>
const wrap=document.querySelector('.example');
const stage=document.querySelector('.scene');
function fit(){stage.style.transform='scale('+wrap.clientWidth/600+')'}
fit();
new ResizeObserver(fit).observe(wrap);
${runtime}
</script>
</body>
</html>`;
}
function template(id){const m=methods[id];return m.title+'\n\n'+m.fields.map(s=>s+'\n[Completar]').join('\n\n')+'\n\nPasos\n'+m.steps.map((s,i)=>(i+1)+'. '+s).join('\n')}
function promptFor(id){
 const m=methods[id];
 if(!guide(id))return animationPrompt(id,currentValue,colors[id]);
 return 'Quiero aplicar '+m.title+' en [describe tu producto] para [público y objetivo].\n\n'+m.goal+'\n\nPrepara una sesión que pueda ejecutar con mi equipo. Ayúdame a definir los criterios de decisión y las limitaciones. Usa estos campos en el entregable y deja en blanco todo dato que requiera evidencia real.\n\n'+m.fields.join(' · ')+'\n\nTen en cuenta estos pasos.\n'+m.steps.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\nReferencia ilustrativa\n'+m.example;
}
const art=(id,cls='')=>`<div class="art ${cls}" data-art="${id}" inert aria-hidden="true"></div>`;
function sizeArt(el,w,h){
 let stage=el.shadowRoot?.querySelector('.scene');
 if(!stage){players.get(el)?.resize?.(w);return}
 const scale=Math.max(w/600,h/360);
 stage.style.transform='translate('+((w-600*scale)/2)+'px,'+((h-360*scale)/2)+'px) scale('+scale+')';
}
const resizer=new ResizeObserver(entries=>entries.forEach(e=>sizeArt(e.target,e.contentRect.width,e.contentRect.height)));
function paint(el){
 if(el.shadowRoot?.childNodes.length)return;
 const key=el.dataset.art;
 if(!ready(key)){
  if(el.hasAttribute('aria-busy'))return;
  el.setAttribute('aria-busy','true');
  acquire(key).then(()=>{
   el.removeAttribute('aria-busy');
   if(el.isConnected&&(onScreen.has(el)||el.closest('dialog[open]'))){paint(el);if(players.has(el))allowMotion(el,players.get(el));wake()}
  },()=>{el.removeAttribute('aria-busy');if(el.isConnected)el.classList.add('retry')});return
 }
 el.classList.remove('retry');
 const d=scenes[key];
 const shadow=el.shadowRoot||el.attachShadow({mode:'open'});
 if(buildPreview(el,shadow,d.id))return;
 shadow.innerHTML='<style>'+sceneStyle(d,initial(d.id)).replaceAll(':host(:hover)',':host([data-hover])')+'</style>'+sceneBody(d);
 const r=el.getBoundingClientRect();sizeArt(el,r.width,r.height);resizer.observe(el);
 enhancePreview(el,shadow,d.id);
}
function saveLabel(id){return (saved.has(id)?'Quitar de guardados':'Guardar')+' · '+title(id)}
function saveBtn(id,cls='action'){
 return `<button class="${cls} ${saved.has(id)?'saved':''}" data-save="${id}" title="${saveLabel(id)}" aria-label="${saveLabel(id)}" aria-pressed="${saved.has(id)}">${icon('save')}</button>`
}
function updateSaves(){
 $('#savedNo').textContent=saved.size||'';
 $$('[data-save]').forEach(el=>{let id=el.dataset.save;el.classList.toggle('saved',saved.has(id));el.setAttribute('aria-pressed',String(saved.has(id)));el.title=saveLabel(id);el.setAttribute('aria-label',saveLabel(id))});
}
function changeSave(id){
 if(saved.has(id))saved.delete(id);else saved.add(id);
 let ok=keep('saved',Array.from(saved));
 if(state.page==='guardados')render();
 updateSaves();notice((saved.has(id)?'Método guardado':'Se quitó de guardados')+(ok?'':' · Solo en esta pestaña'));
}
function collCard([key,[name,desc,ids]]){
 return `<article class="card"><div class="mosaic">${ids.slice(0,3).map(id=>art(id)).join('')}</div><div class="cardInfo"><div><h2><a href="#coleccion/${key}">${name}</a></h2><p class="meta">${desc}</p></div><span class="qty">${ids.length}</span></div></article>`;
}
function scopeList(){
 if(state.page==='inspiracion')return list22();
 if(state.page==='guardados')return [...saved].reverse();
 if(state.collection==='premios'&&awardMode)return collections.premios[2].filter(id=>awardList[id].kind===awardMode);
 if(state.collection)return collections[state.collection][2];
 return state.page==='general'?generalIds:webIds;
}
function getList(){
 let items=[...new Set(scopeList())];
 const terms=fold(state.query).replace(/\ba b\b/g,'abtesting').split(' ').filter(Boolean);
 if(terms.length)items=items.filter(id=>terms.every(term=>index[id].includes(term)||index[id].includes(aliases[term]||term)));
 if(state.cat==='fresh')items=items.filter(id=>freshIds.includes(id));
 else if(state.page==='web'&&state.cat!=='all'&&owns(broadGroups,state.cat))items=items.filter(id=>webGroup(id)===state.cat);
 else if(state.cat==='uiGroup')items=items.filter(id=>!guide(id));
 else if(state.cat==='uxGroup')items=items.filter(guide);
 else if(state.cat!=='all')items=items.filter(id=>methods[id].category===state.cat);
 if(state.sort==='new')items=items.filter(id=>recent.includes(id));
 if(state.sort==='alpha')items.sort((a,b)=>title(a).localeCompare(title(b),'es'));
 if(state.sort==='pop')items=items.filter(id=>demand[id]).sort((a,b)=>demand[b][0]-demand[a][0]);
 if(state.sort==='code')items=items.filter(id=>!guide(id));
 if(state.sort==='templates')items=items.filter(guide);
 return items;
}
const trendNote='Estimaciones mensuales globales de Google para una selección de términos en inglés. Las cifras corresponden a las consultas, que también pueden usarse en otros contextos. No son datos en vivo ni exclusivos de Latinoamérica.';
function render(){
 if(typeof reset35==='function')reset35();
 $('#scope34').hidden=true;
 if(state.page!=='descubrir')$('#discover33').replaceChildren();
 if(state.page!=='estilos')$('#cases31').replaceChildren();
 document.body.dataset.area=state.page;
 $('#lessons').hidden=true;$('#lessons').replaceChildren();
 const isCollections=state.page==='colecciones'&&!state.collection, group=collections[state.collection],stats=state.collection==='buscados'||state.sort==='pop';
 const heading=state.page==='inspiracion'?'Inspiración':group?.[0]||(isCollections?'Colecciones':state.page==='guardados'?'Guardados':state.page==='web'?'Animaciones web':'Métodos de UI/UX');
 $('#title').textContent=heading;document.title=heading+' · Trama';
 $$('.menu a,.quick a').forEach(a=>{const active=a.hash==='#'+state.page||a.hash==='#descubrir'&&state.page==='inspiracion';if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('#backrow').hidden=!group;$('#current').textContent=heading;
 q.setAttribute('aria-label',state.page==='inspiracion'&&inDirectory24()?'Buscar sitios':'Buscar métodos');
 $('#siteGate24').hidden=state.page!=='web'||state.cat!=='sites';
 $('#styleGate31').hidden=state.page!=='web'||state.cat!=='blocks';
 if(state.page==='descubrir'){renderDiscover33();return}
 if(state.page==='estilos'){renderStyles31();return}
 if(state.page==='inspiracion'&&inDirectory24()){renderDirectory24();return}
 grid.setAttribute('aria-label','Catálogo de métodos');
 let list=getList();
 const emptySaved=state.page==='guardados'&&!saved.size;
 $('#actions').hidden=$('#filterLine').hidden=filters.hidden=isCollections||emptySaved;
 $('#filterLine').hidden=filters.hidden=!['web','general'].includes(state.page);
 const noFilters=isCollections||emptySaved||state.page==='inspiracion';
 if(state.page==='inspiracion'){$('#actions').hidden=true;inspire22()}
 const intro=stats&&!isCollections&&!emptySaved?trendNote+' '+ref('trend'):group?group[1]+(group[3]?ref(group[3]):''):state.page==='guardados'&&!emptySaved?'Tus métodos se guardan en este navegador.':isCollections?'Explora los métodos según lo que quieres conseguir.':'';
 $('#intro').hidden=!intro;$('#intro').innerHTML=intro+relatedBar(state.collection);
 const total=state.page==='web'&&state.cat!=='all'&&owns(broadGroups,state.cat)&&!state.query;
 $('#count').textContent=isCollections?Object.keys(collections).length:total?list.length+' / '+webIds.length:state.page==='web'&&!state.query?list.length+' ejemplos':list.length;
 $('#count').title=total?list.length+' en '+broadGroups[state.cat].toLowerCase()+' de '+webIds.length+' animaciones web':'';
 const labels={...sorts};
 q.placeholder=state.page==='inspiracion'?'Buscar en la selección…':state.page==='web'?'Buscar en toda la web…':'Buscar métodos...';
 if(state.page==='inspiracion'){delete labels.code;delete labels.new;delete labels.templates}
 if(state.page==='web'){delete labels.code;delete labels.new}
 if(state.collection==='buscados')delete labels.pop;
 if(state.collection==='novedades'){delete labels.new;labels.featured='Orden sugerido'}
 else if(state.collection==='buscados'){labels.featured='Mayor volumen';delete labels.pop}
 else if(state.collection) labels.featured='Orden sugerido';
 else if(state.page==='guardados') labels.featured='Más recientes';
 const scope=scopeList();
 for(const [name,fn] of Object.entries({pop:id=>!!demand[id],new:id=>recent.includes(id),code:id=>!guide(id),templates:id=>guide(id)})){
   if(state.sort!==name&&!scope.some(fn))delete labels[name];
 }
 $('#sortName').textContent=labels[state.sort];
 $('#sort').setAttribute('aria-label','Orden y contenido · '+labels[state.sort]);$('#sort').title=labels[state.sort];
 $('#options').innerHTML=Object.entries(labels).map(([key,name])=>`<button data-sort="${key}" aria-pressed="${state.sort===key}">${name}${state.sort===key?icon('check',18):''}</button>`).join('');
 basicFilters();
 const moreLink=$('#reelsLink');
 moreLink.href=state.page==='web'?'#coleccion/videos':'#coleccion/prof';
 moreLink.innerHTML=state.page==='web'?icon('play',15)+'<span>De los </span>videos':icon('star',16)+'<span>Más </span>usados';
 moreLink.setAttribute('aria-label',state.page==='web'?'De los videos':'Más usados');
 const nav=$('#goNext');
 const next=state.page==='web'&&({sites:'secciones',blocks:'efectos',fx:'sitios'})[state.cat];
 nav.hidden=!next;
 if(next){nav.href='#web/'+next;nav.innerHTML='Ver '+next+icon('next',16)}
 $('#grid').setAttribute('aria-pressed',String(state.view==='grid'));$('#list').setAttribute('aria-pressed',String(state.view==='list'));
 $('#clear').hidden=!state.query;$('kbd').hidden=!!state.query;
 clearGallery();resizer.disconnect();
 grid.className='catalogue '+(isCollections?'collections':state.view);
 grid.innerHTML=isCollections?Object.entries(collections).map(collCard).join(''):'';
 showing=isCollections?[]:list;drawn=0;showStats=stats;moreBtn.hidden=true;
 if(isCollections)bindGallery();else addGroup();
 $('#empty').hidden=isCollections||!!list.length;
 if(!isCollections&&!list.length){
  $('#empty').innerHTML=icon(emptySaved?'save':'search',37)+`<h2>${emptySaved?'Todavía no hay guardados':'No hay coincidencias'}</h2><p>${emptySaved?'Usa el marcador de una ficha para tenerla a mano.':'Prueba con «color», «pruebas» o «formulario», o quita los filtros activos.'}</p><button id="restart" class="primary">${emptySaved?'Explorar métodos':'Limpiar filtros'}</button>`;
  $('#restart').onclick=()=>{if(emptySaved)location.hash='web';else{resetFilters();if(state.page==='web')history.replaceState(null,'','#web');render()}};
 }
 if(!noFilters)checkFilters();
 updateSaves();
}
async function copyText(value,btn){
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true}catch{
  const temp=document.createElement('textarea');temp.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none';temp.value=value;(document.querySelector('dialog[open]')||document.body).append(temp);temp.focus();temp.select();
  try{ok=document.execCommand('copy')}catch{}temp.remove();btn?.focus({preventScroll:true})
 }
 if(ok){
  if(btn&&!btn.classList.contains('success')){const prev=btn.innerHTML;btn.classList.add('success');btn.innerHTML=icon('check',18)+(btn.classList.contains('action')?'':'Copiado');setTimeout(()=>{btn.innerHTML=prev;btn.classList.remove('success')},1600)}
  notice('Copiado al portapapeles');
 }else{
  if(!detail.open&&btn?.dataset.copy){const id=btn.dataset.copy;openByLink(id);if(current===id){mode=guide(id)?'template':'code';drawPlay()}}
  else if(mode==='preview'&&current){mode=btn?.id==='getPrompt'?'prompt':guide(current)?'template':'code';drawPlay()}
  if(btn?.id==='copyPractice')$('#learnCode').open=true;
  const e=btn?.closest('.recipe31')?.querySelector('textarea')||$('.editor');e?.focus();e?.select();notice('Texto seleccionado. Usa Copiar en tu dispositivo.');
 }
}
function previewDoc(id,val){
 if(webFx[id])return webSource(id,val,colors[id],true);
 const inject='<script>addEventListener("message",e=>{if(e.source===parent&&typeof e.data==="number"){stage.style.setProperty("--v",e.data);stage.dispatchEvent(new Event("ajuste"))}});<\/script>';
 return sourceCode(id,val).replace('</body>',inject+'</body>');
}
function drawPlay(startTransition=false){
 const id=current,m=methods[id],d=scenes[id],isGuide=guide(id);
 const promptKey=()=>[id,currentValue,colors[id]||'',webFx[id]?.story?chosenMotion(id):''].join('|');
 const tabs=[['preview',isGuide?'Ejemplo':'Vista previa'],['prompt','Prompt IA'],[isGuide?'template':'code',isGuide?'Plantilla':'Código']];
 if(webFx[id]?.transition)tabs.push(['css','Solo CSS']);
 if(!isGuide&&(!webFx[id]||mode==='code'||mode==='embed'))tabs.push(['embed','Insertar']);
 const exportData=()=>mode==='code'&&engine==='fragment'?ficha9(id):mode==='css'?'/* '+shareText(id)+' */\n'+shortCSS(id,currentValue,variant):mode==='embed'?snippet(id):mode==='prompt'?requests[promptKey()]??promptFor(id):isGuide?drafts[id]??template(id):librarySource(id,currentValue,mode==='code'?engine:'native');
 $('.tabs').innerHTML=tabs.map(([key,name])=>`<button data-mode="${key}" aria-pressed="${key===mode}">${name}</button>`).join('');
 const output=$('#output');let t='';
 if($('.art',output))resizer.unobserve($('.art',output));
 if(mode==='preview'){
  if(isGuide)t=art(id);
  else{
   t='<div class="frame"><iframe title="Demostración de '+m.title+'" sandbox="allow-scripts"></iframe></div>';
   if(d.range){
    const [name,min,max,,unit]=d.range.split('|');
    t+=`<div class="controlLine"><label for="adjust">${name}</label><input id="adjust" type="range" min="${min}" max="${max}" value="${currentValue}"><output for="adjust">${currentValue}${unit}</output><button id="resetControl" title="Restablecer" aria-label="Restablecer valor">${icon('reset',17)}</button></div>`;
   }
   if(d.tip)t+='<p class="hint">'+d.tip+'</p>';
  }
 }else{
  const editable=['template','prompt'].includes(mode);
  const hint=mode==='code'&&webFx[id]?engine==='fragment'?'Este fragmento forma parte del ejemplo. Elige HTML para obtener la página completa.':engineHints[engine]+(assetFile(id)?' Al copiar se incluye la imagen.':''):mode==='code'?'Este HTML funciona por sí solo. Descárgalo y ábrelo en un navegador.':mode==='css'?'Pega el CSS en tu hoja de estilos. Añade la clase indicada al elemento cuando quieras iniciar el movimiento.':mode==='embed'?'Pega el bloque en el HTML de tu página donde quieras mostrar la animación. Tu editor debe admitir iframes con srcdoc y JavaScript.':'Edita el texto y copia tu versión. Los cambios duran hasta recargar la página.';
  if(mode==='code'&&webFx[id]){
   t+=engineMenu(id).replace('</div>','<button data-engine="fragment" aria-pressed="'+(engine==='fragment')+'">'+(webFx[id].draw?'Solo JS':'Solo CSS')+'</button></div>');
   if(engine!=='native'&&engine!=='fragment')t+='<button class="demoLib" aria-pressed="false">'+tryLabel()+'</button>'
  }
  if(mode==='css')t+='<div class="variants">'+[['in','Entrada'],['out','Salida'],['loop','Ciclo']].map(([k,n])=>'<button data-variant="'+k+'" aria-pressed="'+(variant===k)+'">'+n+'</button>').join('')+'</div>';
  t+='<textarea class="editor '+(editable?mode:'code')+'" spellcheck="false" aria-label="'+(editable?'Texto editable':mode==='css'?'Código CSS':mode==='embed'?'Código para insertar':'Código HTML')+'" '+(editable?'':'readonly')+'>'+html(mode==='code'&&engine!=='fragment'?pretty9(exportData()):exportData())+'</textarea><p class="hint">'+hint+'</p>';
 }
 const noun=mode==='prompt'?'prompt':mode==='css'?'CSS':mode==='embed'?'bloque':target(id);
 t+=`<div class="tbar"><button class="primary" id="primary">${icon('copy',17)} Copiar ${noun}</button>${mode==='preview'&&isGuide?'<button class="tButton" data-mode="template">'+icon('pen',17)+' Editar plantilla</button>':mode==='template'||mode==='prompt'?'<button class="tButton" id="restore">'+icon('reset',17)+' Restablecer</button>':''}</div>`;
 output.innerHTML=t;
 if($('.demoLib',output))$('.demoLib',output).onclick=e=>tryLibrary(id,currentValue,e.currentTarget);
 if($('.art',output))paint($('.art',output));
 const iframe=$('iframe',output);
 if(iframe){
  if(webFx[id]?.story)$('.frame',output).insertAdjacentHTML('afterend',motionPick(id));
  inspectorExtras(id,iframe);configureStory(id,iframe);compact9(id);
  if(startTransition)iframe.addEventListener('load',()=>iframe.contentWindow.postMessage({seek:preferStill.matches?1:0,start:!preferStill.matches},'*'),{once:true});
  assignPreview(iframe,id,currentValue)
 }
 if($('#adjust')){
  const slider=$('#adjust');
  slider.oninput=()=>{currentValue=Number(slider.value);$('output',output).textContent=currentValue+d.range.split('|')[4];iframe.contentWindow.postMessage(currentValue,'*')};
  $('#resetControl').onclick=()=>{slider.value=initial(id);slider.oninput()};
 }
 if($('.editor',output)&&['template','prompt'].includes(mode)){
  const storage=mode==='template'?drafts:requests,draftKey=mode==='template'?id:promptKey();
  $('.editor',output).oninput=e=>storage[draftKey]=e.target.value;
  $('#restore').onclick=()=>{delete storage[draftKey];drawPlay()};
 }
 const asText=isGuide||mode==='prompt';
 const ext=mode==='code'&&engine==='fragment'?(webFx[id].draw?'js':'css'):mode==='css'?'css':mode==='embed'||asText?'txt':'html';
 $('#primary').onclick=e=>copyText(exportData(),e.currentTarget);
 $('.tbar',output).insertAdjacentHTML('beforeend','<button class="tButton download" id="download">'+icon('download',17)+' Descargar '+ext.toUpperCase()+'</button>');
 if(mode==='preview'&&webFx[id]){
  $('#download').hidden=true;
  $('#primary').insertAdjacentHTML('afterend','<button class="tButton" id="getPrompt">'+icon('copy',17)+' Copiar prompt</button>');
  $('#getPrompt').onclick=e=>copyText(requests[promptKey()]??promptFor(id),e.currentTarget)
 }
 $('#download').onclick=()=>{
   const url=URL.createObjectURL(new Blob([exportData()],{type:ext==='txt'?'text/plain':ext==='css'?'text/css':ext==='js'?'text/javascript':'text/html'+';charset=utf-8'}));
   const link=document.createElement('a');
   link.href=url;link.download='trama-'+id+(mode==='prompt'?'-prompt':mode==='code'&&engine!=='native'?'-'+engine:'')+'.'+ext;
   output.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(url),60000);
 };
}
function openDetail(id){
 if(!order.includes(id))return;
 if(needs(id,()=>{if(location.hash==='#metodo/'+id)openDetail(id)}))return;
 variant=methods[id].category==='leaveFx'?'out':'in';
 stopInline();clearPin();
 current=id;mode='preview';engine='native';currentValue=initial(id);
 if(history.state?.viewCode&&location.hash==='#metodo/'+id)mode=guide(id)?'template':'code';
 const m=methods[id],stat=demand[id],story=webFx[id]?.story;
 if(assetFile(id))loadPhotos(assetFile(id));
 detail.innerHTML=`<div class="dialogTop"><h2 id="dTitle">${m.title}</h2>${saveBtn(id,'iconBtn')}<button class="iconBtn" data-close aria-label="Cerrar ficha" autofocus>${icon('close')}</button></div>
 <div class="dialogGrid"><div class="play"><div class="tabs" role="group" aria-label="Contenido"></div><div id="output"></div></div><section class="notes">
 <span class="tag motionNote">${story?stylesByName[chosenMotion(id)]:categories[m.category]}</span><p class="lead">${story?storyLead(id):m.goal}</p><h3>Cómo aplicarlo</h3><ol>${steps9(id).map(s=>'<li>'+html(s)+'</li>').join('')}</ol>
 ${id==='sala16'?'<a href="Trama-apertura.html" download="Trama-apertura.html" class="tButton" id="introHTML">'+icon('download',17)+' Descargar entrada de Trama</a>':''}
 ${/(?:22|31|33)$/.test(id)?'<div class="credit22">Inspirado en '+sourceFor(id,m.ref)+'</div>':''}
 <details class="more9"><summary>Ejemplo y referencias</summary>${story?storyInfo(id):'<h3>Ejemplo práctico</h3><p>'+m.example+'</p>'}${/(?:22|31|33)$/.test(id)?'':sourceFor(id,m.ref)}${awardInfo(id)}
 <div class="creditBar"><button id="share">${icon('link',16)} Copiar enlace</button><button id="credit">${icon('copy',16)} Copiar crédito</button></div>
 ${stat?'<div class="popNote">La consulta «'+stat[1]+'» registra unas '+num(stat[0])+' búsquedas mensuales a nivel mundial según <a class="under" href="'+sources.trend[1]+'" target="_blank" rel="noopener noreferrer">The SEO Labs</a>.</div>':''}
 </details></section></div>`;
 $('#share').onclick=e=>copyText(linkFor(id),e.currentTarget);
 $('#credit').onclick=e=>copyText(shareText(id),e.currentTarget);
 if(!detail.open)detail.showModal();detail.scrollTop=0;drawPlay();document.title=m.title+' · Trama';
}
function showInfo(){
 info.innerHTML=`<div class="dialogTop"><h2 id="aboutTitle">Fuentes y criterios</h2><button class="iconBtn" data-dismiss aria-label="Cerrar">${icon('close')}</button></div>
 <div class="aboutBody"><p>Web reúne ${webIds.length} efectos animados con código descargable. General contiene ${generalIds.filter(id=>!guide(id)).length} ejemplos de interfaz y ${generalIds.filter(guide).length} métodos de UX con plantillas. Las demostraciones usan datos ilustrativos y algunas fotografías se generaron con IA. En cada ficha puedes copiar el crédito con su enlace directo. El icono de hoja activa el modo ligero para reducir el trabajo de las animaciones. Los guardados se conservan en el navegador.</p>
 <h3>Más buscados</h3><p>${trendNote} Para comparar sin mezclar proveedores se tomaron ${popular.length} consultas de una misma lista, ordenadas por su volumen estimado. La selección se revisó en diciembre de 2026. «Destacados» alterna temas por criterio editorial.</p>${ref('trend')}
 <h3>Uso profesional</h3><p>La colección de uso frecuente recoge técnicas incluidas en la encuesta UXPA de 2024. Mide el uso que declararon sus participantes.</p>${ref('study')}
 <h3>Guías de referencia</h3><p>Las fichas enlazan a lecturas para profundizar. Estas son algunas de las guías consultadas.</p>${['research','service','manual','double','checks','patterns','gov','css','design','system'].map(ref).join('')}
 <h3>Inspiración</h3><p>La galería de Nibble inspiró la exploración por tarjetas y el acceso al código. Trama ofrece implementaciones propias. Los sitios premiados y las bibliotecas aparecen como referencias de diseño.</p>${ref('nibble')}</div>`;
 info.showModal();info.scrollTop=0;
}
function filterEnd(){
 filters.classList.toggle('atEnd',filters.scrollLeft+filters.clientWidth>=filters.scrollWidth-3);
}
function checkFilters(){
 filters.classList.remove('cut');
 filters.classList.toggle('cut',filters.scrollWidth>filters.clientWidth+2);
 filterEnd();
}
filters.addEventListener('scroll',filterEnd,{passive:true});
window.addEventListener('resize',checkFilters);
document.fonts.ready.then(checkFilters);
function resetFilters(){
 state.cat='all';state.query='';state.sort='featured';q.value='';filters.scrollLeft=0;
}
function setMenu(open){
 $('#navigation').classList.toggle('open',open);
 $('#toggleMenu').setAttribute('aria-expanded',String(open));
 $('#toggleMenu').innerHTML=icon(open?'close':'menu');
}
function searchOpen(open){
 $('.top').classList.toggle('searching',open);
 $('#mobileSearch').innerHTML=icon(open?'close':'search');
 $('#mobileSearch').setAttribute('aria-label',open?'Cerrar búsqueda':'Buscar métodos');
 if(open){setMenu(false);q.focus();q.select()}
}
function sortOpen(open){
 $('#sort').setAttribute('aria-expanded',String(open));$('#options').hidden=!open;
}
function closeDetail(){
 if(history.state?.trama&&location.hash.startsWith('#metodo/')){
  const last=location.hash;
  history.back();
  setTimeout(()=>{if(detail.open&&location.hash===last&&history.state?.previous){history.replaceState(null,'',history.state.previous);route()}},260)
 }
 else{history.replaceState(null,'',webFx[current]?'#web/'+broadPath[webGroup(current)]:'#general');route()}
}
function route(){
 $('.other34').open=false;
 if($('#cinema').open)$('#cinema').close();
 sortOpen(false);setMenu(false);
 const [page,key]=location.hash.slice(1).split('/');
 if(page!=='panel'&&typeof closePanel==='function')closePanel();
 if(page==='coleccion'&&key==='premios'&&state.collection!=='premios')awardMode='';
 if(info.open&&!['github','recursos','integrar'].includes(page))info.close();
 if(page==='metodo'&&!order.includes(key)){
   history.replaceState(null,'','#web');
   route();notice('Esa ficha ya no está en la selección. Puedes explorar las que siguen disponibles.');return
 }
 if(page==='metodo'&&order.includes(key)){
  if(!grid.childElementCount&&state.page!=='estilos'&&state.page!=='descubrir'){state.page=webFx[key]?'web':'general';state.collection='';resetFilters();if(webFx[key])state.cat=webGroup(key);render()}
  openDetail(key);return;
 }
 if(page==='github'||page==='recursos'||page==='integrar'){
   if(detail.open){
    if($('.art',detail))resizer.unobserve($('.art',detail));
    detail.close();document.body.append(messageEl);detail.replaceChildren();current=''
   }
   if(state.page!=='web'||state.cat!=='all'||state.query||!grid.childElementCount){
    state.page='web';state.collection='';resetFilters();searchOpen(false);render();focusActive()
   }
   showSources(page==='integrar'?'kit':page==='github');return;
 }
 const closeOnly=detail.open;
 if(closeOnly){
  if($('.art',detail))resizer.unobserve($('.art',detail));detail.close();document.body.append(messageEl);$('#output').replaceChildren();detail.replaceChildren();current='';
 }
 if(page==='inspiracion'||page==='estilos'||page==='descubrir'){
  if(closeOnly&&state.page===page&&state.source===key){document.title=$('#title').textContent+' · Trama';return}
  const where=location.hash;
  Promise.all([acquireChunk('inspiracion'),page==='estilos'?acquireChunk('estilos31'):page==='descubrir'?acquireChunk('descubrir33'):null]).then(()=>{
   if(location.hash!==where)return;
   state.page=page;state.source=key;state.demos34=false;state.host31='';state.limit31=12;state.collection='';resetFilters();searchOpen(false);
   render();window.scrollTo(0,0)
  },()=>{
   if(location.hash!==where)return;
   history.replaceState(null,'','#web');route();notice('Vuelve a abrir Inspiración cuando tengas conexión.')
  });return;
 }
 if(page==='panel'){
  if(closeOnly&&state.page==='panel'&&$('#lessons .lamina')){document.title='Panel de diseño · Trama';return}
  state.page='panel';state.collection='';resetFilters();searchOpen(false);
  clearGallery();resizer.disconnect();grid.replaceChildren();showing=[];moreBtn.hidden=true;
  document.body.dataset.area='panel';document.title='Panel de diseño · Trama';
  for(const a of $$('.menu a,.quick a'))a.hash==='#panel'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  const section=$('#lessons');section.hidden=false;section.textContent='Preparando el panel…';
  acquireChunk('panel').then(()=>{if(location.hash==='#panel')return renderPanel(section)}).catch(()=>{if(location.hash!=='#panel')return;section.innerHTML='<button class="tButton">Volver a cargar el panel</button>';section.firstChild.onclick=route});
  window.scrollTo(0,0);return;
 }
 if(page==='cursos'||page==='curso'){
  state.page='cursos';state.collection='';resetFilters();searchOpen(false);
  clearGallery();resizer.disconnect();grid.replaceChildren();showing=[];moreBtn.hidden=true;
  document.body.dataset.area='cursos';
  $$('.menu a,.quick a').forEach(a=>{if(a.hash==='#cursos')a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const section=$('#lessons'),where=location.hash;
  section.hidden=false;section.textContent='Cargando cursos…';
  acquireChunk('cursos').then(()=>{if(location.hash===where)renderLessons(key)},()=>{
   if(location.hash===where){section.innerHTML='<button class="tButton">Volver a cargar los cursos</button>';$('button',section).onclick=route}
  });window.scrollTo(0,0);return;
 }
 const nextPage=(page==='colecciones'||page==='coleccion'&&owns(collections,key))?'colecciones':page==='guardados'?'guardados':page==='general'||page==='explorar'?'general':'web';
 const collection=page==='coleccion'&&owns(collections,key)?key:'';
 if(closeOnly&&state.page===nextPage&&state.collection===collection){document.title=$('#title').textContent+' · Trama';return}
 state.page=nextPage;state.collection=collection;resetFilters();searchOpen(false);
 if(nextPage==='web')state.cat=key==='nuevos'?'fresh':Object.keys(broadPath).find(k=>broadPath[k]===key)||Object.keys(motionUrls).find(k=>motionUrls[k]===key)||'all';
 render();focusActive();
 window.scrollTo(0,0);
}
function applyQuery(){
 if(state.page==='colecciones'&&!state.collection){
  state.page='general';history.pushState(null,'','#general');state.cat='all';state.sort='featured';
 }
 if(state.page==='web'){
  if(!state.query&&q.value)state.previousGroup=state.cat;
  state.cat=q.value?'all':state.previousGroup||'all';
 }
 state.limit31=12;state.query=q.value;render();window.scrollTo(0,0)
}
const messageEl=$('#notice');
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
if(/Mac|iPhone|iPad/.test(navigator.platform))$('kbd').textContent='⌘ K';
filters.addEventListener('wheel',e=>{if(e.deltaX||Math.abs(e.deltaY)<4||!e.shiftKey)return;if(filters.scrollWidth>filters.clientWidth){e.preventDefault();filters.scrollLeft+=e.deltaY}},{passive:false});
$('#about').onclick=showInfo;
$('#sort').onclick=()=>sortOpen($('#options').hidden);
$('#toggleMenu').onclick=()=>setMenu(!$('#navigation').classList.contains('open'));
$('#mobileSearch').onclick=()=>{let on=$('.top').classList.contains('searching');if(on){q.value='';applyQuery()}searchOpen(!on)};
$('#clear').onclick=()=>{q.value='';applyQuery();q.focus()};
q.oninput=applyQuery;
q.onkeydown=e=>{if(e.key==='Enter'){if(state.page==='descubrir'||state.page==='estilos'||state.page==='inspiracion'&&inDirectory24()){q.blur();return}let list=getList();if(list.length===1)openByLink(list[0]);else q.blur()}};
$('#view').onclick=e=>{let id=e.target.closest('button')?.id;if(!id)return;state.view=id;keep('view',id);render()};
function openByLink(id){
 history.pushState({trama:true,previous:location.hash||'#web'},'','#metodo/'+id);openDetail(id)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(!e.target.closest('#sorting'))sortOpen(false);
 const extra=$('.other34');if(!e.target.closest('.other34')||e.target.closest('.other34 a'))extra.open=false;
 if(e.target.closest('.other34 summary'))return;
 if(!e.composedPath().includes($('#toggleMenu'))&&$('#navigation').classList.contains('open'))setMenu(false);
 if((e.target===info||e.target===detail)){
  const rect=e.target.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)e.target===info?info.close():closeDetail()
 }
 if(!el)return;
 if(el.classList.contains('jump')){e.preventDefault();$('#main').focus();return}
 const data=el.dataset;
 if(data.codeView){const id=data.codeView;history.pushState({trama:true,viewCode:true,previous:location.hash||'#web'},'','#metodo/'+id);openDetail(id);return}
 if(data.estilo!==undefined){awardMode=data.estilo;render();const b=$('[data-estilo="'+awardMode+'"]');b?.focus({preventScroll:true});b?.scrollIntoView({block:'nearest',inline:'nearest'});return}
 if(['#recursos','#github'].includes(el.hash)&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();setMenu(false);showSources(el.hash==='#github');return}
 if(data.hub){showSources(data.hub==='kit'?'kit':data.hub==='repos');$('.hub [aria-pressed=true]').focus({preventScroll:true});return}
 if(el.hash?.startsWith('#metodo/')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();openByLink(el.hash.split('/')[1]);return
 }
 if(state.page==='estilos'&&el.hash==='#estilos'&&location.hash===el.hash){e.preventDefault();route();return}
 if(el.closest('.top')&&el.tagName==='A'&&el.hash===location.hash){e.preventDefault();route();return}
 if(data.repeat)el.closest('.card').querySelector('[data-play]').click();
 if(data.expand)expandEffect(data.expand);
 if(data.cat)selectTopic(data.cat);
 if(data.variant){variant=data.variant;drawPlay();$('.variants [aria-pressed=true]').focus({preventScroll:true})}
 if(data.sort){if(state.page==='web'&&state.cat!=='all')history.replaceState(null,'','#web');state.sort=data.sort;state.cat='all';sortOpen(false);$('#sort').focus();render()}
 if(data.save)changeSave(data.save);
 if(data.copy){let id=data.copy;if(needs(id,()=>{if(el.isConnected)el.click()}))return;copyText(guide(id)?drafts[id]??template(id):sourceCode(id),el)}
 if(data.engine){engine=data.engine;drawPlay();$('.engines [aria-pressed=true]').focus({preventScroll:true})}
 if(data.mode){mode=data.mode;if(engine==='fragment')engine='native';drawPlay();$('.tabs [aria-pressed=true]').focus({preventScroll:true})}
 if(el.hasAttribute('data-close'))closeDetail();
 if(el.hasAttribute('data-dismiss'))info.close();
});
info.onclose=()=>{if(info.open)return;document.body.append(messageEl);info.replaceChildren();if(['#github','#recursos','#integrar'].includes(location.hash)){history.replaceState(null,'','#web');if(state.page!=='web'||!grid.childElementCount)route()}};
detail.oncancel=e=>{e.preventDefault();closeDetail()};
document.addEventListener('keydown',e=>{
 if(detail.open||info.open||$('#cinema').open||$('#aperturaTrama'))return;
 if(e.key==='Escape'&&$('.other34').open){$('.other34').open=false;$('.other34 summary').focus();return}
 if(state.page!=='cursos'&&state.page!=='panel'&&(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&e.target!==q))){e.preventDefault();searchOpen(true);return}
 if(e.key==='Escape'){
  if(!$('#options').hidden){sortOpen(false);$('#sort').focus()}
  else if($('#navigation').classList.contains('open')){setMenu(false);$('#toggleMenu').focus()}
  else if(e.target===q&&q.value){e.preventDefault();$('#clear').click()}
  else{q.blur();searchOpen(false)}
 }
 if(e.key==='ArrowDown'&&e.target===$('#sort')){e.preventDefault();sortOpen(true);$('#options button').focus()}
});
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{if(e.key==='trama-saved'){saved.clear();for(const k of [read('saved',[])].flat())if(order.includes(k))saved.add(k);if(state.page==='guardados')render();else updateSaves()}});
$('#cinema').onclose=dismissCinema;setupGallery();updateTheme();
if(window.presentacion&&/^#(metodo|recursos|integrar|github)(\/|$)/.test(location.hash)){
 // Una visita a una ficha también necesita una galería bajo la última apertura.
 const key=location.hash.split('/')[1];
 if(location.hash.startsWith('#metodo/')&&order.includes(key)){
  state.page=webFx[key]?'web':'general';
  if(webFx[key])state.cat=webGroup(key);
  acquire(key).catch(()=>{});
 }
 render();window.presentacion.then(route)
}else route();


'use strict';
(()=>{
 const head=$('.heading'),tools=$('#actions'),line=$('#filterLine');
 const scene=document.createElement('div');scene.className='orbita13';scene.setAttribute('aria-hidden','true');
 scene.innerHTML='<canvas></canvas>';head.prepend(scene);
 const effect=document.createElement('a');effect.href='#metodo/sala16';effect.className='contactLink';effect.setAttribute('aria-label','Cómo se creó la entrada de Trama');effect.title='Explorar la animación de entrada';head.append(effect);
 const canvas=scene.firstChild,ctx=canvas.getContext('2d');
 let visible=false,job=0;
 // La cabecera es una estampa estática de la órbita. Solo se desplaza su contenedor.
 function render(){
  job=0;
  if(!visible||document.body.dataset.area!=='web')return;
  const W=scene.clientWidth,H=scene.clientHeight;
  if(!W||!H)return;
  const d=Math.min(devicePixelRatio||1,Math.max(1,Math.sqrt(2000000/(W*H))));
  if(canvas.width===Math.round(W*d)&&canvas.height===Math.round(H*d))return;
  canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  let seed=18871;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const delta=()=>rand()+rand()+rand()-1.5;
  ctx.fillStyle='#eff0f9';
  const compact=W<720;
  for(let j=0;j<W*.62;j++){
   const z=.6+rand();ctx.globalAlpha=rand()**2*.7;ctx.fillRect(rand()*W,rand()*H,z,z)
  }
  for(const side of [-1,1]){
   ctx.save();ctx.translate(W*.5,H*.5);
   ctx.scale(side,side);ctx.globalCompositeOperation='lighter';
   const w=W*.5,center=compact?.99:.83;
   const y=(v,n)=>H*((.33+(v-.68)*.1)*Math.sin((v-center)*6.6)+n*.41*(1.44-v));
   const glow=ctx.createRadialGradient(w*.84,0,1,w*.84,0,H*1.75);
   glow.addColorStop(0,'#d0b5ac26');glow.addColorStop(1,'#878ba000');
   ctx.globalAlpha=1;ctx.fillStyle=glow;ctx.fillRect(0,-H/2,w,H);
   for(let k=0;k<6;k++){
    const bias=(k-2.5)*.39;
    ctx.beginPath();
    for(let i=0;i<=125;i++){
     const f=.24+i/142,px=f*w,py=y(f,bias);
     i?ctx.lineTo(px,py):ctx.moveTo(px,py)
    }
    ctx.globalAlpha=k===3?.45:.18;ctx.strokeStyle=k%2?'#ffdec1':'#e6e8f3';ctx.lineWidth=.77;ctx.stroke();
    const X=compact?.8+k*.04:[.91,.63,.79,.54,.85,.71][k];
    const x=X*w,dy=y(X,bias);
    ctx.fillStyle='#fff4db';ctx.globalAlpha=.91;ctx.beginPath();ctx.arc(x,dy,k===2?3.1:1.7,0,Math.PI*2);ctx.fill();
    if(k===2||k===5){
     const light=ctx.createRadialGradient(x,dy,0,x,dy,19);light.addColorStop(0,'#fff5dbed');light.addColorStop(1,'#f0d4c200');
     ctx.fillStyle=light;ctx.fillRect(x-19,dy-19,38,38)
    }
   }
   for(let i=0;i<Math.min(lightMode?4300:12500,W*(lightMode?4.5:7));i++){
    const px=rand(),r=.19+px*.91,sp=rand(),k=delta()*(sp<.29?.078:sp<.73?.3:.89);
    const py=y(r,k)+delta()*H*.043+Math.sin(r*10+3*k)*H*.047;
    const z=.35+1.48*rand()**4;ctx.fillStyle=i%3?'#d5e0f2':'#f3d7b3';
    ctx.globalAlpha=Math.min(1,Math.max(0,(r-.3)*2))*rand()*.98;
    ctx.fillRect(r*w,py,z,z)
   }
   ctx.restore()
  }
 }
 function sync(){
  const web=document.body.dataset.area==='web';
  if(web){if(tools.parentElement!==line)line.append(tools);if(!job)job=requestAnimationFrame(render)}
  else if(tools.parentElement!==head)head.insertBefore(tools,effect);
  scene.classList.toggle('off',!visible||!web||paused||document.hidden||!!document.querySelector('dialog[open]'))
 }
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()}).observe(head);
 new ResizeObserver(()=>{if(!job)job=requestAnimationFrame(render)}).observe(scene);
 const watch=new MutationObserver(sync);watch.observe(document.body,{attributes:true,attributeFilter:['data-area']});
 for(const el of [$('#animate'),$('#lite'),...$$('dialog')])watch.observe(el,{attributes:true,attributeFilter:['open','aria-label','aria-pressed']});
 document.addEventListener('visibilitychange',sync);
 head.addEventListener('pointermove',ev=>{
  if(!visible||paused||ev.pointerType!=='mouse'||preferStill.matches)return;
  const r=head.getBoundingClientRect();scene.style.setProperty('--my',((ev.clientY-r.top)/r.height-.5)*16+'px');
  scene.style.setProperty('--mx',((ev.clientX-r.left)/r.width-.5)*24+'px')
 });
 head.addEventListener('pointerleave',()=>{scene.style.removeProperty('--my');scene.style.removeProperty('--mx')});
 sync()
})();

;(()=>{
 const heading=$('.heading'),title=$('#title');
 let glyphs=[],tweens=[],lenis=null,focused=null;
 const canMove=()=>!paused&&!preferStill.matches&&!document.hidden;
 function split(){
  if(document.body.dataset.area!=='web'){title.removeAttribute('aria-label');return}
  if(title.querySelector('.letter9'))return;
  const s=title.textContent;
  if(s!=='Animaciones web')return;
  title.setAttribute('aria-label',s);
  title.innerHTML=Array.from(s,(l,i)=>'<span aria-hidden="true" class="letter9" style="transition-delay:'+i*6+'ms">'+(l===' '?'&nbsp;':l)+'</span>').join('');
  glyphs=$$('.letter9',title);initTweens()
 }
 function initTweens(){
  if(!window.gsap)return;
  document.documentElement.classList.add('gsapActive');
  tweens=glyphs.map((node,i)=>gsap.quickTo(node,'y',{duration:.3+i*.016,ease:'power3.out'}))
 }
 let raf=0;
 function follow(pos,up){
  if(!glyphs.length)return;
  glyphs.forEach((el,i)=>{
   const val=up*Math.exp(-((pos-i)*(pos-i))/6);
   if(tweens[i])tweens[i](val);
   else el.style.transform='translateY('+val+'px)'
  })
 }
 function move(e){
  if(!canMove()||raf||document.body.dataset.area!=='web')return;
  const x=e.clientX,y=e.clientY;raf=requestAnimationFrame(()=>{
    raf=0;const b=title.getBoundingClientRect();if(b.width<1)return;
    follow((x-b.x)/b.width*glyphs.length-.5,Math.max(-10,Math.min(10,(y-b.y-b.height*.5)*.22)))
  })
 }
 function reset(){cancelAnimationFrame(raf);raf=0;follow(-100,0)}
 heading.addEventListener('pointermove',move,{passive:true});
 heading.addEventListener('pointerdown',move,{passive:true});
 for(const type of ['pointerleave','pointercancel','pointerup'])heading.addEventListener(type,reset);
 new MutationObserver(split).observe(title,{childList:true});split();
 grid.addEventListener('pointermove',e=>{
  if(!canMove()||e.pointerType!=='mouse'||state.view!=='grid')return;
  const c=e.target.closest('.player');
  if(!c||c.classList.contains('testing'))return;
  const b=c.parentNode.getBoundingClientRect();focused=c;
  c.style.setProperty('--turnX',((.5-(e.clientY-b.y)/(b.width*.6))*6.3).toFixed(2)+'deg');
  c.style.setProperty('--turnY',(((e.clientX-b.x)/b.width-.5)*8.4).toFixed(2)+'deg')
 },{passive:true});
 grid.addEventListener('pointerout',e=>{
  if(focused&&!focused.contains(e.relatedTarget)){focused.style.removeProperty('--turnX');focused.style.removeProperty('--turnY');focused=null}
 });
 function addon(src,cb){
  const tag=document.createElement('script');tag.fetchPriority='low';
  tag.integrity=huellaTrama(src);tag.crossOrigin='anonymous';tag.referrerPolicy='no-referrer';
  tag.async=true;tag.onload=cb;tag.src=src;
  document.head.append(tag)
 }
 function scrolling(){
  if(lenis&&(!canMove()||document.querySelector('dialog[open]'))){lenis.destroy();lenis=null}
  if(!window.Lenis||lenis||!canMove()||document.querySelector('dialog[open]')||!matchMedia('(pointer:fine)').matches)return;
  lenis=new Lenis({lerp:.145,smoothWheel:true,syncTouch:false,autoRaf:false,prevent:node=>node.tagName==='DIALOG'||node.id==='filters'||node.tagName==='TEXTAREA'});
  const live=lenis;
  let frame=0;
  function advance(t){frame=0;if(lenis!==live)return;live.raf(t);if(live.isScrolling)frame=requestAnimationFrame(advance)}
  live.on('virtual-scroll',()=>{if(!frame)frame=requestAnimationFrame(advance)});
  window.addEventListener('hashchange',()=>{if(live===lenis)live.scrollTo(window.scrollY,{immediate:true})},{once:true})
 }
 function ready(){
  if(preferStill.matches||navigator.connection?.saveData||!matchMedia('(pointer:fine)').matches)return;
  addon('https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js',()=>{initTweens();if(window.gsap&&canMove()&&glyphs.length)gsap.from(glyphs,{opacity:.5,rotationX:-24,duration:.5,stagger:.024,ease:'power2.out'})});
  addon('https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.min.js',scrolling)
 }
 const mo=new MutationObserver(scrolling);for(const el of [$('#animate'),...$$('dialog')])mo.observe(el,{attributes:true,attributeFilter:['open','aria-label']});
 document.addEventListener('visibilitychange',scrolling);
 // La apertura retira su dialog del documento. Activa el scroll también si Lenis ya llegó.
 window.presentacion?.then(scrolling);
 function onLoad(){
  Promise.resolve(window.presentacion).then(()=>{
   if(window.requestIdleCallback)requestIdleCallback(ready,{timeout:1100});else setTimeout(ready,130)
  })
 }
 if(document.readyState==='complete')onLoad();else window.addEventListener('load',onLoad,{once:true});
})()

