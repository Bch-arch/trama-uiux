'use strict';
// Los cuatro ajustes se pueden combinar en el mismo fragmento.
function letrasDeTrama(){
 const mover=el=>{
  if(el.dataset.dividido||el.children.length||!el.textContent.trim())return;
  const original=el.textContent,letters=[];
  el.dataset.dividido='1';el.setAttribute('aria-label',original);
  const fragment=document.createDocumentFragment();
  for(const word of original.split(/(\s+)/)){
   if(!word.trim()){fragment.append(word);continue}
   const group=document.createElement('span');group.style.display='inline-block';group.setAttribute('aria-hidden','true');
   const chars=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('es',{granularity:'grapheme'}).segment(word),v=>v.segment):Array.from(word);
   for(const char of chars){
    const n=document.createElement('span');n.textContent=char;n.style.display='inline-block';group.append(n);
    const change=window.gsap?gsap.quickTo(n,'y',{duration:.3+letters.length*.006,ease:'power3.out'}):value=>{n.style.transform='translateY('+value+'px)'};
    if(!window.gsap)n.style.transition='transform .22s ease-out';
    letters.push({n,change})
   }
   fragment.append(group)
  }
  el.replaceChildren(fragment);
  let bounds=[],job,x,y;
  function measure(){bounds=letters.map(({n})=>{const r=n.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.height]})}
  function follow(e){
   x=e.clientX;y=e.clientY;
   if(!bounds.length)measure();
   if(job)return;
   job=requestAnimationFrame(()=>{
    job=0;
    letters.forEach(({change},i)=>{
     const [a,b,h]=bounds[i],d=Math.hypot(x-a,y-b)/Math.max(1,h);
     change(Math.exp(-d*d)*Math.min(h*.21,14)*(y>b?1:-1))
    })
   })
  }
  function reset(){cancelAnimationFrame(job);job=0;bounds=[];letters.forEach(({change})=>change(0))}
  el.addEventListener('pointerenter',measure);
  for(const type of ['pointerdown','pointermove'])el.addEventListener(type,follow,{passive:true});
  for(const type of ['pointerup','pointercancel','pointerleave'])el.addEventListener(type,reset)
 };
 document.querySelectorAll('[data-letras]').forEach(mover)
}
function planoDeTrama(){
 for(const el of document.querySelectorAll('[data-plano]')){
  let r;
  const tilt=e=>{
   if(!r)r=el.getBoundingClientRect();
   const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   el.style.transform='perspective(900px) rotateX('+(-y*15)+'deg) rotateY('+(x*19)+'deg)';
  };
  const reset=()=>{el.style.transform='';r=null};
  for(const type of ['pointerdown','pointermove'])el.addEventListener(type,tilt,{passive:true});
  for(const type of ['pointerup','pointercancel','pointerleave'])el.addEventListener(type,reset)
 }
}
function desplazarTrama(){
 const root=document.documentElement;
 if(!window.Lenis||!matchMedia('(pointer:fine)').matches||root.classList.contains('lenis'))return;
 const smooth=new Lenis({lerp:.14,syncTouch:false,autoRaf:false,prevent:el=>el.closest('dialog,textarea,[data-lenis-prevent]')});
 if(window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  smooth.on('scroll',ScrollTrigger.update)
 }
 let raf=0;
 function tick(ms){raf=0;smooth.raf(ms);if(smooth.isScrolling)raf=requestAnimationFrame(tick)}
 smooth.on('virtual-scroll',()=>{if(!raf)raf=requestAnimationFrame(tick)});
 addEventListener('pagehide',e=>{if(!e.persisted){cancelAnimationFrame(raf);smooth.destroy()}},{once:true})
}
function utilidades9(keys){
 const has=k=>keys.includes(k),css=[],actions=[],scripts=[],refs=[];
 if(has('letras')||has('scroll'))scripts.push('gsap@3.15.1/dist/gsap.min.js');
 if(has('letras')){
  refs.push('Añade data-letras a un título de texto sin etiquetas interiores.');
  actions.push('('+letrasDeTrama.toString()+')();')
 }
 if(has('plano')){
  refs.push('Añade data-plano a la tarjeta y data-relieve al contenido que sobresale.');
  css.push('[data-plano]{transform-style:preserve-3d;transition:transform .22s ease-out}\n[data-plano] [data-relieve]{transform:translateZ(26px)}');
  actions.push('('+planoDeTrama.toString()+')();')
 }
 if(has('vidrio')){
  refs.push('Añade data-vidrio al panel sobre una imagen o un fondo de color.');
  css.push('[data-vidrio]{color:#fff;background:#142331;border:1px solid #ffffff52;border-radius:1.15em;box-shadow:inset 0 1px #ffffff38,0 14px 38px #08162824}\n@supports((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){\n[data-vidrio]{background:linear-gradient(135deg,#1a3247a8,#04142380);-webkit-backdrop-filter:blur(18px) saturate(130%);backdrop-filter:blur(18px) saturate(130%)}\n}\n@media(prefers-reduced-transparency:reduce){[data-vidrio]{background:#142331}}')
 }
 if(has('scroll')){
  refs.push('El scroll suave actúa en escritorio. Conserva el gesto nativo del teléfono.');
  scripts.push('gsap@3.15.1/dist/ScrollTrigger.min.js','lenis@1.3.32/dist/lenis.min.js');
  css.push('html.lenis,html.lenis body{height:auto}\nhtml.lenis{scroll-behavior:auto}\n[data-lenis-prevent]{overscroll-behavior:contain}');
  actions.push('('+desplazarTrama.toString()+')();')
 }
 if(has('plano'))css.push('@media(prefers-reduced-motion:reduce){[data-plano],[data-plano] [data-relieve]{transition:none;transform:none}}');
 return ['<!-- Trama · '+location.origin+'/\n'+refs.join('\n')+'\nPega este bloque una vez antes de cerrar body. Omite las librerías que ya importaste. -->',
  css.length?'<style>\n'+css.join('\n')+'\n</style>':'',
  ...scripts.map(p=>'<script referrerpolicy="no-referrer" src="https://cdn.jsdelivr.net/npm/'+p+'"><\/script>'),
  actions.length?'<script>\nif(!matchMedia("(prefers-reduced-motion: reduce)").matches){\n'+actions.join('\n')+'\n}\n<\/script>':''].filter(Boolean).join('\n')
}
function prueba9(keys,photo,font){
 const attr=k=>keys.includes(k)?' data-'+k:'';
 return `<!doctype html><html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Movimiento · Trama</title>
<style>
@font-face{font-family:Inter;src:url("${font}") format("woff2");font-weight:100 900}
*{box-sizing:border-box}body{margin:0;background:#0b1826;color:white;font:500 16px Inter,Arial,sans-serif}
main{min-height:100vh;background:linear-gradient(90deg,#091d2c52,transparent),url("${photo}") center/cover;display:grid;align-content:center;justify-items:start;padding:5vw}
article{padding:1.4em 1.65em;background:#0c1d2e;border-radius:18px}small{font:500 11px monospace;letter-spacing:.095em}h1{font:570 clamp(36px,9vw,122px)/1.1 Inter,Arial,sans-serif;letter-spacing:-.068em;margin:7px 0 3px}p{font-size:clamp(13px,2.4vw,21px);margin:0;letter-spacing:-.02em}footer{display:grid;place-content:center;height:85vh;color:#d5f2fa;font-size:clamp(21px,6vw,56px);letter-spacing:-.05em}
</style></head>
<body><main>
<article${attr('vidrio')}${attr('plano')}>
<small>TRAMA &nbsp; / &nbsp; ESTUDIO</small>
<h1${attr('letras')}${keys.includes('plano')?' data-relieve':''}>Aire libre.</h1>
<p>Sobre las nubes${keys.includes('scroll')?' &nbsp; ↓':''}</p>
</article>
</main>${keys.includes('scroll')?'<footer>El viaje continúa.</footer>':''}
${utilidades9(keys)}
</body></html>`
}
function montarKit9(box){
 const labels=[['letras','Letras que siguen'],['plano','Inclinación 3D'],['vidrio','Cristal'],['scroll','Scroll suave']];
 box.innerHTML='<h3>Usar en mi web</h3><p>Marca lo que quieras combinar. Mueve el puntero o toca el título para probarlo.</p><fieldset>'+labels.map(([k,n])=>'<label><input type="checkbox" checked value="'+k+'">'+n+'</label>').join('')+'</fieldset><iframe title="Probar el estilo de Trama" sandbox="allow-scripts"></iframe><div class="tbar"><button class="primary" data-codekit>'+icon('copy',17)+'Copiar efectos</button><button class="tButton" data-htmlkit>'+icon('download',16)+'Descargar HTML</button></div><p class="how"></p><details><summary>Ver código y fuentes</summary><textarea readonly class="editor code" aria-label="Código de integración"></textarea><footer>'+openRepo('https://gsap.com/docs/v3/GSAP/gsap.quickTo()/','GSAP')+openRepo('https://github.com/darkroomengineering/lenis','Lenis')+openRepo('https://developer.mozilla.org/es/docs/Web/CSS/Reference/Properties/backdrop-filter','Cristal')+openRepo('https://developer.mozilla.org/es/docs/Web/CSS/Reference/Properties/transform-style','3D')+'</footer></details>';
 const header=$('.how',box),text=$('textarea',box),copy=$('[data-codekit]',box),save=$('[data-htmlkit]',box);
 let keys=[];
 const assets=Promise.all([loadPhotos('andes.webp'),loadPhotos('Trama.woff2')]);
 function refresh(){
  keys=$$('input:checked',box).map(n=>n.value);
  copy.disabled=save.disabled=!keys.length;
  const html=utilidades9(keys);
  text.value=html;
  header.textContent=keys.length?html.split('\n').slice(1,-1).join('\n').split(' -->')[0]:'Elige al menos un efecto.';
  assets.then(([photo,font])=>{if(box.isConnected)$('iframe',box).srcdoc=prueba9(keys,photo||'andes.webp',font||'Trama.woff2')})
 }
 box.onchange=refresh;copy.onclick=()=>copyText(text.value,copy);
 save.onclick=async()=>{
  save.disabled=true;
  try{

   const [photo,font]=await assets,a=document.createElement('a');if(!photo||!font)throw Error('medios');
   a.href=URL.createObjectURL(new Blob([prueba9(keys,photo,font)],{type:'text/html;charset=utf-8'}));
   a.download='Trama-efectos.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }catch{notice('La descarga no se completó. Inténtalo otra vez.')}finally{save.disabled=!keys.length}
 };
 refresh()
}

