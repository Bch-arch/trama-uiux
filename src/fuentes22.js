'use strict';
// Los enlaces abren el índice original. Las fichas son ejercicios propios de Trama.
const bases22=[
 ['godly','Godly','escala22 ramas22 guion22 griffinCuenta22 agentworkNotas22','https://godly.design/',[
 ['Trending',''],['Websites','websites/'],['Posts','posts/'],['Herramientas','tools/'],['Recursos','resources/'],['Ofertas','deals/'],['Plantillas','templates/'],['Apps','screenshots/'],['Iconos de apps','icons/'],['Logos','logos/'],['Imágenes OG','og-images/'],['Portadas','hero/'],['Llamadas a la acción','cta/'],['Pies de página','footer/'],['Secciones','sections/']]],
 ['shadcn','Shadcn Space','pulsoEquipo22 tablaPlanes22 envioFactura22','https://shadcnspace.com/',[
 ['Bloques','blocks'],['Animados','animated-blocks'],['Componentes','components'],['Plantillas','templates'],['Dashboard','admin-dashboard'],['Páginas','pages'],['Catálogo','']]],
 ['ripplix','Ripplix','microchipTaller22 capitalClara22 menuAtlas22 capitulosValor22','https://www.ripplix.com/',[
 ['Explorar',''],['Apps y sitios','all-apps'],['Elementos','all-elements'],['Sectores','all-industries'],['Prompts','prompt-collection'],['Prompts gratuitos','free-prompt'],['Scroll','interaction/scroll-ui-animations'],['Portadas','interaction/hero-ui-animations']]],
 ['spells','Design Spells','bitacora22 pase22 orbe22','https://designspells.com/',[
 ['Explorar',''],['Panel en vivo','spells/real-time-dashboard-of-resend-s-emails-sent-over-the-bfcm-weekend'],['Historial por gesto','spells/swipe-and-hold-to-view-tab-history-and-navigate-back-on-dia'],['Tarjeta sorpresa','spells/christmas-card-and-gift-in-claude']]],
 ['prompt','Prompt Motion Site','cotaFria22 fueraCampo22 turnoArcilla22','https://promptmotionsite.com/',[
 ['Sitios y 3D',''],['Plantillas HTML','html-templates'],['UI Kit','ui-kit'],['Figma','?col=templates&figma=true'],['Guía','guide'],['Portafolios','nature-portfolio'],['Moda','fox-couture-hero'],['Video','ltx-video']]],
 ['refero','Refero','editorial22 conexion22','https://refero.design/',[
 ['Explorar',''],['Interfaces web','apps'],['Apps iOS','ios-apps'],['Cómo funciona','how-it-works'],['Diseño web','p/good-websites-design/']]],
 ['recent','Recent','plano22 lamina22','https://recent.design/',[
 ['Publicaciones',''],['Populares','?sort=popular'],['Sitios','websites'],['Lanzamientos','launch-videos'],['Imágenes OG','og-images'],['Capturas','app-store-screenshots'],['Iconos','app-icons'],['Herramientas','tools'],['Habilidades','skills'],['Empleo','jobs'],['Sobre Recent','info']]],
 ['codrops','Codrops','contactos22 contraforma22','https://tympanus.net/',[
 ['Artículos','codrops/'],['Columnas y filas','codrops/2023/08/15/on-scroll-column-row-animations/'],['Máscaras','codrops/2023/11/16/on-scroll-shape-morph-animations/']]],
 ['motion','Motion','copiar22','https://motion.dev/',[
 ['Ejemplos','examples'],['React','docs/react'],['JavaScript','docs/quick-start'],['Gestos','examples/js-use-transform'],['Pie de página','examples/react-footer-reveal']]]
].map(([id,name,ids,base,links])=>({id,name,ids:ids.split(' '),links:links.map(([label,path])=>({label,url:base+path}))}));
const seleccion22='escala22 microchipTaller22 guion22 bitacora22 pulsoEquipo22 contraforma22 ramas22 lamina22 griffinCuenta22 plano22 cotaFria22 orbe22 fueraCampo22 contactos22 agentworkNotas22 capitulosValor22 turnoArcilla22 editorial22 pase22 tablaPlanes22 capitalClara22 copiar22 menuAtlas22 envioFactura22 conexion22'.split(' ');

