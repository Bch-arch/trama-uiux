"use strict";
if(!Object.hasOwn)Object.hasOwn=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const webFx={},generalIds=order.slice(),webCats={grains:'Partículas',surfaces:'Fondos',space3:'3D',letters:'Tipografía',mouse:'Cursores',hero:'Portadas',wipe:'Transiciones',scrolly:'Scroll'};
Object.assign(categories,webCats);
Object.assign(glyphs,{
 grains:'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="19" cy="17" r="2"/><circle cx="12" cy="12" r="1.6"/><path d="M5 7h.1M19 7h.1M12 20h.1"/>',
 surfaces:'<path d="M2 7q5-5 10 0t10 0M2 12q5-5 10 0t10 0M2 17q5-5 10 0t10 0"/>',
 space3:'<path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10"/>',
 letters:'<path d="M3 19 10 4l7 15M5 14h10M17 10q4-3 4 1v8m0-5q-6 .2-4 4 2 2 4-1"/>',
 mouse:glyphs.motion,hero:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h.1M9 6.5h.1"/>',
 wipe:'<circle cx="9" cy="12" r="7"/><circle cx="15" cy="12" r="7"/>',
 scrolly:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v5"/>',
 play:'<path fill="currentColor" stroke-width="1.3" d="M6 4q0-1.5 1.5-.7l13 7.9q1.1.8 0 1.6l-13 7.9Q6 21.5 6 20Z"/>',
 pause:'<rect x="5" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="15" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
 expand:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>'
});
function FX(id,category,title,color,terms,goal,steps,example,draw){
 const tip=category==='scrolly'?'Desliza en horizontal o usa las flechas para recorrer la escena. El recorrido también se reproduce solo.':category==='wipe'?'Pulsa la escena para lanzar la transición. Vuelve a tocar para repetirla.':category==='hero'?'Mueve el puntero y pulsa para volver a reproducir la portada.':'Mueve el puntero o desliza el dedo. Pulsa para repetir la animación.';
 methods[id]={id,title,category,goal,example,steps:steps.split('~'),ref:category==='wipe'?'animate':'frames',terms:terms+' web efecto animacion canvas '+(category==='grains'?'bolitas puntos particles pelotitas dot esfera ':'')+(category==='hero'?'landing page pagina sitio hero portada ':'')};
 const isPhoto=['retrato','liquida','galPeonza','nieve3D'].includes(id);
 if(isPhoto)draw.artURL='estudio.webp';
 webFx[id]={draw,color,asset:isPhoto?'estudio.webp':''};
 if(surveyPictures[id])webFx[id].asset=draw.artURL=surveyPictures[id];
 if(scoutLinks[id]||['paseoAutor','umbralAutor','espejoAutor'].includes(id))webFx[id].pack=surveyPictures[id]?'photoLab':'autorLab';
 const demoRef=scoutLinks[id]||({mapaTermico:'bencho',puntosPuente:'kobra',filamento:'tiktok2',retrato:'msites',liquida:'msites',galPeonza:'tiktok2',disparo:'tiktok2',galope:'tiktok2',nieve3D:'tiktok2'})[id];
 if(demoRef)methods[id].ref=demoRef;
 if(id.endsWith('9')){webFx[id].pack='proyeccion';methods[id].ref='aw3d'}
 const frameAsset={tunelViento9:'estampas11.webp',pistonArmonico9:'estampas11.webp',brazoRobot9:'estampas11.webp',helicoide9:'estampas11.webp',depthBloom9:'archivo211.webp',pleatOrbit9:'editorial11.webp',retrato:'archivo211.webp',fugaClub:'editorial11.webp',pomeloSoda:'producto11.webp',nidoSelva:'editorial11.webp',patioObra:'producto11.webp',ladoBDiscos:'producto11.webp',wipePixel:'revista11.webp',ajedrezTallado9:'editorial11.webp'}[id];if(frameAsset)webFx[id].asset=draw.artURL=frameAsset;
 if(id==='manos9'){webFx[id].pack='contacto';webFx[id].asset=draw.artURL='gesto.webp';methods[id].ref='postContact'}
 D(id,'#171717','<canvas></canvas>','','Velocidad|15|240|100|%',null,tip);
}
// Coordenadas lógicas independientes de la resolución de la pantalla.
function createMotion(canvas,draw,color,speed=100,mini=false,lite=false){
 const c=canvas.getContext('2d',{alpha:false});
 const {PI,sin,cos,abs,exp,sqrt,pow,floor,ceil,min,max,hypot,atan2,round,log}=Math,T=2*PI;
 const clamp=(v,l=0,h=1)=>max(l,min(h,v)),fract=v=>v-floor(v),smooth=v=>clamp(v)**2*(3-2*clamp(v)),mix=(a,b,f)=>a+(b-a)*f;
 function rnd(i){let n=Math.imul((i*1153+95819)|0,0x45d9f3b);n=Math.imul(n^n>>>16,0x45d9f3b);return ((n^n>>>16)>>>0)/4294967296}
 const cache={lite};
 let disposed=false;
 if(draw.artURL){
  const img=new Image();
  img.onload=()=>{if(disposed)return;cache.image=img;if(canvas.isConnected)drawNow()};
  img.src=draw.artURL
 }
 let t=draw.artURL?1.85:.78,tx=300,ty=180,x=300,y=180,manual=0,hit=0,hold=0,pressed=0,age=10,last=0;
 // Medidas reales de la tarjeta o del inspector. El modo ligero reduce
 // las partículas y la frecuencia de las vistas secundarias, nunca la densidad.
 function resize(width){
  if(!(width>0))return false;
  const w=min(mini?1440:2560,max(1,round(width*max(1,window.devicePixelRatio||1))));
  const h=max(1,round(w*.6));
  if(canvas.width===w&&canvas.height===h&&cache.sized)return false;
  canvas.width=w;canvas.height=h;
  c.setTransform(w/600,0,0,h/360,0,0);
  c.imageSmoothingEnabled=true;
  c.imageSmoothingQuality='medium';
  cache.sized=true;return true
 }
 resize(canvas.clientWidth||600);
 if(!c.roundRect)c.roundRect=function(x,y,w,h,r){const q=Math.min(Math.abs(w)/2,Math.abs(h)/2,Number(r)||0);this.moveTo(x+q,y);this.arcTo(x+w,y,x+w,y+h,q);this.arcTo(x+w,y+h,x,y+h,q);this.arcTo(x,y+h,x,y,q);this.arcTo(x,y,x+w,y,q);this.closePath()};
 function rect(a,b,w,h,col,r=0){c.fillStyle=col;if(r&&c.roundRect){c.beginPath();c.roundRect(a,b,w,h,r);c.fill()}else c.fillRect(a,b,w,h)}
 function dot(a,b,r,col){if(r<=0)return;c.beginPath();c.arc(a,b,r,0,T);c.fillStyle=col;c.fill()}
 function ring(a,b,r,col,w=1,start=0,end=T){if(r<=0)return;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(a,b,r,start,end);c.stroke()}
 function line(ax,ay,bx,by,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()}
 function curve(n,fn,col,w=1,fill=false){c.beginPath();for(let i=0;i<=n;i++){const p=fn(i/n,i);if(!i)c.moveTo(p[0],p[1]);else c.lineTo(p[0],p[1])}if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}}
 function label(str,a,b,size,col,font='Arial',weight=600,align='center'){
   c.fillStyle=col;c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillText(str,a,b)
 }
 function grad(a,b,d,e,...colors){const g=c.createLinearGradient(a,b,d,e);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function glow(a,b,r,col,p=1){const g=c.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,col);g.addColorStop(1,col.length===7?col+'00':'#00000000');const old=c.globalAlpha;c.globalAlpha*=clamp(p);rect(a-r,b-r,2*r,2*r,g);c.globalAlpha=old}
 function rot(X,Y,Z,u,v,w=0){let a=X*cos(u)-Z*sin(u),b=Z*cos(u)+X*sin(u),d=Y*cos(v)-b*sin(v);return [a*cos(w)-d*sin(w),a*sin(w)+d*cos(w),b*cos(v)+Y*sin(v)]}
 function project(A,cx=300,cy=180,f=620){const k=f/(f-A[2]);return [cx+k*A[0],cy+k*A[1],k]}
 function grain(n=1200){if(lite)return;c.fillStyle='#ffffff12';for(let i=0;i<n;i++)c.fillRect(600*rnd(i),360*rnd(i+5607),1.25,1.25)}
 function stars(n,col,rate=.06){if(lite)n*=.5;for(let i=0;i<n;i++){c.globalAlpha=.25+.6*(sin(i*4+t*1.7)+1)/2;dot(600*fract(rnd(i)+t*rate*rnd(i+804)),360*rnd(i+203),.4+1.05*rnd(i+23),col)}c.globalAlpha=1}
 // Encuadra una de las nueve fotografías de la hoja sin estirarla.
 function photo(n,a=0,b=0,w=600,h=360,zoom=1,offsetX=0,offsetY=0){
   const f=cache.image;if(!f)return;
   const W=f.naturalWidth/3,H=f.naturalHeight/3,s=min((W-8)/w,(H-8)/h)/max(1,zoom);
   const dx=clamp(offsetX,-1,1)*(W-w*s-8)/2,dy=clamp(offsetY,-1,1)*(H-h*s-8)/2;
   c.drawImage(f,(n%3+.5)*W-w*s/2+dx,(floor(n/3)+.5)*H-h*s/2+dy,w*s,h*s,a,b,w,h)
 }
 function print(txt,a,b,size,col='#fff',type='Arial',weight=500,align='left',tracking=-.045){
    c.save();if('letterSpacing' in c)c.letterSpacing=size*tracking+'px';label(txt,a,b,size,col,type,weight,align);c.restore()
 }
 function note(txt,a,b,col='#fff',align='left'){print(txt,a,b,14,col,'monospace',500,align,.027)}
 function drawNow(dt=0){
   if(hold<=0)t+=dt*speed/100;age+=dt;hold-=dt;manual-=dt;
   const l=1-exp(-dt*8);
   x+=((manual>0?tx:300+sin(t*1.13)*158+cos(t*.49)*45)-x)*l;
   y+=((manual>0?ty:180+sin(t*1.9)*82)-y)*l;
   const pulse=exp(-age*2.9),u=(x-300)/300,v=(y-180)/180;
   c.save();rect(0,0,600,360,'#171717');c.lineCap='round';c.lineJoin='round';
   draw({photo,print,note,c,t,dt,x,y,u,v,hit,age,pulse,pressed,ink:color,PI,T,sin,cos,abs,exp,sqrt,pow,floor,ceil,min,max,hypot,atan2,round,log,clamp,fract,smooth,mix,rnd,cache,rect,dot,ring,line,curve,label,grad,glow,rot,project,grain,stars,mini});
   c.restore();
 }
 function point(ev){
  const r=canvas.getBoundingClientRect();
  tx=clamp(600*(ev.clientX-r.left)/r.width,0,600);ty=clamp(360*(ev.clientY-r.top)/r.height,0,360);
  manual=2.4
 }
 function replay(ev){if(ev&&ev.clientX)point(ev);x=tx;y=ty;t=0;age=0;hit++;hold=0;drawNow(0)}
 function scrub(f){t=Math.max(0,f);hold=1.35;drawNow()}
 return {drawNow,replay,point,scrub,resize(w){if(resize(w))drawNow()},dispose(){disposed=true;canvas.width=canvas.height=1;cache.image=null},seek(v){t=v;drawNow()},get time(){return t},set speed(s){speed=s},set ink(i){color=i},set pressed(i){pressed=i},leave(){manual=0;pressed=0},advance(stamp){const dt=last?clamp((stamp-last)/1000,0,.075):0;last=stamp;drawNow(dt)}};
}


// El archivo exportado funciona sin bibliotecas ni conexión.
function runWeb(canvas,effect,color,speed,scrollMode,onState=()=>{}){
 const player=createMotion(canvas,effect,color,speed),pref=matchMedia('(prefers-reduced-motion: reduce)');
 new ResizeObserver(([entry])=>player.resize(entry.contentRect.width)).observe(canvas);
 let running=!pref.matches,visible=true,raf=0,origin=0,time=0,moved=false;
 const start=()=>{onState(running);cancelAnimationFrame(raf);if(running&&visible)raf=requestAnimationFrame(tick)};
 let previous=0;function tick(now){if(now-previous>=15){player.advance(now);previous=now}raf=requestAnimationFrame(tick)}
 function reset(e){running=true;player.replay(e);start()}
 function scrub(delta){player.scrub(player.time+delta)}
 canvas.onpointerdown=e=>{player.point(e);player.pressed=1;origin=e.clientX;time=player.time;moved=false;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{player.point(e);if(scrollMode&&e.buttons&&Math.abs(origin-e.clientX)>3){moved=true;player.scrub(time+(origin-e.clientX)*.03)}};
 canvas.onpointerleave=()=>player.leave();canvas.onpointerup=canvas.onpointercancel=()=>player.pressed=0;
 canvas.onclick=e=>{if(!moved)reset(e)};
 canvas.onkeydown=e=>{if(e.key===' '){running=!running;start()}else if(e.key==='Enter')reset(e);else if(e.key==='ArrowRight')scrub(.5);else if(e.key==='ArrowLeft')scrub(-.5);else return;e.preventDefault()};
 if(scrollMode)canvas.addEventListener('wheel',e=>{if(!e.ctrlKey&&canvas===document.activeElement){scrub((e.deltaY+e.deltaX)*.006);e.preventDefault()}},{passive:false});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;start()}).observe(canvas);
 pref.onchange=()=>{running=!pref.matches;start()};
 player.drawNow();start();
 return {player,toggle(v){running=v;start()},reset}
}
function webSource(id,speed,color,embedded=false){
 if(webFx[id].css)return cssDocument(id,speed,color,embedded);
 const f=webFx[id],m=methods[id];
 return '<!doctype html>\n<html lang="es"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+m.title+' · Trama</title>\n<style>body{margin:0;background:#171717;display:grid;place-items:center;min-height:100dvh}canvas{width:min(100vw,166.66666dvh);height:auto;aspect-ratio:5/3;touch-action:pan-y;cursor:crosshair}canvas:focus-visible{outline:2px solid white;outline-offset:-3px}</style></head>\n<body>\n<canvas tabindex="0" role="img" aria-label="'+m.title+'. Intro para repetir y espacio para pausar."></canvas>\n<script>\n// '+m.title+'\n// '+m.steps.join('\n// ')+'\nconst efecto = '+f.draw.toString()+';\n'+(f.asset?'efecto.artURL='+JSON.stringify(fileImage(id,true))+';\n':'')+'\n'+createMotion.toString()+'\n'+runWeb.toString()+'\nconst vista=runWeb(document.querySelector("canvas"),efecto,"'+(color||f.color)+'",'+Number(speed)+','+(m.category==='scrolly')+(embedded?',value=>parent.postMessage({running:value},"*")':'')+');\n'+
 (embedded?'addEventListener("message",e=>{if(e.source!==parent)return;const v=e.data;if(typeof v==="number")vista.player.speed=v;else if(v?.ink){vista.player.ink=v.ink;vista.player.drawNow()}else if(v?.reset)vista.reset();else if(typeof v?.play==="boolean")vista.toggle(v.play)});':'')+
 '\n</script></body></html>'
}

