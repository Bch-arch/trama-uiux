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

