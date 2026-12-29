// El fondo y los enlaces permanecen ocultos hasta que se abre el monitor.
// Devuelve el control a la página incluso si falla la imagen o el contexto.
function aperturaTrama(imagen,nombre='Trama.'){
 const root=document.documentElement,pantalla=document.createElement('dialog'),canvas=document.createElement('canvas');
 const c=canvas.getContext('2d',{alpha:true});
 if(!c)return Promise.resolve();
 const original=root.style.overflow;
 const safe=document.createElement('style');
 safe.textContent=`html.intro13,html.intro13 body{background:#030405!important;overflow:hidden!important}
 html.intro13 body>*:not(#aperturaTrama),html.intro13 body:before,html.intro13 body:after{visibility:hidden!important}
 #aperturaTrama,#aperturaTrama::backdrop{background:transparent!important;opacity:1!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;animation:none!important;transition:none!important}
 html.intro13 #aperturaTrama{background:#030405!important}
 #aperturaTrama{display:block;position:fixed;inset:0;height:100%;height:100dvh;width:100%;margin:0;padding:0;overflow:hidden;border:0;outline:0;max-width:none;max-height:none;border-radius:0;touch-action:none;z-index:2147483647;box-shadow:none;transform:none}
 #aperturaTrama:after{content:"";position:absolute;inset:0;pointer-events:none;opacity:var(--sombra,0);background:radial-gradient(ellipse 73.84% 73.84% at center,transparent 25%,#00000032 69.25%,#000106e6 100%)}
 #aperturaTrama canvas{display:block;width:100%;height:100%;pointer-events:none}`;
 pantalla.setAttribute('aria-label',nombre+' Sala de control');pantalla.id='aperturaTrama';pantalla.append(canvas);
 document.head.append(safe);root.classList.add('intro13');root.style.overflow='hidden';
 document.body.prepend(pantalla);pantalla.oncancel=e=>e.preventDefault();
 if(pantalla.showModal)pantalla.showModal();else pantalla.setAttribute('open','');
 const foto=new Image(),quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const mobile=matchMedia('(max-width: 700px), (max-height: 540px) and (pointer: coarse)').matches;
 const low=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4||!!navigator.connection?.saveData;
 // La viñeta se compone en una capa estática. El dibujo conserva los píxeles del panel.
 const cache={lite:mobile||low,vignetteCSS:true};
 let tick=0,closed=false,start=null,finish,W,H,timeout,opened=false;
 let slow=0,previous=0,sizeJob=0,lastDraw=-1,shadow=-1;
 const ready=new Promise(ok=>finish=ok);
 function end(){
  if(closed)return;
  closed=true;cancelAnimationFrame(tick);cancelAnimationFrame(sizeJob);clearTimeout(timeout);removeEventListener('resize',resize);
  foto.onload=foto.onerror=null;
  root.style.overflow=original;root.classList.remove('intro13');
  pantalla.close?.();pantalla.remove();safe.remove();cache.image=null;canvas.width=canvas.height=1;
  root.classList.add('siteVisible13');finish()
 }
 function size(){
  W=Math.max(1,pantalla.clientWidth||innerWidth);H=Math.max(1,pantalla.clientHeight||innerHeight);
  // Retina 3× también en teléfonos modestos. Protección para monitores ultragrandes.
  const d=Math.min(Math.max(1,window.devicePixelRatio||1),Math.max(1,Math.sqrt(4194304/(W*H))),4096/Math.max(W,H));
  const w=Math.max(1,Math.round(W*d)),h=Math.max(1,Math.round(H*d));
  if(canvas.width!==w)canvas.width=w;
  if(canvas.height!==h)canvas.height=h;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 }
 function paint(t){
  lastDraw=t;
  const fade=Math.max(0,Math.min(1,(t-3.1)/1.04));
  const alpha=cache.image ? 0.89*(1-fade*fade*(3-2*fade)) : 0;
  if(alpha!==shadow){pantalla.style.setProperty('--sombra',String(alpha));shadow=alpha}
  if(t>=4.71&&!opened){root.classList.remove('intro13');opened=true}
  try{camaraTrama({c,cache,W,H,t,nombre,entrada:true})}catch(e){end()}
 }
 function resize(){
  if(closed||sizeJob)return;
  sizeJob=requestAnimationFrame(()=>{
   sizeJob=0;
   if(closed)return;
   size();paint(quiet?3.09:start===null?0:Math.max(0,(performance.now()-start)/1000))
  })
 }
 function draw(stamp){
  if(closed)return;
  if(start===null)start=stamp;
  const elapsed=(stamp-start)/1000;
  if(elapsed>=5.65){end();return}
  // Conservar la duración aunque bajen los cuadros. Una pausa aislada no dispara el ahorro.
  const delta=previous?stamp-previous:0;
  previous=stamp;
  if(elapsed<3.75&&delta>0&&delta<180){
   slow=Math.max(0,slow+(delta>30?2:-1));
   if(slow>=12)cache.lite=true
  }
  // El título entre 4,58 y 4,81 s no cambia. En paneles de 90 Hz o más
  // evitamos dibujar dos veces la misma posición de cámara a intervalos mínimos.
  if(elapsed>=4.58&&elapsed<4.81&&lastDraw>=4.58){
   if(elapsed>=4.71&&!opened){root.classList.remove('intro13');opened=true}
  }else if(elapsed-lastDraw>=.009||elapsed===0)paint(elapsed);
  if(!closed)tick=requestAnimationFrame(draw)
 }
 timeout=setTimeout(end,quiet?1250:2400);
 size();paint(0);
 addEventListener('resize',resize,{passive:true});
 foto.onload=()=>{
  if(closed)return;
  cache.image=foto;lastDraw=-1;clearTimeout(timeout);
  timeout=setTimeout(end,quiet?850:6300);
  if(quiet)paint(3.09);else tick=requestAnimationFrame(draw)
 };
 foto.onerror=end;foto.fetchPriority='high';foto.decoding='async';
 foto.src=imagen||'archivo16.webp';
 document.fonts?.load('700 60px Inter').then(()=>{if(quiet&&!closed&&cache.image)paint(3.09)}).catch(()=>{});
 return ready
}
