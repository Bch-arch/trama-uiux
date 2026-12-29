
// La pantalla permanece opaca hasta el último fotograma, incluso en el tema claro.
function aperturaTrama(imagen='origen13.webp',nombre='Trama.'){
 const root=document.documentElement,pantalla=document.createElement('dialog'),canvas=document.createElement('canvas');
 const original=root.style.overflow;
 const safe=document.createElement('style');
 safe.textContent=`html.intro13,html.intro13 body{background:#030305!important;overflow:hidden!important}
 html.intro13 body>*:not(#aperturaTrama),html.intro13 body:before,html.intro13 body:after{visibility:hidden!important}
 #aperturaTrama,#aperturaTrama::backdrop{background:#030305!important;opacity:1!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;animation:none!important;transition:none!important}
 #aperturaTrama{display:block;position:fixed;inset:0;height:100%;width:100%;margin:0;padding:0;overflow:hidden;border:0;outline:0;max-width:none;max-height:none;border-radius:0;touch-action:none;z-index:2147483647;box-shadow:none;transform:none}
 #aperturaTrama canvas{display:block;width:100%;height:100%}`;
 pantalla.setAttribute('aria-label',nombre);pantalla.id='aperturaTrama';pantalla.append(canvas);
 document.head.append(safe);root.classList.add('intro13');root.style.overflow='hidden';
 document.body.prepend(pantalla);pantalla.oncancel=e=>e.preventDefault();
 if(pantalla.showModal)pantalla.showModal();else pantalla.setAttribute('open','');
 const c=canvas.getContext('2d',{alpha:false}),foto=new Image();
 const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const cache={lite:innerWidth<600||(navigator.hardwareConcurrency||6)<=4||!!navigator.connection?.saveData};
 const duration=quiet?900:3650;
 let tick=0,closed=false,start=0,finish,W,H,timeout;
 const ready=new Promise(ok=>finish=ok),born=performance.now();
 function end(){
  if(closed)return;
  closed=true;cancelAnimationFrame(tick);clearTimeout(timeout);removeEventListener('resize',resize);
  foto.onload=null;foto.onerror=null;
  root.style.overflow=original;root.classList.remove('intro13');
  pantalla.close?.();pantalla.remove();safe.remove();
  root.classList.add('siteVisible13');
  finish()
 }
 function resize(){
  W=Math.max(1,pantalla.clientWidth||innerWidth);H=Math.max(1,pantalla.clientHeight||innerHeight);
  const d=Math.min(devicePixelRatio||1,2,Math.sqrt((cache.lite?880000:2000000)/(W*H)));
  canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  c.fillStyle='#030305';c.fillRect(0,0,W,H)
 }
 function draw(stamp){
  if(closed)return;
  if(!start&&(cache.image||quiet||stamp-born>300))start=stamp;
  const elapsed=Math.max(0,stamp-(start||stamp));if(elapsed>=duration){end();return}
  try{universoTrama({c,cache,W,H,t:elapsed/1000,nombre,quiet,portada:true})}
  catch(e){end();return}
  if(!quiet)tick=requestAnimationFrame(draw)
 }
 timeout=setTimeout(end,quiet?duration:duration+840);
 if(!quiet){
  foto.onload=()=>{cache.image=foto};
  foto.onerror=()=>{if(!start)start=performance.now()};
  foto.src=imagen
 }
 resize();addEventListener('resize',resize,{passive:true});tick=requestAnimationFrame(draw);
 document.fonts?.load('650 60px Inter').then(()=>{if(quiet&&!closed)draw(performance.now())}).catch(()=>{});
 return ready
}
