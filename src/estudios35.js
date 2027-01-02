'use strict';
// La ficha y el enlace original comparten URL en el catálogo. Solo se ejecuta código local.
const studies35=fuentes35.map(([url,title,name,tip])=>{
 const sub=new URL(url).hostname.replace(/^www\./,'');
 return {url,title,name,tip,sub,terms:fold([title,name,tip,sub].join(' '))}
});
const byURL35=new Map(studies35.map(s=>[s.url,s]));
async function source35(url){
 await acquireChunk('ejercicios35');
 const data=practicas35[url],usesPhotos=/@\w+@/.test(data[2]);
 if(usesPhotos)await acquireChunk('fotos35');
 return documento35(data,usesPhotos?fotos35:{})
}
function player35(parent,code,title,autoplay){
 const frame=document.createElement('iframe');
 frame.setAttribute('sandbox','allow-scripts');
 frame.setAttribute('referrerpolicy','no-referrer');
 frame.title=title;
 if(autoplay){
  frame.inert=true;frame.tabIndex=-1;frame.setAttribute('aria-hidden','true')
 }
 frame.className='player35';
 frame.addEventListener('load',()=>{frame.classList.add('ready35')},{once:true});
 frame.srcdoc=code;parent.append(frame);
 return frame
}
// El póster sigue visible mientras carga. Retirar el iframe libera los temporizadores y canvas.
const visible35=new Map(),active35=new Map();
let timer35,priority35;
function prioritize35(node){
 priority35=node;clearTimeout(timer35);timer35=setTimeout(reconcile35,85)
}
function reconcile35(){
 clearTimeout(timer35);
 const blocked=document.hidden||info.open||detail.open||preferStill.matches;
 const max=blocked?0:lightMode||innerWidth<=680?1:3;
 const chosen=[...visible35].filter(([node])=>node.isConnected)
  .sort((a,b)=>Number(b[0]===priority35)-Number(a[0]===priority35)||b[1].ratio-a[1].ratio).slice(0,max);
 for(const [node,job] of active35){
  if(chosen.some(([key])=>key===node))continue;
  job.frame?.remove();active35.delete(node)
 }
 for(const [node,{study}] of chosen){
  if(active35.has(node))continue;
  const job={};active35.set(node,job);
  source35(study.url).then(code=>{
   if(active35.get(node)===job&&node.isConnected)job.frame=player35(node,code,study.title,true)
  }).catch(()=>active35.delete(node))
 }
}
const observe35=new IntersectionObserver(entries=>{
 for(const {target,intersectionRatio:ratio} of entries){
  if(ratio<.42||!target.isConnected)visible35.delete(target);
  else visible35.set(target,{ratio,study:byURL35.get(target.dataset.study)})
 }
 clearTimeout(timer35);timer35=setTimeout(reconcile35,85)
},{threshold:[0,.42,.75,.98]});
function reset35(){
 observe35.disconnect();visible35.clear();priority35=null;reconcile35()
}
document.addEventListener('visibilitychange',reconcile35);
preferStill.addEventListener?.('change',reconcile35);
for(const dialog of [info,detail]){
 dialog.addEventListener('close',reconcile35);
 new MutationObserver(reconcile35).observe(dialog,{attributes:true,attributeFilter:['open']})
}
new MutationObserver(reconcile35).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
function prompt35(s){
 return 'Crea «'+s.title+'» para mi sitio. Toma como referencia visual «'+s.name+'» ('+s.url+') y usa mis propios textos e imágenes. '+s.tip+
 ' Devuelve HTML semántico, CSS adaptable y JavaScript. Con GSAP, coordina la entrada y la salida sin bloquear el contenido. Si el movimiento depende del scroll, usa ScrollTrigger y deja el scroll suave como opción en escritorio. Conserva el desplazamiento nativo en móvil. Incluye teclado, tacto, prefers-reduced-motion y suspensión fuera de pantalla. Prueba en 320, 390 y 1366 px.'
}
async function abrir35(r){
 const s=byURL35.get(r.url);
 info.innerHTML=`<div class="inspect34 lab35">
 <div class="dialogTop"><div><small>Ejercicio de Trama</small><h2 id="aboutTitle">${html(s.title)}</h2></div>
 <button class="iconBtn" type="button" data-dismiss aria-label="Cerrar">${icon('close')}</button></div>
 <div class="large34">${photo34(s,true)}</div>
 <section><p>${html(s.tip)}</p>
 <div class="options34">
 <button type="button" class="primary34" data-tab35="code" aria-expanded="false" aria-controls="prompt34" disabled>Código</button>
 <button type="button" data-tab35="prompt" aria-expanded="false" aria-controls="prompt34">Prompt</button>
 ${link34(s.url,'Ver original')}</div>
 <div id="prompt34" hidden><textarea class="editor" rows="6" readonly spellcheck="false"></textarea>
 <div class="options34"><button class="primary34" type="button" data-copy35></button><button type="button" data-save35>Descargar HTML</button></div></div>
 <small>Inspirado en ${html(s.name)} · ${html(s.sub)}</small></section></div>`;
 const stage=$('.frame34',info),panel=$('#prompt34',info),text=$('textarea',panel);
 stage.removeAttribute('role');stage.removeAttribute('aria-label');
 const copy=$('[data-copy35]',panel),save=$('[data-save35]',panel),buttons=$$('[data-tab35]',info);
 const prompt=prompt35(s);
 let code='',tab='';
 for(const button of buttons)button.onclick=()=>{
  tab=tab===button.dataset.tab35?'':button.dataset.tab35;
  for(const b of buttons)b.setAttribute('aria-expanded',String(b.dataset.tab35===tab));
  panel.hidden=!tab;if(!tab)return;
  const isCode=tab==='code';
  text.value=isCode?code:prompt;text.setAttribute('aria-label',isCode?'Código HTML':'Prompt');
  text.scrollTop=0;save.hidden=!isCode;
  copy.textContent=isCode?'Copiar HTML':'Copiar prompt';
  panel.scrollIntoView({block:'nearest'})
 };
 copy.onclick=()=>copyText(text.value);
 save.onclick=()=>{
  const url=URL.createObjectURL(new Blob([code],{type:'text/html;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='trama-'+fold(s.title).replace(/[^a-z0-9]+/g,'-')+'.html';
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),15000)
 };
 info.append(messageEl);info.showModal();info.scrollTop=0;
 try{
  code=await source35(r.url);
  if(!stage.isConnected||!info.open)return;
  player35(stage,code,s.title,false);buttons[0].disabled=false
 }catch{
  if(!stage.isConnected)return;
  buttons[0].textContent='Reintentar';buttons[0].disabled=false;buttons[0].onclick=()=>abrir35(r);
  notice('No se cargó el ejercicio. Comprueba la conexión.')
 }
}
