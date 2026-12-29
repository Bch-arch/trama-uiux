
'use strict';
(()=>{
 const head=$('.heading'),tools=$('#actions'),line=$('#filterLine');
 const scene=document.createElement('div');scene.className='orbita13';scene.setAttribute('aria-hidden','true');
 scene.innerHTML='<canvas></canvas>';head.prepend(scene);
 const effect=document.createElement('a');effect.href='#metodo/sala16';effect.className='contactLink';effect.setAttribute('aria-label','Cómo se creó la entrada de Trama');effect.title='Explorar la animación de entrada';head.append(effect);
 const canvas=scene.firstChild,ctx=canvas.getContext('2d');
 let visible=false,job=0;
 // La cabecera es una estampa estática de la órbita. Solo se desplaza su contenedor.
 function render(){
  job=0;
  if(!visible||document.body.dataset.area!=='web')return;
  const W=scene.clientWidth,H=scene.clientHeight;
  if(!W||!H)return;
  const d=Math.min(devicePixelRatio||1,Math.max(1,Math.sqrt(2000000/(W*H))));
  if(canvas.width===Math.round(W*d)&&canvas.height===Math.round(H*d))return;
  canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  let seed=18871;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const delta=()=>rand()+rand()+rand()-1.5;
  ctx.fillStyle='#eff0f9';
  const compact=W<720;
  for(let j=0;j<W*.62;j++){
   const z=.6+rand();ctx.globalAlpha=rand()**2*.7;ctx.fillRect(rand()*W,rand()*H,z,z)
  }
  for(const side of [-1,1]){
   ctx.save();ctx.translate(W*.5,H*.5);
   ctx.scale(side,side);ctx.globalCompositeOperation='lighter';
   const w=W*.5,center=compact?.99:.83;
   const y=(v,n)=>H*((.33+(v-.68)*.1)*Math.sin((v-center)*6.6)+n*.41*(1.44-v));
   const glow=ctx.createRadialGradient(w*.84,0,1,w*.84,0,H*1.75);
   glow.addColorStop(0,'#d0b5ac26');glow.addColorStop(1,'#878ba000');
   ctx.globalAlpha=1;ctx.fillStyle=glow;ctx.fillRect(0,-H/2,w,H);
   for(let k=0;k<6;k++){
    const bias=(k-2.5)*.39;
    ctx.beginPath();
    for(let i=0;i<=125;i++){
     const f=.24+i/142,px=f*w,py=y(f,bias);
     i?ctx.lineTo(px,py):ctx.moveTo(px,py)
    }
    ctx.globalAlpha=k===3?.45:.18;ctx.strokeStyle=k%2?'#ffdec1':'#e6e8f3';ctx.lineWidth=.77;ctx.stroke();
    const X=compact?.8+k*.04:[.91,.63,.79,.54,.85,.71][k];
    const x=X*w,dy=y(X,bias);
    ctx.fillStyle='#fff4db';ctx.globalAlpha=.91;ctx.beginPath();ctx.arc(x,dy,k===2?3.1:1.7,0,Math.PI*2);ctx.fill();
    if(k===2||k===5){
     const light=ctx.createRadialGradient(x,dy,0,x,dy,19);light.addColorStop(0,'#fff5dbed');light.addColorStop(1,'#f0d4c200');
     ctx.fillStyle=light;ctx.fillRect(x-19,dy-19,38,38)
    }
   }
   for(let i=0;i<Math.min(lightMode?4300:12500,W*(lightMode?4.5:7));i++){
    const px=rand(),r=.19+px*.91,sp=rand(),k=delta()*(sp<.29?.078:sp<.73?.3:.89);
    const py=y(r,k)+delta()*H*.043+Math.sin(r*10+3*k)*H*.047;
    const z=.35+1.48*rand()**4;ctx.fillStyle=i%3?'#d5e0f2':'#f3d7b3';
    ctx.globalAlpha=Math.min(1,Math.max(0,(r-.3)*2))*rand()*.98;
    ctx.fillRect(r*w,py,z,z)
   }
   ctx.restore()
  }
 }
 function sync(){
  const web=document.body.dataset.area==='web';
  if(web){if(tools.parentElement!==line)line.append(tools);if(!job)job=requestAnimationFrame(render)}
  else if(tools.parentElement!==head)head.insertBefore(tools,effect);
  scene.classList.toggle('off',!visible||!web||paused||document.hidden||!!document.querySelector('dialog[open]'))
 }
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()}).observe(head);
 new ResizeObserver(()=>{if(!job)job=requestAnimationFrame(render)}).observe(scene);
 const watch=new MutationObserver(sync);watch.observe(document.body,{attributes:true,attributeFilter:['data-area']});
 for(const el of [$('#animate'),$('#lite'),...$$('dialog')])watch.observe(el,{attributes:true,attributeFilter:['open','aria-label','aria-pressed']});
 document.addEventListener('visibilitychange',sync);
 head.addEventListener('pointermove',ev=>{
  if(!visible||paused||ev.pointerType!=='mouse'||preferStill.matches)return;
  const r=head.getBoundingClientRect();scene.style.setProperty('--my',((ev.clientY-r.top)/r.height-.5)*16+'px');
  scene.style.setProperty('--mx',((ev.clientX-r.left)/r.width-.5)*24+'px')
 });
 head.addEventListener('pointerleave',()=>{scene.style.removeProperty('--my');scene.style.removeProperty('--mx')});
 sync()
})();
