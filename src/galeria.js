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

