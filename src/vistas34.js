'use strict';
// Las láminas se sirven desde Trama. La URL externa sólo se abre por decisión de la persona.
const imageIndex34=new Map(previews34.map(([url,,type],i)=>[url,{i,type}]));
const labels34=['Portada de la fuente','Vista del sitio','Vista del ejemplo','Icono','Identidad visual','Vista del proyecto','Ejercicio de Trama'];
const arrow34='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18 18 6M6.5 6H18v11.5"/></svg>';
const pict34={
 trending:'M2 18 10 10l4 4 8-9m-7 0h7v7',
 websites:'M3 7h18M6 4h12q3 0 3 3v11q0 2-2 2H5q-2 0-2-2V7q0-3 3-3Z',
 posts:'M5 4h14v16H5zM8 8h8M8 12h7M8 16h4',
 herramientas:'M14 4a6 6 0 0 0-6.5 7.5L3 16a3 3 0 0 0 4 4l5-5a6 6 0 0 0 7-7l-4 4-3-1-1-3Z',
 recursos:'M8 6 2 12l6 6M16 6l6 6-6 6M14 3l-4 18',
 ofertas:'M3 4h9l9 9-8 8-10-10Zm4 4h.5v.5H7Z',
 plantillas:'M4 3h16v18H4ZM4 9h16M10 9v12',apps:'M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2ZM10 18h4',
 iconos:'M9 3h6q6 0 6 6v6q0 6-6 6H9q-6 0-6-6V9q0-6 6-6Z',
 logos:'M12 2v20M2 12h20M5 5l14 14M5 19 19 5',
 og:'M3 4h18v16H3ZM3 17l5-6 4 4 4-5 5 6M9 8h.1',
 hero:'M3 5h18v14H3ZM3 12h18M8 9h8',
 cta:'M5 4l13 7-6 1-2 6ZM13 15l5 5',
 footer:'M3 5h18v14H3ZM3 14h18M6 16.5h5',
 '3d':'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10',
 texto:'M4 8V4h16v4m-8-4v16m-4 0h8',datos:'M4 20v-8m8 8V4m8 16V9',
 menu:'M3 5h18M3 12h18M3 19h11',scroll:'M12 2v19m-6-6 6 6 6-6',
 entrada:'M3 12h12m-5-5 5 5-5 5M14 3h7v18h-7',cambio:'M3 8h17l-4-4M21 16H4l4 4',
 premios:'M7 4h10v6a5 5 0 0 1-10 0ZM7 6H3q0 7 5 7m9-7h4q0 7-5 7m-4 2v5m-4 0h8'
};
const sym34=k=>pict34[k]?`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${pict34[k]}"/></svg>`:icon(k||'layers',18);
const link34=(url,label,cls='')=>'<a href="'+html(url)+'" class="'+cls+'" '+(url.startsWith('#')?'':'target="_blank" rel="noopener noreferrer"')+'>'+html(label)+(url.startsWith('#')?'':arrow34)+'</a>';
const go34=(u)=>{if(location.hash===u)route();else location.hash=u};
function photo34(r,large=false){
 const pic=imageIndex34.get(r.url);if(!pic)return '';
 const slot=pic.i%8;
 return `<span class="frame34" role="img" aria-label="${labels34[pic.type]} · ${html(r.name)}"><span class="crop34"><img src="vistas34-${Math.floor(pic.i/8)}.webp" width="2496" height="780" loading="${large?'eager':'lazy'}" decoding="async" alt="" style="--left:${-100*(slot%4)}%;--top:${-100*Math.floor(slot/4)}%"></span></span>`
}
function inspect34(r){
 if(byURL35.has(r.url))return abrir35(r);
 const pic=imageIndex34.get(r.url),title=r.sub||new URL(r.url).hostname.replace(/^www\./,'');
 const links=(r.links||[]).map(x=>link34(x.url,x.label)).join('');
 info.innerHTML=`<div class="inspect34"><div class="dialogTop"><div><small>${html(title)}</small><h2 id="aboutTitle">${html(r.name)}</h2></div>
 <button class="iconBtn" type="button" data-dismiss aria-label="Cerrar">${icon('close')}</button></div>
 ${pic?'<a href="'+html(r.url)+'" class="large34" target="_blank" rel="noopener noreferrer" aria-label="Abrir '+html(r.name)+'">'+photo34(r,true)+'</a>':''}
 <section><p>${html(r.tip)}</p>
 <div class="options34">${link34(r.url,r.action||'Ver original','primary34')}
 ${r.practice?'<button type="button" data-code-view="'+html(r.practice)+'">Código de Trama</button>':''}${r.local?link34(r.local.url,r.local.label):''}
 ${r.prompt?'<button type="button" data-p34 aria-expanded="false" aria-controls="prompt34">Ver prompt</button>':''}</div>
 ${r.prompt?'<div id="prompt34" hidden><textarea class="editor" rows="6" readonly aria-label="Prompt"></textarea><button class="tButton">Copiar prompt</button></div>':''}
 ${links?'<div class="related34">'+links+'</div>':''}
 <small>${pic?labels34[pic.type]+' · ':''}${html(new URL(r.url).hostname.replace(/^www\./,''))}</small></section></div>`;
 if(r.practice)$('[data-code-view]',info).onclick=()=>info.close();
 if(r.prompt){
  const box=$('#prompt34'),b=$('[data-p34]',info),text=$('textarea',box);
  b.onclick=()=>{if(!text.value)text.value=r.prompt();box.hidden=!box.hidden;b.textContent=box.hidden?'Ver prompt':'Ocultar prompt';b.setAttribute('aria-expanded',String(!box.hidden));if(!box.hidden)box.scrollIntoView({block:'nearest'})};
  $('button',box).onclick=e=>copyText(text.value,e.currentTarget)
 }
 for(const a of $$('a[href^="#"]',info))a.addEventListener('click',e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey)info.close()});
 info.append(messageEl);info.showModal();info.scrollTop=0
}
function tile34(r,cls=''){
 const lab=byURL35.get(r.url);
 const label=html(r.title||r.name),tag=html(r.sub||new URL(r.url).hostname.replace(/^www\./,''));
 return `<article class="tile34 ${cls}"><button type="button" class="tileMain34" aria-haspopup="dialog" aria-label="Ver detalles de ${label}">${photo34(r)}
 <span class="name34"><strong>${lab?icon('play',13):''}${label}</strong><span>${lab&&!r.title?'Ejercicio de Trama':tag}</span></span></button>
 <a href="${html(r.url)}" target="_blank" rel="noopener noreferrer" aria-label="Visitar ${label}" title="Abrir en otra pestaña">${arrow34}</a></article>`
}
function print34(target,rows,cls,emptyText='Prueba otro término o cambia de sección.'){
 target.replaceChildren();target.onclick=null;
 if(!rows.length){
  target.innerHTML='<div class="empty34"><h2>Sin resultados</h2><p>'+html(emptyText)+'</p><button class="tButton">Limpiar filtros</button></div>';
  $('button',target).onclick=()=>{state.host31='';q.value='';applyQuery()};return
 }
 const photos=[],links=[];
 for(const item of rows)(imageIndex34.has(item.url)?photos:links).push(item);
 const mount=(parent,items)=>{
  for(const item of items){
   parent.insertAdjacentHTML('beforeend',tile34(item,cls));
   const tile=parent.lastElementChild;
   $('button',tile).onclick=()=>inspect34(item);
   if(byURL35.has(item.url)){
    const frame=$('.frame34',tile);frame.dataset.study=item.url;observe35.observe(frame);
    const main=$('button',tile);
    main.onpointerenter=e=>{if(e.pointerType==='mouse')prioritize35(frame)};
    main.onfocus=()=>prioritize35(frame)
   }
   const img=$('img',tile);if(img)img.onerror=()=>{const frame=img.closest('.frame34');frame.classList.add('failed34');frame.textContent='Vista previa no disponible'}
  }
 };
 if(photos.length){
  const list=document.createElement('div'),more=document.createElement('button');
  list.className='wall34';more.className='tButton next34';
  target.append(list,more);
  const batch=n=>{
   const start=list.childElementCount;mount(list,photos.slice(start,start+n));
   const left=photos.length-list.childElementCount;
   more.textContent='Mostrar más';more.hidden=left<=0;
   if(start)$('button',list.children[start])?.focus({preventScroll:true})
  };
  more.onclick=()=>{state.limit31=(state.limit31||12)+12;batch(12)};
  batch(state.limit31||12)
 }
 if(links.length){
  const extra=document.createElement('details');
  extra.className='extra34';extra.open=!photos.length;
  extra.innerHTML='<summary>Enlaces sin vista previa <span>'+links.length+'</span></summary><div class="links34"></div>';
  target.append(extra);mount($('.links34',extra),links)
 }
}
const library34=[['#inspiracion/sitios','Galerías','grid'],['#inspiracion/proyectos','Proyectos','websites'],['#inspiracion/premiados','Premiados','premios'],['#inspiracion/herramientas','Bibliotecas','layers']];
const motion34=[['#descubrir/3d','Interacción 3D','3d'],['#descubrir/texto','Tipografía','texto'],['#descubrir/fotos','Galerías de fotos','og'],['#descubrir/datos','Paneles y datos','datos'],['#descubrir/menu','Navegación','menu'],['#descubrir/scroll','Scroll','scroll'],['#descubrir/cursor','Cursor','cta'],['#descubrir/entrada','Entradas','entrada'],['#descubrir/cambio','Transiciones','cambio']];
function menu34(groups,active,tools='',customLabel='Secciones'){
 const rail=$('#inspire22'),scope=$('#scope34');
 rail.dataset.key='visual34';rail.onclick=rail.onkeydown=null;
 const item=([u,n,i])=>'<a href="'+html(u)+'"'+(u===active?' aria-current="page"':'')+'>'+sym34(i)+'<span>'+html(n)+'</span></a>';
 const options=([u,n])=>'<option value="'+html(u)+'"'+(u===active?' selected':'')+'>'+html(n)+'</option>';
 rail.innerHTML='<nav class="rail34" aria-label="'+customLabel+'">'+groups.map(([label,links,fold])=>{
  const chunk=links.map(item).join('');
  if(fold)return '<details '+(links.some(row=>row[0]===active)?'open':'')+'><summary>'+html(label)+icon('down',16)+'</summary>'+chunk+'</details>';
  return '<div>'+(label?'<strong>'+html(label)+'</strong>':'')+chunk+'</div>'
 }).join('')+'</nav>';
 scope.hidden=false;scope.innerHTML='<label class="picker34">'+icon('layers',17)+'<span>'+customLabel+'</span>'+icon('down',14)+'<select aria-label="'+customLabel+'">'+groups.map(([label,items])=>'<optgroup label="'+html(label||customLabel)+'">'+items.map(options).join('')+'</optgroup>').join('')+'</select></label>'+tools;
 $('.picker34 select',scope).onchange=e=>go34(e.target.value);
 const nav=$('.rail34',rail),focus=$('[aria-current]',nav);
 if(focus&&focus.offsetTop+focus.offsetHeight>nav.clientHeight)nav.scrollTop=Math.max(0,focus.offsetTop-nav.clientHeight*.56)
}
function intro34(title,count,search){
 document.title=title+' · Trama';$('#title').textContent=$('#current').textContent=title;
 $('#count').textContent=String(count);$('#count').title='Referencias de esta sección';
 $('#actions').hidden=$('#filterLine').hidden=filters.hidden=$('#intro').hidden=$('#goNext').hidden=$('#empty').hidden=true;
 q.placeholder=search;q.setAttribute('aria-label',search);$('#clear').hidden=!state.query;$('kbd').hidden=!!state.query;
 clearGallery();resizer.disconnect();moreBtn.hidden=true;showStats=false;
 showing=[];drawn=0;grid.replaceChildren();grid.className='catalogue grid';
}
function samples34(ids){
 showing=ids;drawn=ids.length;grid.setAttribute('aria-label','Demos con código');
 grid.innerHTML=ids.map(id=>galleryCard(id,false)).join('');
 if(ids.length){bindGallery();updateSaves()}
}
