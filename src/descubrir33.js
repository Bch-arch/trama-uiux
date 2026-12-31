'use strict';
document.head.append(Object.assign(document.createElement('style'),{textContent:styleDiscover33}));
const sections33=discoverData33.secciones, keys33=Object.keys(sections33);
const references33=[...discoverData33.casos,...apps33].map(([group,name,url,tip,kind],id)=>{
 const host=new URL(url).hostname.replace(/^www\./,'');
 const technique=sections33[kind]||sections33[group];
 const terms=fold([name,host,tip,technique[0],sections33[group][0],group,kind].join(' '));
 return {group,name,url,tip,kind,host,id,terms};
});
const group33=k=>references33.filter(r=>keys33.indexOf(k)<14?r.group===k:r.kind===k);
const discoverView33=k=>'#descubrir'+(k==='trending'?'':'/'+k);
const external33=(u,t)=>'<a href="'+html(u)+'" target="_blank" rel="noopener noreferrer">'+t+icon('link',14)+'</a>';
const practice33=r=>{
 const byGroup={hero:'veloz33',og:'eco33',logos:'sello33',iconos:'prisma33',footer:'cierre33',cta:'esencia33',ofertas:'tirada33'};
 return byGroup[r.group]||(sections33[r.kind]||sections33[r.group])[2][0]
};
function brief33(r){
 const sample=methods[practice33(r)];
 return 'Diseña una interfaz para mi proyecto. Categoría de referencia · '+sections33[r.group][0]+'. Estudia «'+r.name+'» ('+r.url+') y usa textos e imágenes propios. '+r.tip+
 ' Para la interacción, toma como ejercicio «'+sample.title+'» de Trama. '+sample.goal+
 ' Entrega HTML semántico, CSS y JavaScript con GSAP para la entrada y la salida.'+
 (r.kind==='scroll'?' Vincula ScrollTrigger al avance de lectura, con scroll suave opcional en escritorio y desplazamiento nativo en móvil.':' Prioriza transform y opacity. Si añades scroll suave, conserva el desplazamiento nativo en móvil.')+
 ' Incluye una alternativa con movimiento reducido, control táctil y teclado, y detén la animación fuera de pantalla. Comprueba lectura y encuadre a 320, 390 y 1366 px.'
}
function entry33(r){
 const action=r.group==='recursos'?'Ver GitHub':r.group==='posts'?'Leer tutorial':r.group==='ofertas'?'Ver requisitos':'Ver original';
 return `<article class="entry33"><header><a href="${discoverView33(r.group)}">${html(sections33[r.group][0])}</a><span>${html(r.host)}</span></header>
 <h3>${external33(r.url,html(r.name))}</h3><p>${html(r.tip)}</p>
 <div class="tools33">${external33(r.url,action)}<button type="button" data-brief33="${r.id}" aria-expanded="false" aria-controls="brief33-${r.id}">Prompt</button><a href="#metodo/${practice33(r)}" title="${html(methods[practice33(r)].title)}">Código de Trama</a></div>
 <section id="brief33-${r.id}" hidden class="recipe33"></section></article>`
}
// Las tendencias son una selección local. Alternar fuentes evita que un solo sitio ocupe toda la primera página.
function highlights33(){
 const streams=['websites','posts','recursos','hero','plantillas','apps','footer','logos','og','cta','iconos','herramientas','ofertas'].map(group33);
 const list=[];for(let i=0;list.length<references33.length;i++){
  const row=streams.map(s=>s[i]).filter(Boolean);if(!row.length)break;
  list.push(...row);
 }
 return list;
}
const trending33=highlights33();
function renderDiscover33(){
 const root=$('#inspire22'),results=$('#discover33'),key=owns(sections33,state.source)?state.source:'trending';
 const [name,description,examples]=sections33[key],index=keys33.indexOf(key),front=key==='trending';
 const terms=fold(state.query).split(' ').filter(Boolean),query=terms.length>0,match=t=>terms.every(x=>t.includes(x));
 const catalog=front?trending33:group33(key),hits=catalog.filter(r=>match(r.terms));
 const go=k=>discoverView33(k);
 const chip=k=>'<a href="'+go(k)+'"'+(key===k?' aria-current="page"':'')+'>'+html(sections33[k][0])+'</a>';
 const source=index<14?bases22[0].links[index]:null;
 const group=(s,e,label)=>'<div><strong>'+label+'</strong>'+keys33.slice(s,e).map(chip).join('')+'</div>';
 document.title=name+' · Descubrir · Trama';$('#title').textContent=front?'Descubrir':name;
 $('#count').textContent=hits.length+(hits.length===1?' referencia':' referencias');$('#count').title='Referencias externas de esta selección';
 $('#actions').hidden=$('#filterLine').hidden=filters.hidden=$('#intro').hidden=$('#goNext').hidden=$('#empty').hidden=true;
 q.placeholder=front?'Buscar en Descubrir…':'Buscar en esta sección…';q.setAttribute('aria-label',q.placeholder);$('#clear').hidden=!state.query;$('kbd').hidden=!!state.query;
 root.dataset.key='descubrir33';root.onclick=null;
 const nav=keys33.slice(0,14);if(index>=14)nav.unshift(key);
 root.innerHTML=`<div class="bar33"><button class="all33" aria-controls="allSections33" aria-expanded="false">${icon('layers',17)} ${keys33.length} secciones ${icon('down',14)}</button><nav aria-label="Explorar categorías">${nav.map(chip).join('')}</nav></div>
 <div id="allSections33" hidden>${group(0,7,'Selección')+group(7,14,'Interfaz y marca')+group(14,keys33.length,'Movimiento y diseño')}</div>
 <div class="lead33"><p>${html(description)}</p><div><a href="#inspiracion">Inspiración</a><a href="#inspiracion/sitios">Bibliotecas</a>${source?external33(source.url,'Godly · '+html(source.label)):'<a href="#estilos">Estilos</a>'}</div></div>`;
 const menu=$('#allSections33'),toggle=$('.all33',root),navEl=$('nav',root),active=$('[aria-current]',navEl);
 navEl.scrollLeft=Math.max(0,active.offsetLeft-navEl.clientWidth*.48+active.offsetWidth*.5);
 toggle.onclick=()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))};
 root.onkeydown=e=>{if(e.key==='Escape'&&!menu.hidden){toggle.click();toggle.focus()}};
 const pool=front?[...new Set([...examples,...primicias33])]:examples;
 const demos=query?pool.filter(id=>{const m=methods[id];return match(fold([m.title,m.terms,m.goal].join(' ')))}):pool;
 function draw33(ids){
  clearGallery();resizer.disconnect();moreBtn.hidden=true;showStats=false;
  showing=ids;drawn=ids.length;grid.className='catalogue grid discoverGrid33';grid.setAttribute('aria-label','Demos originales de Trama con código');
  grid.innerHTML=ids.map(id=>galleryCard(id,false)).join('');
  if(ids.length){bindGallery();updateSaves()}
 }
 draw33(demos.slice(0,3));
 results.innerHTML=`<div class="title33"><h2>${hits.length?'Referencias seleccionadas':'Sin referencias en esta selección'}</h2>
 ${demos.length>3?'<button class="expand33" aria-expanded="false" aria-controls="catalogue">Ver las '+demos.length+' demos</button>':''}
 ${query?'<button data-clear33>Limpiar búsqueda</button>':''}</div>
 <div class="rows33"></div><button class="tButton more33" hidden>Mostrar más</button>`;
 const list=$('.rows33',results),more=$('.more33',results);
 const paint=()=>{
  const start=list.childElementCount,end=start+12;
  list.insertAdjacentHTML('beforeend',hits.slice(start,end).map(entry33).join(''));
  if(start)list.children[start]?.querySelector('h3 a')?.focus({preventScroll:true});
  more.hidden=end>=hits.length;more.textContent='Ver '+Math.min(12,Math.max(0,hits.length-end))+' más';
 };
 paint();more.onclick=paint;
 results.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-clear33')){q.value='';applyQuery();q.focus();return}
  if(b.classList.contains('expand33')){
   const expand=b.getAttribute('aria-expanded')==='false';draw33(expand?demos:demos.slice(0,3));b.setAttribute('aria-expanded',String(expand));b.textContent=expand?'Mostrar menos demos':'Ver las '+demos.length+' demos';
   grid.children[expand?3:0]?.scrollIntoView({block:'center'});return
  }
  if(!b.hasAttribute('data-brief33'))return;
  const r=references33[b.dataset.brief33],box=$('#brief33-'+r.id);
  box.hidden=!box.hidden;b.setAttribute('aria-expanded',String(!box.hidden));b.textContent=box.hidden?'Prompt':'Cerrar';
  if(!box.hidden&&!box.childElementCount){
   box.innerHTML='<textarea class="editor" rows="6" readonly aria-label="Prompt de '+html(r.name)+'"></textarea><button type="button">Copiar prompt</button>';
   const edit=$('textarea',box);edit.value=brief33(r);
   $('button',box).onclick=ev=>copyText(edit.value,ev.currentTarget)
  }
 }
}
