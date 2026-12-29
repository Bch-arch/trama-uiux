// Cámara de la portada. Se preparan los planos una sola vez a partir del
// mismo WebP que usa el ejemplo interactivo. No hay bucle de dibujo por cuadro.
function aperturaTrama(imagen,nombre='Trama.'){
 const root=document.documentElement,screen=document.createElement('dialog');
 const original=root.style.overflow,style=document.createElement('style');
 style.textContent=`html.intro13,html.intro13 body{background:#030405!important;overflow:hidden!important}
 html.intro13 body>*:not(#aperturaTrama),html.intro13 body:before,html.intro13 body:after{visibility:hidden!important}
 #aperturaTrama,#aperturaTrama::backdrop{background:transparent!important;opacity:1!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;animation:none!important;transition:none!important}
 html.intro13 #aperturaTrama{background:#030405!important}
 #aperturaTrama{display:block;position:fixed;inset:0;height:100%;height:100dvh;width:100%;margin:0;padding:0;overflow:hidden;border:0;outline:0;max-width:none;max-height:none;border-radius:0;touch-action:none;z-index:2147483647;box-shadow:none;transform:none;contain:strict;color:#f3f1ee}
 #aperturaTrama :is(div,canvas){display:block;position:absolute;pointer-events:none;transform-origin:0 0;box-sizing:border-box;margin:0;padding:0;border:0;max-width:none;max-height:none}
 #aperturaTrama .placa{inset:0;background:#060709}
 #aperturaTrama .marca{display:flex;align-items:center;justify-content:center;width:200%;height:100%;top:0;white-space:nowrap;font:700 min(18vw,26vh) / 1 Inter,Arial,sans-serif;letter-spacing:-.061em;transform-origin:50% 50%;text-align:center}
 #aperturaTrama .marca span{color:#ffd5a0}
 #aperturaTrama .umbral{background:linear-gradient(0deg,#ffe3bc00,#ffe9d3 19%,#ffefd7 80%,#ffe3bc00);box-shadow:0 0 19px #ffc38b9c}`;
 screen.setAttribute('aria-label',nombre+' Sala de control');screen.id='aperturaTrama';
 document.head.append(style);root.classList.add('intro13');root.style.overflow='hidden';
 document.body.prepend(screen);screen.oncancel=e=>e.preventDefault();
 if(screen.showModal)screen.showModal();else screen.setAttribute('open','');
 const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const foto=new Image(),animations=[],surfaces=[];
 let closed=false,finish,timer,resizeJob,started=0,visible=false,W,H;
 const ready=new Promise(ok=>finish=ok);
 function clear(){
  for(const a of animations){a.onfinish=null;a.cancel()}
  animations.length=0;
  screen.replaceChildren();
  for(const el of surfaces)el.width=el.height=1;
  surfaces.length=0
 }
 function reveal(){
  if(visible)return;
  visible=true;root.classList.remove('intro13')
 }
 function end(){
  if(closed)return;
  closed=true;clearTimeout(timer);clearTimeout(resizeJob);
  removeEventListener('resize',resize);
  foto.onload=foto.onerror=null;reveal();clear();
  root.style.overflow=original;screen.close?.();screen.remove();style.remove();
  root.classList.add('siteVisible13');finish()
 }
 function div(parent,css=''){
  const el=document.createElement('div');el.style.cssText=css;parent.append(el);return el
 }
 // Ajustar las cajas CSS a la densidad evita crear texturas 3× para
 // superficies que ya contienen todos los píxeles de la fotografía.
 const d=Math.min(3,Math.max(1,window.devicePixelRatio||1));
 const px=n=>n/d+'px';
 function box(parent,x,y,w,h){
  return div(parent,'left:'+px(x)+';top:'+px(y)+';width:'+px(w)+';height:'+px(h))
 }
 function canvas(parent,x,y,w,h){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  el.style.cssText='left:'+px(x)+';top:'+px(y)+';width:'+px(w)+';height:'+px(h);
  parent.append(el);surfaces.push(el);
  const c=el.getContext('2d');if(!c)throw Error('Canvas');
  return c
 }
 const M=(x,y,k=1)=>'translate3d('+x+'px,'+y+'px,0) scale('+k+')';
 const curve='cubic-bezier(.65,0,.23,1)';
 function animate(el,frames,at,duration,easing='linear'){
  const a=el.animate(frames,{duration,delay:at,fill:'both',easing});
  animations.push(a);return a
 }
 function tween(el,from,to,at,length,easing=curve){
  return animate(el,[{transform:from},{transform:to}],at,length,easing)
 }
 function fade(el,from,to,at,length){
  return animate(el,[{opacity:from},{opacity:to}],at,length)
 }
 function resize(){
  if(closed||!started||visible)return;
  clearTimeout(resizeJob);
  resizeJob=setTimeout(()=>{
   if(closed||visible||!animations.length)return;
   if(Math.abs(screen.clientWidth-W)<3&&Math.abs(screen.clientHeight-H)<H*.11)return;
   const time=animations[0].currentTime??(performance.now()-started);
   if(time>=3470)return;
   prepare(time)
  },90)
 }
 function prepare(time=0){
  try{
   clear();W=screen.clientWidth||innerWidth;H=screen.clientHeight||innerHeight;
   if(quiet||!screen.animate){
    const k=Math.min(d,Math.sqrt(4194304/(W*H)));
    const c=canvas(screen,0,0,Math.round(W*k),Math.round(H*k));
    c.canvas.style.width=c.canvas.style.height='100%';
    c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0);
    camaraTrama({c,t:3.09,cache:{image:foto,lite:true},W,H,entrada:true,nombre});
    timer=setTimeout(end,760);return
   }
   const {min,max}=Math;
   const tall=Math.min(1,Math.max(0,(1.24-W/H)/.7));
   const unit=max(W/1672,H/(941+460*tall));
   const hd=foto.naturalHeight===3344,rx=foto.naturalWidth/1672,ry=foto.naturalHeight/(hd?3344:3002);
   const patch=(c,x,y,w,h,X=0,Y=0,A=w,B=h)=>c.drawImage(foto,x*rx,y*ry,w*rx,h*ry,X,Y,A,B);
   const scene=div(screen,'inset:0;overflow:hidden;background:#030406');
   const plane=()=>div(scene,'left:50%;top:50%;width:0;height:0');
   const room=plane(),operator=plane(),entrance=plane();
   // Dintel y hojas. Solo la superficie estática se recorta, sin máscaras animadas.
   const frame=canvas(entrance,-836,-464,1672,941);
   patch(frame,0,0,1672,941);
   frame.clearRect(452,119,768,687);
   const top=box(entrance,-836,-1114,1672,651),bottom=box(entrance,-836,476,1672,650);
   top.style.background='linear-gradient(#020305 45%,#0c0e10)';
   bottom.style.background='linear-gradient(#090a0b,#020305 35%)';
   const door=box(entrance,-384,-345,768,687);door.style.overflow='hidden';
   for(const dir of [-1,1]){
    const side=dir<0?0:384;
    const panel=canvas(door,side,0,384,687);
    patch(panel,452+side,119,384,687);
    panel.save();panel.translate(384-side,320);panel.scale(3,3);panel.translate(-20,-20);
    panel.fillStyle='#ece0cab5';
    panel.fill(new Path2D('M2 20 12 4h10L7 29a10 10 0 0 1-5-9Zm7 11L25 4h.8c3.6 0 6.2 1.7 7.6 4.2L17.1 36h-.7C13 36 10 34 9 31Zm11 5 15-25a10 10 0 0 1 3.1 10L29 36z'));
    panel.restore();
    panel.fillStyle='#eedab293';panel.fillRect(dir<0?382:0,0,2,687);
    tween(panel.canvas,M(0,0),M(dir*386/d,0),200,695,'cubic-bezier(.56,.01,.27,1)')
   }
   const unlock=box(entrance,518,-29,21,5);
   unlock.style.cssText+=';background:#fff8dc;box-shadow:0 0 10px #ff8c26';
   fade(unlock,0,1,80,100);
   const entryScale=unit*(1.02-.16*tall);
   const exitScale=max(W/734,H/624,entryScale*1.76);
   animate(entrance,[
    {offset:0,transform:M(8*unit,-6*unit,entryScale*d)},
    {offset:.41,transform:M(1,-8*unit,entryScale*d*1.1),easing:'cubic-bezier(.42,0,.64,.56)'},
    {offset:1,transform:M(0,0,exitScale*d)}
   ],0,1080);
   fade(entrance,1,0,995,90).onfinish=()=>entrance.remove();
   // Un fondo con perspectiva, una pared inmóvil y el operador en otro plano.
   const wall=canvas(room,-844,-736,1672,1450);
   wall.fillStyle='#06080b';wall.fillRect(0,0,1672,1450);
   for(let x=-1320;x<=3000;x+=46){
    wall.beginPath();wall.moveTo(x,0);wall.lineTo(844+(x-844)*.38,358);
    wall.strokeStyle='#191c20';wall.lineWidth=10;wall.stroke()
   }
   for(const [x,y,w] of [[844,94,342],[844,267,186]]){
    wall.fillStyle='#08090b';wall.fillRect(x-w*.5-10,y-6,w+20,18);
    wall.fillStyle='#d6d8d3';wall.fillRect(x-w*.5,y,w,5)
   }
   patch(wall,0,941,1672,941,0,350);
   const floor=wall.createLinearGradient(0,1170,0,1292);
   floor.addColorStop(0,'#03040600');floor.addColorStop(1,'#030406');
   wall.fillStyle=floor;wall.fillRect(0,1170,1672,280);
   const channels=[0,3,1,2,4,5,6,12,8,13,10,9,14,11,7];
   const coords=[[100,293],[414,275],[709,269],[998,276],[1295,281]];
   for(let i=0;i<15;i++){
    const n=channels[i],r=Math.floor(i/5),[x,w]=coords[i%5],y=[119,306,493][r],h=r===2?157:161;
    const tx=n%5*200+1,ty=1883+Math.floor(n/5)*120;
    patch(wall,tx,ty,198,118,x,y+350,w,h);
    const X=x-844,Y=y-386;
    if(i===7&&hd){
     // Las tres fotos ya están en la textura. El navegador rota las caras en 3D.
     const lens=box(room,X,Y,w,h);lens.style.cssText+=';overflow:hidden;background:#101216';
     const dial=canvas(lens,0,0,600,360);dial.canvas.style.width=dial.canvas.style.height='100%';
     dial.fillStyle='#fafafa';dial.font='600 23px Arial';dial.fillText('Archivo visual',22,38);
     dial.font='15px monospace';dial.fillText('ESTUDIO  /  06',448,37);
     dial.fillText('01   02   03   04   05   06',173,337);
     const radius=w*.525/d,axis=div(lens,'left:50%;top:50%;transform-style:preserve-3d;width:0;height:0');
     lens.style.perspective=radius*2+'px';
     for(let j=-1;j<=1;j++){
      const photo=canvas(axis,0,0,504,316);patch(photo,(j+3)%3*512+4,3014,504,316);
      photo.canvas.style.cssText+=';width:'+px(w*.584)+';height:'+px(h*.626)+';left:'+px(-w*.292)+';top:'+px(-h*.313)+';transform-origin:center;backface-visibility:hidden;transform:rotateY('+j*60+'deg) translateZ('+radius+'px)'
     }
     tween(axis,'translateZ('+-radius+'px) rotateY(0deg)','translateZ('+-radius+'px) rotateY(-60deg)',870,916);
    }else{
     const cell=box(room,X,Y,w,h);cell.style.overflow='hidden';
     const layer=canvas(cell,0,0,i===2&&hd?336:200,i===2&&hd?200:120);
     layer.canvas.style.width=layer.canvas.style.height='100%';
     if(i===2&&hd){
      patch(layer,1336,2802,336,200);layer.font='700 53px Arial';layer.fillStyle='#eff66f';layer.fillText('Element.',10,180)
     }else patch(layer,tx,ty+360,198,118,0,0,200,120);
     const at=600+(i*211)%940;
     fade(layer.canvas,0,1,at,390);
     tween(layer.canvas,'scale(1.12)','scale(1)',at,1240,'cubic-bezier(.18,.6,.19,1)')
    }
   }
   const monitor=box(room,-135,-80,269,161);monitor.style.background='#060709';
   fade(monitor,0,1,1820,400);
   const scan=box(monitor,0,79,269,2);scan.style.background='#ffe8c8';scan.style.transformOrigin='center';
   animate(scan,[{opacity:0,transform:'scaleX(0)'},{opacity:.84,transform:'scaleX(1)'},{opacity:0,transform:'scaleX(.48)'}],1810,380);
   const person=canvas(operator,-332,0,664,664);patch(person,1008,1888,664,664);
   const edge=person.createLinearGradient(0,516,0,664);
   edge.addColorStop(0,'#03040600');edge.addColorStop(1,'#030406');
   person.fillStyle=edge;person.fillRect(0,516,664,148);
   const shade=div(scene,'inset:0;background:radial-gradient(ellipse 73% 75% at center,transparent 25%,#0002 69%,#000106af 100%)');
   fade(shade,1,0,2420,890);
   // Las posiciones se calculan al montar la escena. El compositor interpola
   // únicamente transform y opacity, sin JavaScript en cada fotograma.
   const horizon=(-66-33*tall)*unit;
   const camera=[
    [0,-8,horizon,.423],[.14,-3,horizon-3,.48],[.26,6,horizon-6,.7],
    [.39,4,horizon+3,.852],[.58,-5,horizon+4,.962],[.68,-8,horizon,1.015],
    [.74,-8,horizon*.91,1.103],[.8,-6,horizon*.74,1.37],
    [.86,-4,horizon*.5,1.95],[.93,-1,horizon*.18,2.97],[1,0,0,3.94]
   ];
   animate(room,camera.map(([offset,x,y,k])=>({offset,transform:M(x*unit,y,k*unit*d)})),0,3400);
   const personKey=(offset,x,y,w)=>({offset,transform:M(x*unit,horizon+y*unit,w*unit*d/664)});
   animate(operator,[
    personKey(0,-18,12,166),personKey(.28,-41,19,249),personKey(.47,-84,36,429),
    personKey(.68,-127,49,540),personKey(.756,-174,64,618),personKey(.83,-290,110,775),
    personKey(.895,-564,226,1100),personKey(1,-1910,710,1740)
   ],0,3030);
   const dark=div(scene,'inset:0;background:#060709');
   fade(dark,0,1,2840,535);
   // Dos mitades con texto real mantienen la marca nítida al abrir el sitio.
   for(const side of [-1,1]){
    const leaf=div(screen,'top:0;bottom:0;width:50%;overflow:hidden;left:'+(side<0?0:50)+'%');
    const plate=div(leaf);plate.className='placa';fade(plate,0,1,3350,65);
    const title=div(leaf,'left:'+(side<0?0:-100)+'%');title.className='marca';
    const dot=document.createElement('span');dot.textContent=nombre.endsWith('.')?'.':'';
    title.append(document.createTextNode(nombre.replace(/\.$/,'')),dot);
    const size=min(W*.18,H*.26),initial=min(.72,49*unit/size);
    fade(title,0,1,2060,310);
    const keys=camera.filter(row=>row[0]>=.58).map(([o,x,y,k])=>{
     const q=Math.max(0,(o-.68)/.32);
     return {offset:min(1,(o-.58)/.42),transform:M(x*unit,y,initial+(1-initial)*q*q*(3-2*q))}
    });
    animate(title,keys,1972,1428);
    const seam=div(leaf,'top:0;height:100%;width:1px;'+(side<0?'right:0':'left:0')+';transform-origin:center');
    seam.className='umbral';
    animate(seam,[{opacity:0,transform:'scaleY(0)'},{opacity:1,transform:'scaleY(1)',offset:.235},{opacity:0,transform:'scaleY(1)'}],3630,800);
    const split=tween(leaf,M(0,0),'translate3d('+(side*101)+'%,0,0) scale(1)',3820,625,'cubic-bezier(.75,0,.16,1)');
    if(side===1)split.onfinish=end
   }
   // Preparar la galería mientras las dos placas aún cubren todo el fondo.
   const cover=fade(scene,1,0,3420,16);
   cover.onfinish=()=>{scene.remove();reveal()};
   if(time>0)for(const a of animations)a.currentTime=time
  }catch(e){end()}
 }
 const loader=div(screen,'inset:0;display:grid;place-items:center;background:#030405');
 loader.innerHTML='<svg width="48" height="48" viewBox="0 0 40 40" aria-hidden="true"><path fill="#f4e8d6" d="M2 20 12 4h10L7 29a10 10 0 0 1-5-9Zm7 11L25 4h.8c3.6 0 6.2 1.7 7.6 4.2L17.1 36h-.7C13 36 10 34 9 31Zm11 5 15-25a10 10 0 0 1 3.1 10L29 36z"/></svg>';
 timer=setTimeout(end,2350);
 foto.onload=()=>{
  if(closed)return;
  clearTimeout(timer);timer=setTimeout(end,5100);started=performance.now();
  prepare();if(!closed)addEventListener('resize',resize,{passive:true})
 };
 foto.onerror=end;foto.fetchPriority='high';foto.decoding='async';foto.src=imagen||'archivo16.webp';
 document.fonts?.load('700 60px Inter').catch(()=>{});
 return ready
}
