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


const inspos22={"escala22":["Godly · LocalCan","https://godly.design/website/localcan/"],"ramas22":["Godly · Gumloop","https://godly.design/website/gumloop/"],"guion22":["Godly · Posts","https://godly.design/posts/"],"griffinCuenta22":["Godly.design · Griffin","https://godly.design/website/griffin/"],"agentworkNotas22":["Godly.design · Agentwork","https://godly.design/website/agentwork/"],"pulsoEquipo22":["Shadcn Space · Dashboard Shell","https://shadcnspace.com/blocks/dashboard-ui/dashboard-shell"],"tablaPlanes22":["Shadcn Space · Data Tables / TanStack Table","https://shadcnspace.com/blog/build-data-tables-using-shadcn-ui-tanstack-table"],"envioFactura22":["Shadcn Space · Button Group","https://shadcnspace.com/components/button-group"],"microchipTaller22":["Ripplix · Hover Drone CI","https://www.ripplix.com/library/hover-drone-ci-development-tools"],"capitalClara22":["Ripplix · Finance Scroll Showcase","https://www.ripplix.com/library/scroll-square-finance"],"menuAtlas22":["Ripplix · Categories Hover Trawelt","https://www.ripplix.com/library/categories-hover-trawelt-corporatemp4"],"capitulosValor22":["Ripplix · Features Scroll J Vers","https://www.ripplix.com/library/features-scroll-j-vers-marketing"],"bitacora22":["Design Spells · Flighty","https://designspells.com/spells/skeuomorphic-passport-with-flippable-pages-in-flighty"],"pase22":["Design Spells · Ghost Pass en Aave","https://designspells.com/spells/ghost-pass-animation-on-aave"],"orbe22":["Design Spells · selector de orbes en ElevenLabs","https://designspells.com/spells/orb-picker-in-elevenlabs"],"cotaFria22":["Tana Elephant · Prompt Motion Site","https://promptmotionsite.com/tana-elephant-sections"],"fueraCampo22":["Mirage · Prompt Motion Site","https://promptmotionsite.com/scrollhaus-mirage"],"turnoArcilla22":["Aurora Onboard · Prompt Motion Site","https://promptmotionsite.com/aurora-onboard"],"editorial22":["Refero · SSENSE, animación de imagen principal","https://refero.design/screens/e64a7413-87ec-4c29-bf0a-1bc767882e5e?app_id%5Bid%5D%5B%5D=212&source=search"],"conexion22":["Refero · Revolut, estado de carga y conexión","https://refero.design/screens/19f7febe-8b8f-4dc8-9dcb-0886807c8ad2?source=screenshots-similar-app-24796b60-cea3-49f3-a22c-9eec731fcdf3"],"plano22":["Recent · Website Transition","https://recent.design/i/wjy5a5w-website-case-study-transition"],"lamina22":["Recent · Button Film Peel","https://recent.design/i/y7fky88-save-button-film-peel"],"contactos22":["On-Scroll Column & Row Animations · Codrops","https://tympanus.net/Development/OnScrollColumnsRows/"],"contraforma22":["On-Scroll Shape Morph · Codrops","https://tympanus.net/Development/OnScrollShapeMorph/"],"copiar22":["Motion · botón de copia animado","https://motion.dev/examples/react-copy-button"]};
'use strict';
const bySource22=Object.fromEntries(bases22.flatMap(s=>s.ids.map(id=>[id,s])));
function selection22(){return bases22.find(s=>s.id===state.source)}
function list22(){return selection22()?.ids||seleccion22}
function inspire22(){
 const area=$('#inspire22'),selected=selection22(),source=selected||bases22[0];
 const destination=(url,name)=>'<a target="_blank" rel="noopener noreferrer" href="'+html(url)+'">'+html(name)+icon('link',14)+'</a>';
 const direct=(item)=>destination(item.url,item.label);
 const bar=key=>key?'#inspiracion/'+key:'#inspiracion';
 const chip=(id,name,n)=>'<a href="'+bar(id)+'" '+((selected?.id||'')===id?'aria-current="page"':'')+'>'+name+'<span>'+n+'</span></a>';
 if(area.dataset.key===(selected?.id||'all')&&area.childElementCount)return;
 area.dataset.key=selected?.id||'all';
 area.innerHTML='<nav aria-label="Filtrar por biblioteca">'+chip('','Selección',seleccion22.length)+bases22.map(s=>chip(s.id,s.name,s.ids.length)).join('')+'</nav>'+
 '<div class="sourceRow"><div class="primary22"><strong>'+source.name+'</strong>'+source.links.slice(0,3).map(direct).join('')+'</div>'+
 '<details><summary>'+icon('layers',17)+' Todas las bibliotecas</summary><div class="dir22">'+
 bases22.map(s=>'<section><h3><a href="'+bar(s.id)+'">'+s.name+' <span>'+s.ids.length+' con código</span></a></h3><div>'+s.links.map(direct).join('')+'</div></section>').join('')+
 '</div></details></div><p>'+ (selected?.id==='shadcn'?'Patrocinador de Godly. ':selected?.id==='recent'?'Aquí redirige godly.website. ':'')+
 'Las fichas incluyen código original de Trama. Los enlaces abren las referencias y algunas requieren una cuenta.</p>';
 const strip=area.querySelector('nav'),link=strip.querySelector('[aria-current]');
 if(link)strip.scrollLeft=Math.max(0,link.offsetLeft-strip.clientWidth/2+link.offsetWidth/2);
}
function credit22(id){
 const s=bySource22[id],record=inspos22[id];
 if(!s||!record)return '';
 return '<a class="origin22" target="_blank" rel="noopener noreferrer" title="'+html(record[0])+'" aria-label="Ver referencia de '+html(methods[id].title)+' en '+s.name+'" href="'+html(record[1])+'">'+s.name+icon('link',13)+'</a>';
}


