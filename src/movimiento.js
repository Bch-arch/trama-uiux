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

