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
const referencesCSS24=".toggle24{display:flex;gap:clamp(10px,2.5vw,24px);overflow-x:auto;white-space:nowrap;align-items:stretch;border-bottom:1px solid var(--border);margin:0 0 13px}\n.toggle24 a{font-size:1rem;letter-spacing:-.03em;font-weight:540;padding:12px 0;color:var(--sub);border-bottom:2px solid transparent}\n.toggle24 a[aria-current],.toggle24 a:hover{color:var(--fg);border-color:currentColor}\n#inspire22 .hint24{margin-top:10px;font-size:.94rem}\n.directory24{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap);align-items:stretch}\n.reference24{display:flex;flex-direction:column;min-width:0;overflow:hidden;overflow-wrap:anywhere;border-radius:18px;border:1px solid var(--border);background:var(--panel);content-visibility:auto;contain-intrinsic-size:auto 235px}\n.gallery24{contain-intrinsic-size:auto 350px}\n.visit24{position:relative;display:flex;flex-direction:column;gap:12px;padding:20px 20px 0;isolation:isolate}\n.visit24:focus-visible{outline-offset:-5px}\n.visit24 h2{font-size:clamp(1.55rem,2vw,2.2rem);font-weight:560;letter-spacing:-.056em;line-height:1.05;max-width:100%;text-wrap:balance}\n.tag24{color:var(--sub);font-size:.88rem;line-height:1.4;letter-spacing:-.01em}\n.cta24{font-size:.9rem;font-weight:520;color:var(--fg);text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--edge)}\n.gallery24 .visit24{overflow:hidden;min-height:clamp(154px,13vw,234px);justify-content:flex-end;padding-bottom:20px;color:#fff;background:#202020}\n.gallery24 .visit24 h2{font-size:clamp(2rem,2.9vw,3.7rem);max-width:100%;line-height:.98;letter-spacing:-.065em;font-weight:600}\n.gallery24 .cta24{color:#fff;text-decoration:none;padding:6px 12px;align-self:flex-start;border:1px solid #ffffff5c;border-radius:30px;background:#0005}\n.poster24,.poster24:after{position:absolute;inset:0;z-index:-1}\n.poster24{background-image:var(--sheet);background-size:306% auto;background-position:var(--x) var(--y);transform:scale(1.015)}\n.poster24:after{content:\"\";background:linear-gradient(30deg,#000d 0%,#0008 54%,#0000 100%)}\n.gallery24 .visit24:hover .cta24,.gallery24 .visit24:focus-visible .cta24{background:white;color:#090909}\n@media(hover:hover) and (prefers-reduced-motion:no-preference){.poster24{transition:transform .48s cubic-bezier(.2,.68,.28,1)}.visit24:hover .poster24,.visit24:focus-visible .poster24{transform:scale(1.075)}}\n.body24{display:flex;flex-direction:column;flex:1;padding:14px 20px 17px}\n.body24 p{color:var(--soft);line-height:1.45;letter-spacing:-.018em;margin:0 0 8px;font-size:1rem}\n.links24,.local24{display:flex;align-items:center;gap:0 16px;flex-wrap:wrap}\n.body24 a,.body24 summary{display:inline-flex;align-items:center;font-size:.91rem;font-weight:530;line-height:1.3;letter-spacing:-.016em;min-height:36px;color:var(--fg);cursor:pointer}\n.body24 summary{list-style:none;color:var(--sub);gap:7px}\n.body24 summary::-webkit-details-marker{display:none}\n.body24 summary:before{content:\"+\";font-size:1.1rem}\n.body24 details[open] summary:before{content:\"−\"}\n.local24{padding-top:6px;margin-top:auto;border-top:1px solid var(--edge)}.body24 details,.body24>.links24{margin-bottom:7px}\n.local24 a{color:var(--soft)}\n.body24 a:hover,.body24 summary:hover,.visit24:hover .cta24{text-decoration:underline;text-underline-offset:4px}\n@media(min-width:1750px){.directory24{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media(max-width:980px){.directory24{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:625px){.directory24{grid-template-columns:minmax(0,1fr)}.toggle24{gap:17px}.toggle24 a{font-size:.91rem}.body24 a,.body24 summary{min-height:41px}.gallery24 .visit24{min-height:162px}.gallery24 .visit24 h2{font-size:2.26rem}#inspire22 .hint24{font-size:.88rem}}\n@media(max-width:550px){#inspire22 nav[aria-label=\"Tipo de referencia\"]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-right:0;padding-right:0}#inspire22 nav[aria-label=\"Tipo de referencia\"] a{justify-content:center;padding-inline:5px}}\n@media(max-width:360px){.toggle24{gap:12px}.toggle24 a{font-size:.875rem}.body24{padding:12px 15px}.visit24{padding:16px 15px 0}.gallery24 .visit24 h2{font-size:1.95rem}}\n";
'use strict';
// Esta función se comparte entre la aplicación y la exportación del catálogo.
function makeIndex24(bases,libraries,sources,awards){
 const link=(label,url)=>({label,url});
 const gallery=(id,tip,cover,entry=0)=>{
  const s=bases.find(b=>b.id===id);
  return {name:s.name,url:s.links[entry].url,tip,cover,links:s.links,local:link('Ver demos','#inspiracion/'+id)};
 };
 const site=(name,url,tip,cover,paths=[],local)=>({name,url,tip,cover,links:paths.map(([label,path])=>link(label,path.startsWith('https:')?path:url+path)),local});
 const sitios=[
  gallery('godly','Recorre páginas completas y compara sus portadas, menús y llamadas a la acción.',0),
  site('Awwwards','https://www.awwwards.com/','Estudia cómo combinan el recorrido, la tipografía y el movimiento los sitios premiados.',8,[['Animación','websites/animation/'],['3D','websites/3d/'],['Scroll','websites/scrolling/'],['Tiendas','websites/e-commerce/']],link('Ver premiados','#inspiracion/premiados')),
  site('Nibble','https://nibble.lat/websites','Compara el tamaño de las imágenes y la distancia entre secciones antes de elegir una retícula.',3,[['Ficha del estudio','https://galavic.world/projects/nibble']]),
  gallery('spells','Busca el instante en que un gesto cambia la interfaz. Fíjate en qué ocurre al soltar el dedo.',2),
  gallery('refero','Sigue un mismo flujo en la web y en el teléfono. Compara qué controles siguen visibles.',5,1),
  gallery('ripplix','Aísla una interacción y examina su entrada, la pausa y la salida antes de reproducirla.',4,1),
  gallery('prompt','Relaciona cada ejemplo con las palabras que describen su cámara, ritmo y profundidad.',6),
  gallery('recent','Explora sitios y publicaciones. Mira cómo cambia la composición al pasar a una pantalla estrecha.',1,2),
  gallery('shadcn','Prueba bloques de producto y compara cómo mantienen la información al cambiar de estado.',7),
  gallery('codrops','Pasa del efecto al tutorial para entender el orden de las capas y las máscaras.',14),
  gallery('motion','Experimenta con gestos y transiciones en los ejemplos de React y JavaScript.',17),
  site('CSS Design Awards','https://www.cssdesignawards.com/','Compara la navegación y la respuesta al desplazamiento entre proyectos premiados.',11,[],link('Ver premiados','#inspiracion/premiados')),
  site('Siteinspire','https://www.siteinspire.com/','Compara dos portafolios y observa cómo las columnas marcan el orden de lectura.',12,[['Tipografía','websites/category/typographic'],['Portafolios','websites/category/portfolio'],['Composición','websites/category/unusual-layout'],['Tiendas','websites/category/e-commerce']]),
  site('Lapa Ninja','https://www.lapa.ninja/','Sigue una página de venta desde la primera promesa hasta el botón de compra.',13,[['Estudios','category/agency/'],['Tiendas','category/ecommerce/'],['Portafolios','category/portfolio/']]),
  site('Minimal Gallery','https://minimal.gallery/','Observa cómo el espacio en blanco y el contraste separan grupos sin añadir bordes.',15,[['Plantillas','templates/'],['Herramientas','tools/']]),
  site('One Page Love','https://onepagelove.com/','Estudia cómo contar una historia en una sola página y dónde colocar los enlaces internos.',9,[['Plantillas','templates']]),
  site('Hoverstat.es','https://www.hoverstat.es/','Explora navegaciones experimentales y piensa qué gesto sustituiría al cursor en móvil.',10),
  site('Curated Design','https://curated.design/','Compara cómo texto, fotografía y color presentan la personalidad de cada marca.',16)
 ];
 const proyectos=[
  ['LocalCan','www.localcan.com','Fíjate en el cambio de escala entre una ventana de producto y su contexto.','escala22'],
  ['Gumloop','www.gumloop.com','Sigue las conexiones de un flujo y observa cuándo se abre cada rama.','ramas22'],
  ['CodeRabbit','www.coderabbit.ai','Compara el espacio de cada función con el que ocupa el testimonio que la acompaña.'],
  ['AgentWork','agentwork.com','Observa cómo una anotación desvía la atención hacia un detalle de la interfaz.','agentworkNotas22'],
  ['Griffin','www.griffin.com','Mira cómo se ordenan las cifras y los movimientos de una cuenta.','griffinCuenta22'],
  ['Serro','serro.ai','Sigue la alineación de títulos y paneles en una retícula oscura.'],
  ['Auxia','www.auxia.io','Compara la primera llamada a la acción con la que cierra la página en móvil.'],
  ['Vessa','vessa.design','Revisa cómo se conserva la identidad visual entre precios y preguntas frecuentes.'],
  ['Lightspark','www.lightspark.com','Observa dónde una cita interrumpe el ritmo de los módulos oscuros.'],
  ['Pryzm','pryzm.design','Compara la jerarquía de los planes y las respuestas que resuelven dudas antes de contratar.'],
  ['Spade','spade.com','Fíjate en las diferencias de tamaño y peso que guían la lectura en una portada mínima.'],
  ['Deck','deck.co','Compara el contraste de los textos y el de las capturas sobre una superficie oscura.']
 ].map(([name,host,tip,demo])=>({name,url:'https://'+host+'/',tip,tag:'Godly',links:[link('Ver en Godly','https://godly.design/website/'+name.toLowerCase()+'/')],local:demo?link('Ver demo','#metodo/'+demo):undefined}));
 proyectos.splice(2,0,{name:'Samana Studio',url:'https://samanastudio.es/',tip:'Sigue la transición entre la lista de trabajos y una pieza visual a gran escala.',tag:'Estudio',links:[link('Proyectos','https://samanastudio.es/work/')],local:link('Ver colección','#coleccion/samana')});
 const premiados=Object.entries(awards).map(([id,a])=>({name:a.name,url:a.url,tip:a.note,tag:(a.type==='WOTD'?'CSS Design Awards':'Awwwards')+' · '+a.year+' · '+a.style,local:link('Ver técnica','#metodo/'+id)}));
 const herramientas=libraries.map(([id,tag,tip])=>({name:sources[id][0],url:sources[id][1],tip,tag,local:link('Ver colección','#coleccion/'+id)}));
 return {sitios,proyectos,premiados,herramientas};
}

'use strict';
document.head.append(Object.assign(document.createElement('style'),{textContent:referencesCSS24}));
const catalog24=makeIndex24(bases22,librariesUI,sources,awardList);
const sections24={sitios:'Galerías',proyectos:'Proyectos',premiados:'Premiados',herramientas:'Bibliotecas'};
const inDirectory24=()=>state.page==='inspiracion'&&owns(sections24,state.source);
const entries24=Object.entries(catalog24).flatMap(([section,items])=>items.map(item=>({
 item,section,terms:fold([sections24[section],item.name,item.url,item.tip,item.tag,...(item.links||[]).map(l=>l.label)].join(' '))
})));
function toggle24(active){
 return '<div class="toggle24"><a href="#descubrir">Descubrir</a><a href="#inspiracion" '+(!active?'aria-current="page"':'')+'>Demos<span> con código</span></a><a href="#estilos" '+(active==='estilos'?'aria-current="page"':'')+'>Estilos</a><a href="#inspiracion/sitios" '+(active===true?'aria-current="page"':'')+'>Sitios<span> de referencia</span></a></div>';
}
function reference24({item,section}){
 const {name,url,tag,tip,cover,links=[],local}=item;
 const destination=({label,url})=>'<a href="'+html(url)+'" '+(url.startsWith('#')?'class="internal24"':'target="_blank" rel="noopener noreferrer"')+'>'+html(label)+'</a>';
 const limit=links.length===4?4:3,more=links.slice(limit),art=cover!==undefined;
 const siteLabel=section==='premiados'?'Ver premio':'Visitar sitio';
 const image=art?'<div aria-hidden="true" class="poster24" style="--sheet:url('+(cover<9?'prisma':'proyectos')+'.webp);--x:'+([1,50,99][cover%3])+'%;--y:'+([1,50,99][Math.floor(cover%9/3)])+'%"></div>':'';
 return '<article class="reference24'+(art?' gallery24':'')+'"><a class="visit24" target="_blank" rel="noopener noreferrer" href="'+html(url)+'" aria-label="'+siteLabel+' · '+html(name)+'">'+
 image+(tag?'<span class="tag24">'+html(tag)+'</span>':'')+'<h2>'+html(name)+'</h2><span class="cta24">'+siteLabel+'</span></a>'+
 '<div class="body24"><p>'+html(tip)+'</p>'+
 (links.length?'<div class="links24">'+links.slice(0,limit).map(destination).join('')+'</div>':'')+
 (more.length?'<details><summary>Más secciones ('+more.length+')</summary><div class="links24">'+more.map(destination).join('')+'</div></details>':'')+
 (local?'<div class="local24">'+destination(local)+(name==='Godly'?destination({label:'Ver proyectos',url:'#inspiracion/proyectos'})+destination({label:'Explorar secciones',url:'#descubrir'}):'')+'</div>':'')+
 '</div></article>';
}
function renderDirectory24(){
 const key=state.source,area=$('#inspire22'),terms=fold(state.query).split(' ').filter(Boolean);
 const results=entries24.filter(r=>terms.length?terms.every(t=>r.terms.includes(t)):r.section===key);
 const heading='Sitios de referencia';
 $('#title').textContent=$('#current').textContent=heading;
 document.title=sections24[key]+' · '+heading+' · Trama';
 $('#actions').hidden=$('#filterLine').hidden=filters.hidden=$('#intro').hidden=$('#goNext').hidden=true;
 $('#count').textContent=results.length;
 $('#count').title=terms.length?'En todo el directorio':sections24[key];
 q.placeholder='Buscar sitios…';$('#clear').hidden=!state.query;$('kbd').hidden=!!state.query;
 const marker=terms.length?'search24':key;
 if(area.dataset.key!==marker){
  area.dataset.key=marker;
  const text=terms.length?'Resultados en las cuatro categorías.':{
   sitios:'Elige una galería o entra en una de sus secciones.',
   proyectos:'Entra al sitio original o revisa sus pantallas en Godly.',
   premiados:'Abre la ficha del premio o aprende la técnica con un ejemplo de Trama.',
   herramientas:'Visita la biblioteca original o explora su colección en Trama.'
  }[key];
  area.innerHTML=toggle24(true)+'<nav aria-label="Tipo de referencia">'+Object.entries(sections24).map(([id,title])=>
   '<a href="#inspiracion/'+id+'" '+(id===key&&!terms.length?'aria-current="page"':'')+'>'+title+'<span>'+catalog24[id].length+'</span></a>').join('')+
   '</nav><p class="hint24">'+text+' Algunos sitios requieren una cuenta.</p>';
  const strip=area.querySelector('nav'),active=strip.querySelector('[aria-current]');
  if(active)strip.scrollLeft=Math.max(0,active.offsetLeft-strip.clientWidth/2+active.offsetWidth/2);
  area.onclick=terms.length?e=>{if(e.target.closest('a')?.hash===location.hash){e.preventDefault();$('#clear').click()}}:null;
 }
 clearGallery();resizer.disconnect();showing=[];drawn=0;moreBtn.hidden=true;
 grid.className='directory24';grid.setAttribute('aria-label',heading);
 grid.innerHTML=results.map(reference24).join('');
 $('#empty').hidden=!!results.length;
 if(!results.length){
  $('#empty').innerHTML='<h2>No encontramos ese sitio</h2><button class="primary">Limpiar búsqueda</button>';
  $('#empty button').onclick=()=>$('#clear').click();
 }
}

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
 area.onclick=null;
 area.dataset.key=selected?.id||'all';
 area.innerHTML=toggle24(false)+'<nav aria-label="Filtrar por biblioteca">'+chip('','Selección',seleccion22.length)+bases22.map(s=>chip(s.id,s.name,s.ids.length)).join('')+'</nav>'+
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


