"use strict";
const lessonsData={
 gsap:{
  name:'GSAP',duration:5,subtitle:'Una entrada letra por letra',teaser:'Coordina un titular con una sola línea de tiempo.',
  label:'Intervalo',min:0,max:300,value:80,unit:' ms',step:10,action:'Repetir',
  tip:'Cambia el intervalo entre letras y pulsa Repetir para comparar.',
  steps:[
   ['Prepara el título','Pon cada letra en un span. Asigna al título un aria-label con la palabra completa para que se lea de corrido.'],
   ['Define la entrada','Crea una gsap.timeline(). Con from(), el CSS define la posición final. Cada letra arranca 48 píxeles más abajo, girada y transparente, y llega a su sitio en 0,62 segundos.'],
   ['Separa los inicios','stagger indica cuánto espera cada letra después de la anterior. Con 0,08 segundos entre cinco letras, la última empieza 0,32 segundos después de la primera. Usa restart() para repetir sin crear más animaciones.']
  ],
  question:'Para que las cinco letras empiecen juntas, ¿qué intervalo elegirías?',choices:['0 ms','80 ms','300 ms'],correct:0,solution:'Con stagger en 0 todas empiezan a la vez. Con 300 ms la última letra arrancaría 1,2 segundos después de la primera.',
  reference:'https://gsap.com/docs/v3/GSAP/Timeline/',link:'Guía de GSAP Timeline'
 },
 scroll:{
  name:'Scroll suave',duration:7,subtitle:'Una portada que responde al scroll',teaser:'Desplaza el texto y el fondo a ritmos diferentes.',
  label:'Retardo',min:0,max:1200,value:400,unit:' ms',step:100,action:'Recorrer',
  tip:'Desliza dentro del paisaje o pulsa Recorrer. El retardo marca cuánto tarda la foto en alcanzar tu gesto.',
  steps:[
   ['Prepara el recorrido','Coloca el contenido dentro de #smooth-content y envuélvelo con #smooth-wrapper. Deja el menú fijo fuera de esos dos bloques. La portada y el texto siguiente crean el espacio necesario para desplazarte.'],
   ['Suaviza el desplazamiento','Registra ScrollTrigger y ScrollSmoother una sola vez. Activa smooth en escritorio y deja smoothTouch en 0 para mantener el gesto nativo del teléfono.'],
   ['Sincroniza el paisaje','Usa el borde superior de la portada como inicio y el inferior como final. ScrollTrigger mueve el fondo el 28 % de su altura en sentido contrario al texto. Con scrub en true la foto sigue el gesto. Un valor numérico en segundos añade retardo solo a esa capa.']
  ],
  question:'¿Qué cambio hace que la foto alcance el gesto de inmediato?',choices:['Aumentar el retardo','Usar scrub: true','Fijar el título'],correct:1,solution:'scrub: true vincula el avance al scroll sin añadir retardo a esa animación. El control de la práctica equivale a 0 ms.',
  reference:'https://gsap.com/docs/v3/Plugins/ScrollSmoother/',link:'Guía de ScrollSmoother'
 },
 '3d':{
  name:'Animación 3D',duration:6,subtitle:'Profundidad con tres capas',teaser:'Convierte una tarjeta plana en un objeto que puedes girar.',
  label:'Perspectiva',min:300,max:1500,value:750,unit:' px',step:50,action:'Girar',
  tip:'Mueve el cursor o toca la tarjeta. Compara la profundidad a 300 y 1500 píxeles.',
  steps:[
   ['Coloca la cámara','Define perspective en el contenedor. Una distancia corta acentúa la diferencia de tamaño entre la parte cercana y la lejana.'],
   ['Separa las capas','Aplica transform-style: preserve-3d al objeto que gira. Sitúa sus planos con translateZ en −44, 0 y 44 píxeles. Mantén el recorte y los filtros fuera de ese objeto para conservar la profundidad.'],
   ['Controla el giro','Convierte la posición del puntero en ángulos de rotateX y rotateY. Limita el giro, regresa al centro cuando salga y deja un botón para pantallas táctiles y teclado. Desactiva la interpolación si el usuario pide menos movimiento.']
  ],
  question:'Con las mismas capas, ¿qué valor hace más evidente la profundidad?',choices:['1500 px','900 px','300 px'],correct:2,solution:'Con perspective en 300 px el plano delantero parece más grande. Al alejar la cámara a 1500 px las capas se ven de tamaños más parecidos.',
  reference:'https://developer.mozilla.org/es/docs/Web/CSS/perspective',link:'Guía de perspectiva CSS'
 }
};
const lessonOrder=['gsap','scroll','3d'];
function lessonSample(key,value,preview=false,embed=false){
 const l=lessonsData[key],url='https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/';
 const plugins=key==='gsap'?['gsap']:key==='scroll'?['gsap','ScrollTrigger','ScrollSmoother']:[];
 const external=preview?'':plugins.map(p=>'<script referrerpolicy="no-referrer" src="'+url+p+'.min.js"></script>').join('\n');
 let css='',body='',code='';
 if(key==='gsap'){
  css=`body{display:grid;place-items:center;min-height:100vh;background:#c0fc58;color:#172809;overflow:hidden}
h1{display:flex;font-size:clamp(42px,24vw,45vh);line-height:1;letter-spacing:-.095em;padding-right:.08em}
h1 span{display:block;transform-origin:0 100%}`;
  body='<h1 aria-label="Trama"><span>T</span><span>R</span><span>A</span><span>M</span><span>A</span></h1>';
  code=preview?`let gap=${value};
function update(ms){gap=ms;run()}
function run(){
 if(reduced.matches)return;
 document.querySelectorAll('h1 span').forEach((n,i)=>{
  n.getAnimations().forEach(a=>a.cancel());
  n.animate([{transform:'translateY(48px) rotate(12deg)',opacity:0},{transform:'none',opacity:1}],{duration:620,delay:i*gap,easing:'cubic-bezier(.2,.8,.22,1)',fill:'backwards'})
 })
}
run();`:`let tl;
const media=gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)',()=>{
  tl=gsap.timeline();
  tl.from('h1 span',{
    y:48, rotation:12, opacity:0,
    duration:0.62, ease:'power3.out',
    stagger:${value/1000}
  });
  return ()=>{tl=null};
});
function run(){tl?.restart()}`;
 }else if(key==='scroll'){
  const asset=((preview||embed)&&imagesData[photoURL])||new URL(photoURL,document.baseURI).href;
  css=`section{position:relative;height:100vh;overflow:hidden;display:grid;place-items:center}
.paisaje{position:absolute;inset:0;background:#222 url("${asset}") .53% .53% / 306% 306% no-repeat}
h1{position:relative;font:italic 25vmin Georgia,serif;letter-spacing:-.08em}
p{padding:6vw;font:12vmin/1 Georgia,serif;letter-spacing:-.06em;color:#26231f}
section+section{background:#efe8d5}`;
  body=`<div id="smooth-wrapper">
  <main id="smooth-content">
    <section class="portada"><div class="paisaje"></div><h1>Altura</h1></section>
    <section><p>Un paso más cerca del cielo.</p></section>
  </main>
</div>`;
  code=preview?`let lag=${value},pos=0,last=0,raf=0;
const bg=document.querySelector('.paisaje');
function update(ms){lag=ms}
function tick(t){
 const target=Math.min(scrollY/innerHeight,1)*28;
 const diff=target-pos;
 pos+=lag?diff*Math.min(1,5*Math.max(1,t-last)/lag):diff;
 last=t;
 bg.style.transform='translateY('+pos+'%)';
 raf=Math.abs(diff)>.005?requestAnimationFrame(tick):0;
}
addEventListener('scroll',()=>{
 if(!raf&&!reduced.matches){last=performance.now();raf=requestAnimationFrame(tick)}
},{passive:true});`:`gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
const media=gsap.matchMedia();
media.add({
  desktop:'(pointer: fine) and (min-width: 800px)',
  motion:'(prefers-reduced-motion: no-preference)'
},ctx=>{
  if(!ctx.conditions.motion)return;
  const smooth=ctx.conditions.desktop?ScrollSmoother.create({
    wrapper:'#smooth-wrapper',content:'#smooth-content',
    smooth:0.85,smoothTouch:0
  }):null;
  gsap.to('.paisaje',{
    yPercent:28, ease:'none',
    scrollTrigger:{
      trigger:'.portada', start:'top top',
      end:'bottom top', scrub:${value===0?'true':value/1000}
    }
  });
  return ()=>smooth?.kill();
});`;
  code+=`
function run(){
 const top=scrollY>innerHeight*.25 ? 0 : innerHeight*.65;
 window.scrollTo({top,behavior:reduced.matches?'instant':'smooth'})
}`;
 }else{
  css=`body{min-height:100vh;display:grid;place-items:center;overflow:hidden;background:#211732}
.escena{perspective:${value}px;width:min(48vmin,310px);aspect-ratio:1}
.objeto{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(36deg) rotateY(-30deg);transition:transform .42s cubic-bezier(.2,.75,.3,1)}
.objeto span{position:absolute;inset:0;background:#7655d0;border:1px solid #fbeaffb3;border-radius:20%;transform:translateZ(-44px)}
.objeto span:nth-child(2){transform:translateZ(0);background:#b393ff}
.objeto span:nth-child(3){transform:translateZ(44px);background:linear-gradient(135deg,#fff1ff,#c598ff);display:grid;place-items:center;font:bold min(15vmin,96px) Arial;letter-spacing:-.1em;color:#492f79}
@media(prefers-reduced-motion:reduce){.objeto{transition:none}}`;
  body=`<div class="escena">
  <div class="objeto"><span></span><span></span><span>3D</span></div>
</div>`;
  code=`const stage=document.querySelector('.escena');
const card=document.querySelector('.objeto');
let flipped=false;
function rotate(x,y){
  card.style.transform='rotateX('+x+'deg) rotateY('+y+'deg)';
}
function run(){
  flipped=!flipped;
  rotate(36,flipped?35:-30)
}
stage.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||reduced.matches)return;
  const r=stage.getBoundingClientRect();
  rotate(60-48*(e.clientY-r.top)/r.height,
    80*((e.clientX-r.left)/r.width-.5))
});
stage.addEventListener('pointerleave',e=>{
  if(e.pointerType!=='mouse')return;
  flipped=false;
  card.style.removeProperty('transform')
});
stage.addEventListener('click',run);
${preview?"function update(px){stage.style.perspective=px+'px'}":''}`
 }
 const control=preview?'':'<button type="button">'+l.action+'</button>';
 const binding=preview?`addEventListener('message',e=>{
  if(e.source!==parent)return;
  if(typeof e.data?.setting==='number')update(e.data.setting);
  if(e.data?.test)run()
});`:"document.querySelector('button').addEventListener('click',run);";
 return `<!doctype html>
<!-- Curso de ${l.name} · Trama · ${location.origin}${location.pathname}#curso/${key} -->
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${l.subtitle}</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#151617;color:white;font:16px Arial,sans-serif}
h1,p{margin:0}
button{position:fixed;left:50%;bottom:6%;transform:translateX(-50%);z-index:10;padding:12px 22px;border:1px solid #fff5;border-radius:30px;background:#151515;color:white;font:inherit;cursor:pointer}
${css}
</style>
</head>
<body>
${body}
${control}
${external}
<script>
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
${code}
${binding}
</script>
</body>
</html>`
}
function lessonCover(key){
 if(key==='gsap')return '<div class="coverGS"><i></i><b>GSAP</b></div>';
 if(key==='scroll')return '<div class="coverScroll"><i></i><b>Scroll</b></div>';
 return '<div class="coverDepth"><div><i></i><i></i><i>3D</i></div></div>'
}
function renderLessons(key){
 const area=$('#lessons'),l=Object.hasOwn(lessonsData,key)?lessonsData[key]:null;
 const progress=read('cursos',{});
 document.title=(l?l.name:'Cursos')+' · Trama';
 if(!l){
  area.innerHTML='<h1>Cursos</h1><p class="courseIntro">Aprende con una práctica breve y llévate el código para tu web.</p><div class="lessonShelf">'+lessonOrder.map((k,i)=>{
   const c=lessonsData[k];
   return '<a href="#curso/'+k+'"><div class="learnCover" aria-hidden="true">'+lessonCover(k)+'</div><div class="lessonLine"><small>0'+(i+1)+' &nbsp; / &nbsp; '+c.duration+' min'+(progress[k]?' &nbsp; ✓ Completado':'')+'</small>'+icon('next',18)+'</div><h2>'+c.name+'</h2><p>'+c.teaser+'</p></a>'
  }).join('')+'</div>';
  return
 }
 const index=lessonOrder.indexOf(key),next=lessonOrder[index+1];
 const desc=key==='3d'?'La práctica usa CSS y JavaScript.':'La vista usa una simulación ligera. El HTML descargable usa GSAP desde jsDelivr y requiere conexión.';
 area.innerHTML=`<a href="#cursos" class="backLesson">${icon('prev',17)} Cursos</a>
 <div class="lessonHead"><small>0${index+1} / 03 &nbsp; · &nbsp; ${l.duration} min</small><h1>${l.name}</h1></div>
 <div class="learnGrid">
  <section class="lessonLab">
   <div class="learnFrame"><iframe sandbox="allow-scripts" title="Práctica de ${l.name}"></iframe></div>
   <div class="labLine"><label for="practice">${l.label}</label><input type="range" min="${l.min}" max="${l.max}" step="${l.step}" value="${l.value}" id="practice"><output for="practice"></output><button id="playPractice" class="tButton">${icon('reset',17)} ${l.action}</button></div>
   <p class="labTip">${l.tip}</p>
   <div class="lessonTools"><button id="copyPractice" class="primary">${icon('copy',17)} Copiar código</button><button id="getPractice" class="tButton">${icon('download',17)} Descargar HTML</button></div>
   <details id="learnCode"><summary>Ver código</summary><textarea class="editor code" readonly aria-label="HTML de la práctica" spellcheck="false"></textarea></details>
   <p class="labTip">${desc}</p>
  </section>
  <section class="lessonNotes">
   <h2>${l.subtitle}</h2>
   <ol>${l.steps.map(([t,p])=>'<li><h3>'+t+'</h3><p>'+p+'</p></li>').join('')}</ol>
   <a href="${l.reference}" target="_blank" rel="noopener noreferrer" class="source">${icon('link',17)} ${l.link}</a>
   <div class="question"><h3>${l.question}</h3>
   <div>${l.choices.map((a,i)=>'<button class="tButton" aria-pressed="false" data-answer="'+i+'">'+a+'</button>').join('')}</div>
   <p role="status" id="feedback">${progress[key]?'Práctica completada. Puedes volver a probarla.':''}</p></div>
   <a href="${next?'#curso/'+next:'#cursos'}" class="nextLesson">${next?'Siguiente · '+lessonsData[next].name:'Volver a los cursos'} ${icon('next',18)}</a>
  </section>
 </div>`;
 const frame=$('.learnFrame iframe'),slider=$('#practice'),code=$('#learnCode'),areaCode=$('textarea',code);
 const send=data=>frame.contentWindow.postMessage(data,'*');
 const sample=(embed=false)=>lessonSample(key,+slider.value,false,embed);
 function update(){
  $('.labLine output').textContent=slider.value+l.unit;
  if(code.open)areaCode.value=sample()
 }
 update();
 const paintExample=()=>{if(frame.isConnected)frame.srcdoc=lessonSample(key,+slider.value,true)};
 if(key==='scroll'&&!imagesData[photoURL]){
  const controls=[$('#copyPractice'),$('#getPractice')];
  controls.forEach(b=>b.disabled=true);
  loadPhotos().then(()=>{if(!frame.isConnected)return;paintExample();controls.forEach(b=>b.disabled=false)})
 }else paintExample();
 slider.oninput=()=>{update();send({setting:+slider.value})};
 $('#playPractice').onclick=()=>send({test:true});
 code.ontoggle=update;
 $('#copyPractice').onclick=e=>{areaCode.value=sample();copyText(sample(true),e.currentTarget)};
 $('#getPractice').onclick=()=>{
  const a=document.createElement('a');
  a.download='trama-curso-'+key+'.html';
  a.href=URL.createObjectURL(new Blob([sample(true)],{type:'text/html;charset=utf-8'}));
  area.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),8000)
 };
 $$('[data-answer]',area).forEach(btn=>btn.onclick=()=>{
  const ok=+btn.dataset.answer===l.correct;
  $$('[data-answer]',area).forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
  $('#feedback').textContent=(ok?'¡Correcto! ':'Prueba otra vez. ')+l.solution;
  if(ok){progress[key]=true;keep('cursos',progress)}
 });
}

