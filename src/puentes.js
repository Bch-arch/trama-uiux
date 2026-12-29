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
