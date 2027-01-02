"use strict";
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const html=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('trama-'+key))??fallback}catch{return fallback}};
const keep=(key,value)=>{try{localStorage.setItem('trama-'+key,JSON.stringify(value));return true}catch{return false}};
const saved=new Set([read('saved',[])].flat().filter(id=>order.includes(id)));
const state={page:'web',collection:'',cat:'all',sort:'featured',view:read('view','grid')==='list'?'list':'grid',query:''};
const sorts={featured:'Destacados',new:'Novedades',pop:'Más buscados',alpha:'A a Z',code:'Con código',templates:'Con plantilla'};
const grid=$('#catalogue'),detail=$('#detail'),info=$('#info'),q=$('#q'),filters=$('#filters');
const guide=id=>!!methods[id].fields;
const target=id=>guide(id)?'plantilla':'código';
const title=id=>methods[id].title;
const ref=k=>`<a class="source" target="_blank" rel="noopener noreferrer" href="${sources[k][1]}">${icon('link',17)}${sources[k][0]}</a>`;
const num=n=>n.toLocaleString('es-BO');
const aliases={investigar:'investigacion',evaluar:'evaluacion',diseñar:'diseno',entrevista:'entrevistas',sombras:'sombra',tarjetas:'tarjeta',botones:'boton',pruebas:'prueba',microinteraccion:'microinteracciones',accesible:'accesibilidad',colors:'color',carga:'carga',colores:'color',vidrios:'vidrio',tipografias:'tipografia',gradientes:'gradiente'};
const extra={form:'formulario campos datos',grid:'estructura layout',motion:'animacion efectos movimiento',test:'evaluar pruebas usabilidad',ux:'planificar estrategia prototipo',ui:'estilo diseño visual',nav:'menu navegacion',research:'investigar usuarios',access:'accesibilidad wcag'};
const index=Object.fromEntries(order.map(id=>{const m=methods[id];return [id,fold([m.title,m.terms,webFx[id]?'gsap motion libreria biblioteca '+(webFx[id].story?'scroll suave lenis scrolltrigger':''):'',id==='ab'?'abtesting':'',m.goal,m.example,categories[m.category],extra[m.category],guide(id)?'ux guia plantilla':'ui codigo html css',demand[id]?.[1]].join(' '))]}));
let current='',mode='preview',currentValue,noticeTimer,variant='in';
const drafts={},requests={};
function notice(message){let n=messageEl;(document.querySelector('dialog[open]')||document.body).append(n);n.textContent=message;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),2400)}
function updateTheme(){
 const light=document.documentElement.dataset.theme==='light';
 $('#theme').innerHTML=icon(light?'moon':'sun',22);
 $('#theme').title='Usar tema '+(light?'oscuro':'claro');
 $('#theme').setAttribute('aria-label',$('#theme').title);
 $('meta[name=theme-color]').content=light?'#ffffff':'#000000';
}
$('#theme').onclick=()=>{let t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;try{localStorage.setItem('trama-theme',t)}catch{}updateTheme()};
function initial(id){return scenes[id].range.split('|')[3]||0}
const sceneStyle=(d,v)=>demoBase+'\n.scene{background:'+d.bg+';--v:'+Number(v)+'}\n'+d.css;
const sceneBody=d=>'<div class="scene">'+d.body+'</div>';
function sourceCode(id,value=initial(id)){
 if(webFx[id])return webSource(id,value,colors[id]).replace('<!doctype html>', '<!doctype html>\n<!-- '+shareText(id)+' -->');
 const d=scenes[id];
 const runtime=d.js?'('+d.js.toString()+')(sel=>document.querySelector(sel),sel=>Array.from(document.querySelectorAll(sel)));':'';
 return `<!doctype html>
<!-- ${shareText(id)} -->
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${html(title(id))} · Trama</title>
<style>
body{margin:0;min-height:100dvh;display:flex;justify-content:center;align-items:center;background:#181818}
.example{width:min(100vw,166.66666dvh,900px);aspect-ratio:5/3;overflow:hidden;overflow:clip;position:relative;contain:layout paint}
.example>.scene{position:absolute;top:0;left:0}
${sceneStyle(d,value).replace(/(?:autor12|casos13)\.webp/g,()=>fileImage(id,true)).replaceAll(/:host\(:hover\)/g,'.scene:hover').replaceAll('}', '}\n')}
</style>
</head>
<body>
<main class="example">
${sceneBody(d)}
</main>
<script>
const wrap=document.querySelector('.example');
const stage=document.querySelector('.scene');
function fit(){stage.style.transform='scale('+wrap.clientWidth/600+')'}
fit();
new ResizeObserver(fit).observe(wrap);
${runtime}
</script>
</body>
</html>`;
}
function template(id){const m=methods[id];return m.title+'\n\n'+m.fields.map(s=>s+'\n[Completar]').join('\n\n')+'\n\nPasos\n'+m.steps.map((s,i)=>(i+1)+'. '+s).join('\n')}
function promptFor(id){
 const m=methods[id];
 if(!guide(id))return animationPrompt(id,currentValue,colors[id]);
 return 'Quiero aplicar '+m.title+' en [describe tu producto] para [público y objetivo].\n\n'+m.goal+'\n\nPrepara una sesión que pueda ejecutar con mi equipo. Ayúdame a definir los criterios de decisión y las limitaciones. Usa estos campos en el entregable y deja en blanco todo dato que requiera evidencia real.\n\n'+m.fields.join(' · ')+'\n\nTen en cuenta estos pasos.\n'+m.steps.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\nReferencia ilustrativa\n'+m.example;
}
const art=(id,cls='')=>`<div class="art ${cls}" data-art="${id}" inert aria-hidden="true"></div>`;
function sizeArt(el,w,h){
 let stage=el.shadowRoot?.querySelector('.scene');
 if(!stage){players.get(el)?.resize?.(w);return}
 const scale=Math.max(w/600,h/360);
 stage.style.transform='translate('+((w-600*scale)/2)+'px,'+((h-360*scale)/2)+'px) scale('+scale+')';
}
const resizer=new ResizeObserver(entries=>entries.forEach(e=>sizeArt(e.target,e.contentRect.width,e.contentRect.height)));
function paint(el){
 if(el.shadowRoot?.childNodes.length)return;
 const key=el.dataset.art;
 if(!ready(key)){
  if(el.hasAttribute('aria-busy'))return;
  el.setAttribute('aria-busy','true');
  acquire(key).then(()=>{
   el.removeAttribute('aria-busy');
   if(el.isConnected&&(onScreen.has(el)||el.closest('dialog[open]'))){paint(el);if(players.has(el))allowMotion(el,players.get(el));wake()}
  },()=>{el.removeAttribute('aria-busy');if(el.isConnected)el.classList.add('retry')});return
 }
 el.classList.remove('retry');
 const d=scenes[key];
 const shadow=el.shadowRoot||el.attachShadow({mode:'open'});
 if(buildPreview(el,shadow,d.id))return;
 shadow.innerHTML='<style>'+sceneStyle(d,initial(d.id)).replaceAll(':host(:hover)',':host([data-hover])')+'</style>'+sceneBody(d);
 const r=el.getBoundingClientRect();sizeArt(el,r.width,r.height);resizer.observe(el);
 enhancePreview(el,shadow,d.id);
}
function saveLabel(id){return (saved.has(id)?'Quitar de guardados':'Guardar')+' · '+title(id)}
function saveBtn(id,cls='action'){
 return `<button class="${cls} ${saved.has(id)?'saved':''}" data-save="${id}" title="${saveLabel(id)}" aria-label="${saveLabel(id)}" aria-pressed="${saved.has(id)}">${icon('save')}</button>`
}
function updateSaves(){
 $('#savedNo').textContent=saved.size||'';
 $$('[data-save]').forEach(el=>{let id=el.dataset.save;el.classList.toggle('saved',saved.has(id));el.setAttribute('aria-pressed',String(saved.has(id)));el.title=saveLabel(id);el.setAttribute('aria-label',saveLabel(id))});
}
function changeSave(id){
 if(saved.has(id))saved.delete(id);else saved.add(id);
 let ok=keep('saved',Array.from(saved));
 if(state.page==='guardados')render();
 updateSaves();notice((saved.has(id)?'Método guardado':'Se quitó de guardados')+(ok?'':' · Solo en esta pestaña'));
}
function collCard([key,[name,desc,ids]]){
 return `<article class="card"><div class="mosaic">${ids.slice(0,3).map(id=>art(id)).join('')}</div><div class="cardInfo"><div><h2><a href="#coleccion/${key}">${name}</a></h2><p class="meta">${desc}</p></div><span class="qty">${ids.length}</span></div></article>`;
}
function scopeList(){
 if(state.page==='inspiracion')return list22();
 if(state.page==='guardados')return [...saved].reverse();
 if(state.collection==='premios'&&awardMode)return collections.premios[2].filter(id=>awardList[id].kind===awardMode);
 if(state.collection)return collections[state.collection][2];
 return state.page==='general'?generalIds:webIds;
}
function getList(){
 let items=[...new Set(scopeList())];
 const terms=fold(state.query).replace(/\ba b\b/g,'abtesting').split(' ').filter(Boolean);
 if(terms.length)items=items.filter(id=>terms.every(term=>index[id].includes(term)||index[id].includes(aliases[term]||term)));
 if(state.cat==='fresh')items=items.filter(id=>freshIds.includes(id));
 else if(state.page==='web'&&state.cat!=='all'&&owns(broadGroups,state.cat))items=items.filter(id=>webGroup(id)===state.cat);
 else if(state.cat==='uiGroup')items=items.filter(id=>!guide(id));
 else if(state.cat==='uxGroup')items=items.filter(guide);
 else if(state.cat!=='all')items=items.filter(id=>methods[id].category===state.cat);
 if(state.sort==='new')items=items.filter(id=>recent.includes(id));
 if(state.sort==='alpha')items.sort((a,b)=>title(a).localeCompare(title(b),'es'));
 if(state.sort==='pop')items=items.filter(id=>demand[id]).sort((a,b)=>demand[b][0]-demand[a][0]);
 if(state.sort==='code')items=items.filter(id=>!guide(id));
 if(state.sort==='templates')items=items.filter(guide);
 return items;
}
const trendNote='Estimaciones mensuales globales de Google para una selección de términos en inglés. Las cifras corresponden a las consultas, que también pueden usarse en otros contextos. No son datos en vivo ni exclusivos de Latinoamérica.';
function render(){
 if(typeof reset35==='function')reset35();
 $('#scope34').hidden=true;
 if(state.page!=='descubrir')$('#discover33').replaceChildren();
 if(state.page!=='estilos')$('#cases31').replaceChildren();
 document.body.dataset.area=state.page;
 $('#lessons').hidden=true;$('#lessons').replaceChildren();
 const isCollections=state.page==='colecciones'&&!state.collection, group=collections[state.collection],stats=state.collection==='buscados'||state.sort==='pop';
 const heading=state.page==='inspiracion'?'Inspiración':group?.[0]||(isCollections?'Colecciones':state.page==='guardados'?'Guardados':state.page==='web'?'Animaciones web':'Métodos de UI/UX');
 $('#title').textContent=heading;document.title=heading+' · Trama';
 $$('.menu a,.quick a').forEach(a=>{const active=a.hash==='#'+state.page||a.hash==='#descubrir'&&state.page==='inspiracion';if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('#backrow').hidden=!group;$('#current').textContent=heading;
 q.setAttribute('aria-label',state.page==='inspiracion'&&inDirectory24()?'Buscar sitios':'Buscar métodos');
 $('#siteGate24').hidden=state.page!=='web'||state.cat!=='sites';
 $('#styleGate31').hidden=state.page!=='web'||state.cat!=='blocks';
 if(state.page==='descubrir'){renderDiscover33();return}
 if(state.page==='estilos'){renderStyles31();return}
 if(state.page==='inspiracion'&&inDirectory24()){renderDirectory24();return}
 grid.setAttribute('aria-label','Catálogo de métodos');
 let list=getList();
 const emptySaved=state.page==='guardados'&&!saved.size;
 $('#actions').hidden=$('#filterLine').hidden=filters.hidden=isCollections||emptySaved;
 $('#filterLine').hidden=filters.hidden=!['web','general'].includes(state.page);
 const noFilters=isCollections||emptySaved||state.page==='inspiracion';
 if(state.page==='inspiracion'){$('#actions').hidden=true;inspire22()}
 const intro=stats&&!isCollections&&!emptySaved?trendNote+' '+ref('trend'):group?group[1]+(group[3]?ref(group[3]):''):state.page==='guardados'&&!emptySaved?'Tus métodos se guardan en este navegador.':isCollections?'Explora los métodos según lo que quieres conseguir.':'';
 $('#intro').hidden=!intro;$('#intro').innerHTML=intro+relatedBar(state.collection);
 const total=state.page==='web'&&state.cat!=='all'&&owns(broadGroups,state.cat)&&!state.query;
 $('#count').textContent=isCollections?Object.keys(collections).length:total?list.length+' / '+webIds.length:state.page==='web'&&!state.query?list.length+' ejemplos':list.length;
 $('#count').title=total?list.length+' en '+broadGroups[state.cat].toLowerCase()+' de '+webIds.length+' animaciones web':'';
 const labels={...sorts};
 q.placeholder=state.page==='inspiracion'?'Buscar en la selección…':state.page==='web'?'Buscar en toda la web…':'Buscar métodos...';
 if(state.page==='inspiracion'){delete labels.code;delete labels.new;delete labels.templates}
 if(state.page==='web'){delete labels.code;delete labels.new}
 if(state.collection==='buscados')delete labels.pop;
 if(state.collection==='novedades'){delete labels.new;labels.featured='Orden sugerido'}
 else if(state.collection==='buscados'){labels.featured='Mayor volumen';delete labels.pop}
 else if(state.collection) labels.featured='Orden sugerido';
 else if(state.page==='guardados') labels.featured='Más recientes';
 const scope=scopeList();
 for(const [name,fn] of Object.entries({pop:id=>!!demand[id],new:id=>recent.includes(id),code:id=>!guide(id),templates:id=>guide(id)})){
   if(state.sort!==name&&!scope.some(fn))delete labels[name];
 }
 $('#sortName').textContent=labels[state.sort];
 $('#sort').setAttribute('aria-label','Orden y contenido · '+labels[state.sort]);$('#sort').title=labels[state.sort];
 $('#options').innerHTML=Object.entries(labels).map(([key,name])=>`<button data-sort="${key}" aria-pressed="${state.sort===key}">${name}${state.sort===key?icon('check',18):''}</button>`).join('');
 basicFilters();
 const moreLink=$('#reelsLink');
 moreLink.href=state.page==='web'?'#coleccion/videos':'#coleccion/prof';
 moreLink.innerHTML=state.page==='web'?icon('play',15)+'<span>De los </span>videos':icon('star',16)+'<span>Más </span>usados';
 moreLink.setAttribute('aria-label',state.page==='web'?'De los videos':'Más usados');
 const nav=$('#goNext');
 const next=state.page==='web'&&({sites:'secciones',blocks:'efectos',fx:'sitios'})[state.cat];
 nav.hidden=!next;
 if(next){nav.href='#web/'+next;nav.innerHTML='Ver '+next+icon('next',16)}
 $('#grid').setAttribute('aria-pressed',String(state.view==='grid'));$('#list').setAttribute('aria-pressed',String(state.view==='list'));
 $('#clear').hidden=!state.query;$('kbd').hidden=!!state.query;
 clearGallery();resizer.disconnect();
 grid.className='catalogue '+(isCollections?'collections':state.view);
 grid.innerHTML=isCollections?Object.entries(collections).map(collCard).join(''):'';
 showing=isCollections?[]:list;drawn=0;showStats=stats;moreBtn.hidden=true;
 if(isCollections)bindGallery();else addGroup();
 $('#empty').hidden=isCollections||!!list.length;
 if(!isCollections&&!list.length){
  $('#empty').innerHTML=icon(emptySaved?'save':'search',37)+`<h2>${emptySaved?'Todavía no hay guardados':'No hay coincidencias'}</h2><p>${emptySaved?'Usa el marcador de una ficha para tenerla a mano.':'Prueba con «color», «pruebas» o «formulario», o quita los filtros activos.'}</p><button id="restart" class="primary">${emptySaved?'Explorar métodos':'Limpiar filtros'}</button>`;
  $('#restart').onclick=()=>{if(emptySaved)location.hash='web';else{resetFilters();if(state.page==='web')history.replaceState(null,'','#web');render()}};
 }
 if(!noFilters)checkFilters();
 updateSaves();
}
async function copyText(value,btn){
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true}catch{
  const temp=document.createElement('textarea');temp.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none';temp.value=value;(document.querySelector('dialog[open]')||document.body).append(temp);temp.focus();temp.select();
  try{ok=document.execCommand('copy')}catch{}temp.remove();btn?.focus({preventScroll:true})
 }
 if(ok){
  if(btn&&!btn.classList.contains('success')){const prev=btn.innerHTML;btn.classList.add('success');btn.innerHTML=icon('check',18)+(btn.classList.contains('action')?'':'Copiado');setTimeout(()=>{btn.innerHTML=prev;btn.classList.remove('success')},1600)}
  notice('Copiado al portapapeles');
 }else{
  if(!detail.open&&btn?.dataset.copy){const id=btn.dataset.copy;openByLink(id);if(current===id){mode=guide(id)?'template':'code';drawPlay()}}
  else if(mode==='preview'&&current){mode=btn?.id==='getPrompt'?'prompt':guide(current)?'template':'code';drawPlay()}
  if(btn?.id==='copyPractice')$('#learnCode').open=true;
  const e=btn?.closest('.recipe31')?.querySelector('textarea')||$('.editor');e?.focus();e?.select();notice('Texto seleccionado. Usa Copiar en tu dispositivo.');
 }
}
function previewDoc(id,val){
 if(webFx[id])return webSource(id,val,colors[id],true);
 const inject='<script>addEventListener("message",e=>{if(e.source===parent&&typeof e.data==="number"){stage.style.setProperty("--v",e.data);stage.dispatchEvent(new Event("ajuste"))}});<\/script>';
 return sourceCode(id,val).replace('</body>',inject+'</body>');
}
function drawPlay(startTransition=false){
 const id=current,m=methods[id],d=scenes[id],isGuide=guide(id);
 const promptKey=()=>[id,currentValue,colors[id]||'',webFx[id]?.story?chosenMotion(id):''].join('|');
 const tabs=[['preview',isGuide?'Ejemplo':'Vista previa'],['prompt','Prompt IA'],[isGuide?'template':'code',isGuide?'Plantilla':'Código']];
 if(webFx[id]?.transition)tabs.push(['css','Solo CSS']);
 if(!isGuide&&(!webFx[id]||mode==='code'||mode==='embed'))tabs.push(['embed','Insertar']);
 const exportData=()=>mode==='code'&&engine==='fragment'?ficha9(id):mode==='css'?'/* '+shareText(id)+' */\n'+shortCSS(id,currentValue,variant):mode==='embed'?snippet(id):mode==='prompt'?requests[promptKey()]??promptFor(id):isGuide?drafts[id]??template(id):librarySource(id,currentValue,mode==='code'?engine:'native');
 $('.tabs').innerHTML=tabs.map(([key,name])=>`<button data-mode="${key}" aria-pressed="${key===mode}">${name}</button>`).join('');
 const output=$('#output');let t='';
 if($('.art',output))resizer.unobserve($('.art',output));
 if(mode==='preview'){
  if(isGuide)t=art(id);
  else{
   t='<div class="frame"><iframe title="Demostración de '+m.title+'" sandbox="allow-scripts"></iframe></div>';
   if(d.range){
    const [name,min,max,,unit]=d.range.split('|');
    t+=`<div class="controlLine"><label for="adjust">${name}</label><input id="adjust" type="range" min="${min}" max="${max}" value="${currentValue}"><output for="adjust">${currentValue}${unit}</output><button id="resetControl" title="Restablecer" aria-label="Restablecer valor">${icon('reset',17)}</button></div>`;
   }
   if(d.tip)t+='<p class="hint">'+d.tip+'</p>';
  }
 }else{
  const editable=['template','prompt'].includes(mode);
  const hint=mode==='code'&&webFx[id]?engine==='fragment'?'Este fragmento forma parte del ejemplo. Elige HTML para obtener la página completa.':engineHints[engine]+(assetFile(id)?' Al copiar se incluye la imagen.':''):mode==='code'?'Este HTML funciona por sí solo. Descárgalo y ábrelo en un navegador.':mode==='css'?'Pega el CSS en tu hoja de estilos. Añade la clase indicada al elemento cuando quieras iniciar el movimiento.':mode==='embed'?'Pega el bloque en el HTML de tu página donde quieras mostrar la animación. Tu editor debe admitir iframes con srcdoc y JavaScript.':'Edita el texto y copia tu versión. Los cambios duran hasta recargar la página.';
  if(mode==='code'&&webFx[id]){
   t+=engineMenu(id).replace('</div>','<button data-engine="fragment" aria-pressed="'+(engine==='fragment')+'">'+(webFx[id].draw?'Solo JS':'Solo CSS')+'</button></div>');
   if(engine!=='native'&&engine!=='fragment')t+='<button class="demoLib" aria-pressed="false">'+tryLabel()+'</button>'
  }
  if(mode==='css')t+='<div class="variants">'+[['in','Entrada'],['out','Salida'],['loop','Ciclo']].map(([k,n])=>'<button data-variant="'+k+'" aria-pressed="'+(variant===k)+'">'+n+'</button>').join('')+'</div>';
  t+='<textarea class="editor '+(editable?mode:'code')+'" spellcheck="false" aria-label="'+(editable?'Texto editable':mode==='css'?'Código CSS':mode==='embed'?'Código para insertar':'Código HTML')+'" '+(editable?'':'readonly')+'>'+html(mode==='code'&&engine!=='fragment'?pretty9(exportData()):exportData())+'</textarea><p class="hint">'+hint+'</p>';
 }
 const noun=mode==='prompt'?'prompt':mode==='css'?'CSS':mode==='embed'?'bloque':target(id);
 t+=`<div class="tbar"><button class="primary" id="primary">${icon('copy',17)} Copiar ${noun}</button>${mode==='preview'&&isGuide?'<button class="tButton" data-mode="template">'+icon('pen',17)+' Editar plantilla</button>':mode==='template'||mode==='prompt'?'<button class="tButton" id="restore">'+icon('reset',17)+' Restablecer</button>':''}</div>`;
 output.innerHTML=t;
 if($('.demoLib',output))$('.demoLib',output).onclick=e=>tryLibrary(id,currentValue,e.currentTarget);
 if($('.art',output))paint($('.art',output));
 const iframe=$('iframe',output);
 if(iframe){
  if(webFx[id]?.story)$('.frame',output).insertAdjacentHTML('afterend',motionPick(id));
  inspectorExtras(id,iframe);configureStory(id,iframe);compact9(id);
  if(startTransition)iframe.addEventListener('load',()=>iframe.contentWindow.postMessage({seek:preferStill.matches?1:0,start:!preferStill.matches},'*'),{once:true});
  assignPreview(iframe,id,currentValue)
 }
 if($('#adjust')){
  const slider=$('#adjust');
  slider.oninput=()=>{currentValue=Number(slider.value);$('output',output).textContent=currentValue+d.range.split('|')[4];iframe.contentWindow.postMessage(currentValue,'*')};
  $('#resetControl').onclick=()=>{slider.value=initial(id);slider.oninput()};
 }
 if($('.editor',output)&&['template','prompt'].includes(mode)){
  const storage=mode==='template'?drafts:requests,draftKey=mode==='template'?id:promptKey();
  $('.editor',output).oninput=e=>storage[draftKey]=e.target.value;
  $('#restore').onclick=()=>{delete storage[draftKey];drawPlay()};
 }
 const asText=isGuide||mode==='prompt';
 const ext=mode==='code'&&engine==='fragment'?(webFx[id].draw?'js':'css'):mode==='css'?'css':mode==='embed'||asText?'txt':'html';
 $('#primary').onclick=e=>copyText(exportData(),e.currentTarget);
 $('.tbar',output).insertAdjacentHTML('beforeend','<button class="tButton download" id="download">'+icon('download',17)+' Descargar '+ext.toUpperCase()+'</button>');
 if(mode==='preview'&&webFx[id]){
  $('#download').hidden=true;
  $('#primary').insertAdjacentHTML('afterend','<button class="tButton" id="getPrompt">'+icon('copy',17)+' Copiar prompt</button>');
  $('#getPrompt').onclick=e=>copyText(requests[promptKey()]??promptFor(id),e.currentTarget)
 }
 $('#download').onclick=()=>{
   const url=URL.createObjectURL(new Blob([exportData()],{type:ext==='txt'?'text/plain':ext==='css'?'text/css':ext==='js'?'text/javascript':'text/html'+';charset=utf-8'}));
   const link=document.createElement('a');
   link.href=url;link.download='trama-'+id+(mode==='prompt'?'-prompt':mode==='code'&&engine!=='native'?'-'+engine:'')+'.'+ext;
   output.append(link);link.click();link.remove();
   setTimeout(()=>URL.revokeObjectURL(url),60000);
 };
}
function openDetail(id){
 if(!order.includes(id))return;
 if(needs(id,()=>{if(location.hash==='#metodo/'+id)openDetail(id)}))return;
 variant=methods[id].category==='leaveFx'?'out':'in';
 stopInline();clearPin();
 current=id;mode='preview';engine='native';currentValue=initial(id);
 if(history.state?.viewCode&&location.hash==='#metodo/'+id)mode=guide(id)?'template':'code';
 const m=methods[id],stat=demand[id],story=webFx[id]?.story;
 if(assetFile(id))loadPhotos(assetFile(id));
 detail.innerHTML=`<div class="dialogTop"><h2 id="dTitle">${m.title}</h2>${saveBtn(id,'iconBtn')}<button class="iconBtn" data-close aria-label="Cerrar ficha" autofocus>${icon('close')}</button></div>
 <div class="dialogGrid"><div class="play"><div class="tabs" role="group" aria-label="Contenido"></div><div id="output"></div></div><section class="notes">
 <span class="tag motionNote">${story?stylesByName[chosenMotion(id)]:categories[m.category]}</span><p class="lead">${story?storyLead(id):m.goal}</p><h3>Cómo aplicarlo</h3><ol>${steps9(id).map(s=>'<li>'+html(s)+'</li>').join('')}</ol>
 ${id==='sala16'?'<a href="Trama-apertura.html" download="Trama-apertura.html" class="tButton" id="introHTML">'+icon('download',17)+' Descargar entrada de Trama</a>':''}
 ${/(?:22|31|33)$/.test(id)?'<div class="credit22">Inspirado en '+sourceFor(id,m.ref)+'</div>':''}
 <details class="more9"><summary>Ejemplo y referencias</summary>${story?storyInfo(id):'<h3>Ejemplo práctico</h3><p>'+m.example+'</p>'}${/(?:22|31|33)$/.test(id)?'':sourceFor(id,m.ref)}${awardInfo(id)}
 <div class="creditBar"><button id="share">${icon('link',16)} Copiar enlace</button><button id="credit">${icon('copy',16)} Copiar crédito</button></div>
 ${stat?'<div class="popNote">La consulta «'+stat[1]+'» registra unas '+num(stat[0])+' búsquedas mensuales a nivel mundial según <a class="under" href="'+sources.trend[1]+'" target="_blank" rel="noopener noreferrer">The SEO Labs</a>.</div>':''}
 </details></section></div>`;
 $('#share').onclick=e=>copyText(linkFor(id),e.currentTarget);
 $('#credit').onclick=e=>copyText(shareText(id),e.currentTarget);
 if(!detail.open)detail.showModal();detail.scrollTop=0;drawPlay();document.title=m.title+' · Trama';
}
function showInfo(){
 info.innerHTML=`<div class="dialogTop"><h2 id="aboutTitle">Fuentes y criterios</h2><button class="iconBtn" data-dismiss aria-label="Cerrar">${icon('close')}</button></div>
 <div class="aboutBody"><p>Web reúne ${webIds.length} efectos animados con código descargable. General contiene ${generalIds.filter(id=>!guide(id)).length} ejemplos de interfaz y ${generalIds.filter(guide).length} métodos de UX con plantillas. Las demostraciones usan datos ilustrativos y algunas fotografías se generaron con IA. En cada ficha puedes copiar el crédito con su enlace directo. El icono de hoja activa el modo ligero para reducir el trabajo de las animaciones. Los guardados se conservan en el navegador.</p>
 <h3>Más buscados</h3><p>${trendNote} Para comparar sin mezclar proveedores se tomaron ${popular.length} consultas de una misma lista, ordenadas por su volumen estimado. La selección se revisó en diciembre de 2026. «Destacados» alterna temas por criterio editorial.</p>${ref('trend')}
 <h3>Uso profesional</h3><p>La colección de uso frecuente recoge técnicas incluidas en la encuesta UXPA de 2024. Mide el uso que declararon sus participantes.</p>${ref('study')}
 <h3>Guías de referencia</h3><p>Las fichas enlazan a lecturas para profundizar. Estas son algunas de las guías consultadas.</p>${['research','service','manual','double','checks','patterns','gov','css','design','system'].map(ref).join('')}
 <h3>Inspiración</h3><p>La galería de Nibble inspiró la exploración por tarjetas y el acceso al código. Trama ofrece implementaciones propias. Los sitios premiados y las bibliotecas aparecen como referencias de diseño.</p>${ref('nibble')}</div>`;
 info.showModal();info.scrollTop=0;
}
function filterEnd(){
 filters.classList.toggle('atEnd',filters.scrollLeft+filters.clientWidth>=filters.scrollWidth-3);
}
function checkFilters(){
 filters.classList.remove('cut');
 filters.classList.toggle('cut',filters.scrollWidth>filters.clientWidth+2);
 filterEnd();
}
filters.addEventListener('scroll',filterEnd,{passive:true});
window.addEventListener('resize',checkFilters);
document.fonts.ready.then(checkFilters);
function resetFilters(){
 state.cat='all';state.query='';state.sort='featured';q.value='';filters.scrollLeft=0;
}
function setMenu(open){
 $('#navigation').classList.toggle('open',open);
 $('#toggleMenu').setAttribute('aria-expanded',String(open));
 $('#toggleMenu').innerHTML=icon(open?'close':'menu');
}
function searchOpen(open){
 $('.top').classList.toggle('searching',open);
 $('#mobileSearch').innerHTML=icon(open?'close':'search');
 $('#mobileSearch').setAttribute('aria-label',open?'Cerrar búsqueda':'Buscar métodos');
 if(open){setMenu(false);q.focus();q.select()}
}
function sortOpen(open){
 $('#sort').setAttribute('aria-expanded',String(open));$('#options').hidden=!open;
}
function closeDetail(){
 if(history.state?.trama&&location.hash.startsWith('#metodo/')){
  const last=location.hash;
  history.back();
  setTimeout(()=>{if(detail.open&&location.hash===last&&history.state?.previous){history.replaceState(null,'',history.state.previous);route()}},260)
 }
 else{history.replaceState(null,'',webFx[current]?'#web/'+broadPath[webGroup(current)]:'#general');route()}
}
function route(){
 $('.other34').open=false;
 if($('#cinema').open)$('#cinema').close();
 sortOpen(false);setMenu(false);
 const [page,key]=location.hash.slice(1).split('/');
 if(page!=='panel'&&typeof closePanel==='function')closePanel();
 if(page==='coleccion'&&key==='premios'&&state.collection!=='premios')awardMode='';
 if(info.open&&!['github','recursos','integrar'].includes(page))info.close();
 if(page==='metodo'&&!order.includes(key)){
   history.replaceState(null,'','#web');
   route();notice('Esa ficha ya no está en la selección. Puedes explorar las que siguen disponibles.');return
 }
 if(page==='metodo'&&order.includes(key)){
  if(!grid.childElementCount&&state.page!=='estilos'&&state.page!=='descubrir'){state.page=webFx[key]?'web':'general';state.collection='';resetFilters();if(webFx[key])state.cat=webGroup(key);render()}
  openDetail(key);return;
 }
 if(page==='github'||page==='recursos'||page==='integrar'){
   if(detail.open){
    if($('.art',detail))resizer.unobserve($('.art',detail));
    detail.close();document.body.append(messageEl);detail.replaceChildren();current=''
   }
   if(state.page!=='web'||state.cat!=='all'||state.query||!grid.childElementCount){
    state.page='web';state.collection='';resetFilters();searchOpen(false);render();focusActive()
   }
   showSources(page==='integrar'?'kit':page==='github');return;
 }
 const closeOnly=detail.open;
 if(closeOnly){
  if($('.art',detail))resizer.unobserve($('.art',detail));detail.close();document.body.append(messageEl);$('#output').replaceChildren();detail.replaceChildren();current='';
 }
 if(page==='inspiracion'||page==='estilos'||page==='descubrir'){
  if(closeOnly&&state.page===page&&state.source===key){document.title=$('#title').textContent+' · Trama';return}
  const where=location.hash;
  Promise.all([acquireChunk('inspiracion'),page==='estilos'?acquireChunk('estilos31'):page==='descubrir'?acquireChunk('descubrir33'):null]).then(()=>{
   if(location.hash!==where)return;
   state.page=page;state.source=key;state.demos34=false;state.host31='';state.limit31=12;state.collection='';resetFilters();searchOpen(false);
   render();window.scrollTo(0,0)
  },()=>{
   if(location.hash!==where)return;
   history.replaceState(null,'','#web');route();notice('Vuelve a abrir Inspiración cuando tengas conexión.')
  });return;
 }
 if(page==='panel'){
  if(closeOnly&&state.page==='panel'&&$('#lessons .lamina')){document.title='Panel de diseño · Trama';return}
  state.page='panel';state.collection='';resetFilters();searchOpen(false);
  clearGallery();resizer.disconnect();grid.replaceChildren();showing=[];moreBtn.hidden=true;
  document.body.dataset.area='panel';document.title='Panel de diseño · Trama';
  for(const a of $$('.menu a,.quick a'))a.hash==='#panel'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  const section=$('#lessons');section.hidden=false;section.textContent='Preparando el panel…';
  acquireChunk('panel').then(()=>{if(location.hash==='#panel')return renderPanel(section)}).catch(()=>{if(location.hash!=='#panel')return;section.innerHTML='<button class="tButton">Volver a cargar el panel</button>';section.firstChild.onclick=route});
  window.scrollTo(0,0);return;
 }
 if(page==='cursos'||page==='curso'){
  state.page='cursos';state.collection='';resetFilters();searchOpen(false);
  clearGallery();resizer.disconnect();grid.replaceChildren();showing=[];moreBtn.hidden=true;
  document.body.dataset.area='cursos';
  $$('.menu a,.quick a').forEach(a=>{if(a.hash==='#cursos')a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const section=$('#lessons'),where=location.hash;
  section.hidden=false;section.textContent='Cargando cursos…';
  acquireChunk('cursos').then(()=>{if(location.hash===where)renderLessons(key)},()=>{
   if(location.hash===where){section.innerHTML='<button class="tButton">Volver a cargar los cursos</button>';$('button',section).onclick=route}
  });window.scrollTo(0,0);return;
 }
 const nextPage=(page==='colecciones'||page==='coleccion'&&owns(collections,key))?'colecciones':page==='guardados'?'guardados':page==='general'||page==='explorar'?'general':'web';
 const collection=page==='coleccion'&&owns(collections,key)?key:'';
 if(closeOnly&&state.page===nextPage&&state.collection===collection){document.title=$('#title').textContent+' · Trama';return}
 state.page=nextPage;state.collection=collection;resetFilters();searchOpen(false);
 if(nextPage==='web')state.cat=key==='nuevos'?'fresh':Object.keys(broadPath).find(k=>broadPath[k]===key)||Object.keys(motionUrls).find(k=>motionUrls[k]===key)||'all';
 render();focusActive();
 window.scrollTo(0,0);
}
function applyQuery(){
 if(state.page==='colecciones'&&!state.collection){
  state.page='general';history.pushState(null,'','#general');state.cat='all';state.sort='featured';
 }
 if(state.page==='web'){
  if(!state.query&&q.value)state.previousGroup=state.cat;
  state.cat=q.value?'all':state.previousGroup||'all';
 }
 state.limit31=12;state.query=q.value;render();window.scrollTo(0,0)
}
const messageEl=$('#notice');
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
if(/Mac|iPhone|iPad/.test(navigator.platform))$('kbd').textContent='⌘ K';
filters.addEventListener('wheel',e=>{if(e.deltaX||Math.abs(e.deltaY)<4||!e.shiftKey)return;if(filters.scrollWidth>filters.clientWidth){e.preventDefault();filters.scrollLeft+=e.deltaY}},{passive:false});
$('#about').onclick=showInfo;
$('#sort').onclick=()=>sortOpen($('#options').hidden);
$('#toggleMenu').onclick=()=>setMenu(!$('#navigation').classList.contains('open'));
$('#mobileSearch').onclick=()=>{let on=$('.top').classList.contains('searching');if(on){q.value='';applyQuery()}searchOpen(!on)};
$('#clear').onclick=()=>{q.value='';applyQuery();q.focus()};
q.oninput=applyQuery;
q.onkeydown=e=>{if(e.key==='Enter'){if(state.page==='descubrir'||state.page==='estilos'||state.page==='inspiracion'&&inDirectory24()){q.blur();return}let list=getList();if(list.length===1)openByLink(list[0]);else q.blur()}};
$('#view').onclick=e=>{let id=e.target.closest('button')?.id;if(!id)return;state.view=id;keep('view',id);render()};
function openByLink(id){
 history.pushState({trama:true,previous:location.hash||'#web'},'','#metodo/'+id);openDetail(id)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');
 if(!e.target.closest('#sorting'))sortOpen(false);
 const extra=$('.other34');if(!e.target.closest('.other34')||e.target.closest('.other34 a'))extra.open=false;
 if(e.target.closest('.other34 summary'))return;
 if(!e.composedPath().includes($('#toggleMenu'))&&$('#navigation').classList.contains('open'))setMenu(false);
 if((e.target===info||e.target===detail)){
  const rect=e.target.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)e.target===info?info.close():closeDetail()
 }
 if(!el)return;
 if(el.classList.contains('jump')){e.preventDefault();$('#main').focus();return}
 const data=el.dataset;
 if(data.codeView){const id=data.codeView;history.pushState({trama:true,viewCode:true,previous:location.hash||'#web'},'','#metodo/'+id);openDetail(id);return}
 if(data.estilo!==undefined){awardMode=data.estilo;render();const b=$('[data-estilo="'+awardMode+'"]');b?.focus({preventScroll:true});b?.scrollIntoView({block:'nearest',inline:'nearest'});return}
 if(['#recursos','#github'].includes(el.hash)&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();setMenu(false);showSources(el.hash==='#github');return}
 if(data.hub){showSources(data.hub==='kit'?'kit':data.hub==='repos');$('.hub [aria-pressed=true]').focus({preventScroll:true});return}
 if(el.hash?.startsWith('#metodo/')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();openByLink(el.hash.split('/')[1]);return
 }
 if(state.page==='estilos'&&el.hash==='#estilos'&&location.hash===el.hash){e.preventDefault();route();return}
 if(el.closest('.top')&&el.tagName==='A'&&el.hash===location.hash){e.preventDefault();route();return}
 if(data.repeat)el.closest('.card').querySelector('[data-play]').click();
 if(data.expand)expandEffect(data.expand);
 if(data.cat)selectTopic(data.cat);
 if(data.variant){variant=data.variant;drawPlay();$('.variants [aria-pressed=true]').focus({preventScroll:true})}
 if(data.sort){if(state.page==='web'&&state.cat!=='all')history.replaceState(null,'','#web');state.sort=data.sort;state.cat='all';sortOpen(false);$('#sort').focus();render()}
 if(data.save)changeSave(data.save);
 if(data.copy){let id=data.copy;if(needs(id,()=>{if(el.isConnected)el.click()}))return;copyText(guide(id)?drafts[id]??template(id):sourceCode(id),el)}
 if(data.engine){engine=data.engine;drawPlay();$('.engines [aria-pressed=true]').focus({preventScroll:true})}
 if(data.mode){mode=data.mode;if(engine==='fragment')engine='native';drawPlay();$('.tabs [aria-pressed=true]').focus({preventScroll:true})}
 if(el.hasAttribute('data-close'))closeDetail();
 if(el.hasAttribute('data-dismiss'))info.close();
});
info.onclose=()=>{if(info.open)return;document.body.append(messageEl);info.replaceChildren();if(['#github','#recursos','#integrar'].includes(location.hash)){history.replaceState(null,'','#web');if(state.page!=='web'||!grid.childElementCount)route()}};
detail.oncancel=e=>{e.preventDefault();closeDetail()};
document.addEventListener('keydown',e=>{
 if(detail.open||info.open||$('#cinema').open||$('#aperturaTrama'))return;
 if(e.key==='Escape'&&$('.other34').open){$('.other34').open=false;$('.other34 summary').focus();return}
 if(state.page!=='cursos'&&state.page!=='panel'&&(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&e.target!==q))){e.preventDefault();searchOpen(true);return}
 if(e.key==='Escape'){
  if(!$('#options').hidden){sortOpen(false);$('#sort').focus()}
  else if($('#navigation').classList.contains('open')){setMenu(false);$('#toggleMenu').focus()}
  else if(e.target===q&&q.value){e.preventDefault();$('#clear').click()}
  else{q.blur();searchOpen(false)}
 }
 if(e.key==='ArrowDown'&&e.target===$('#sort')){e.preventDefault();sortOpen(true);$('#options button').focus()}
});
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{if(e.key==='trama-saved'){saved.clear();for(const k of [read('saved',[])].flat())if(order.includes(k))saved.add(k);if(state.page==='guardados')render();else updateSaves()}});
$('#cinema').onclose=dismissCinema;setupGallery();updateTheme();
if(window.presentacion&&/^#(metodo|recursos|integrar|github)(\/|$)/.test(location.hash)){
 // Una visita a una ficha también necesita una galería bajo la última apertura.
 const key=location.hash.split('/')[1];
 if(location.hash.startsWith('#metodo/')&&order.includes(key)){
  state.page=webFx[key]?'web':'general';
  if(webFx[key])state.cat=webGroup(key);
  acquire(key).catch(()=>{});
 }
 render();window.presentacion.then(route)
}else route();
