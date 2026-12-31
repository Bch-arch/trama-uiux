'use strict';
document.head.append(Object.assign(document.createElement('style'),{textContent:referencesCSS24}));
const catalog24=makeIndex24(bases22,librariesUI,sources,awardList);
const sections24={sitios:'Galerías',proyectos:'Proyectos',premiados:'Premiados',herramientas:'Bibliotecas'};
const inDirectory24=()=>state.page==='inspiracion'&&owns(sections24,state.source);
const entries24=Object.entries(catalog24).flatMap(([section,items])=>items.map(item=>({
 item,section,terms:fold([sections24[section],item.name,item.url,item.tip,item.tag,...(item.links||[]).map(l=>l.label)].join(' '))
})));
function toggle24(active){
 return '<div class="toggle24"><a href="#descubrir">Descubrir</a><a href="#inspiracion" '+(!active?'aria-current="page"':'')+'>Demos<span> con código</span></a><a href="#estilos" '+(active==='estilos'?'aria-current="page"':'')+'>Estilos</a><a href="#inspiracion/sitios" '+(active===true?'aria-current="page"':'')+'>Sitios<span> de referencia</span></a></div>';
}
function reference24({item,section}){
 const {name,url,tag,tip,cover,links=[],local}=item;
 const destination=({label,url})=>'<a href="'+html(url)+'" '+(url.startsWith('#')?'class="internal24"':'target="_blank" rel="noopener noreferrer"')+'>'+html(label)+'</a>';
 const limit=links.length===4?4:3,more=links.slice(limit),art=cover!==undefined;
 const siteLabel=section==='premiados'?'Ver premio':'Visitar sitio';
 const image=art?'<div aria-hidden="true" class="poster24" style="--sheet:url('+(cover<9?'prisma':'proyectos')+'.webp);--x:'+([1,50,99][cover%3])+'%;--y:'+([1,50,99][Math.floor(cover%9/3)])+'%"></div>':'';
 return '<article class="reference24'+(art?' gallery24':'')+'"><a class="visit24" target="_blank" rel="noopener noreferrer" href="'+html(url)+'" aria-label="'+siteLabel+' · '+html(name)+'">'+
 image+(tag?'<span class="tag24">'+html(tag)+'</span>':'')+'<h2>'+html(name)+'</h2><span class="cta24">'+siteLabel+'</span></a>'+
 '<div class="body24"><p>'+html(tip)+'</p>'+
 (links.length?'<div class="links24">'+links.slice(0,limit).map(destination).join('')+'</div>':'')+
 (more.length?'<details><summary>Más secciones ('+more.length+')</summary><div class="links24">'+more.map(destination).join('')+'</div></details>':'')+
 (local?'<div class="local24">'+destination(local)+(name==='Godly'?destination({label:'Ver proyectos',url:'#inspiracion/proyectos'})+destination({label:'Explorar secciones',url:'#descubrir'}):'')+'</div>':'')+
 '</div></article>';
}
function renderDirectory24(){
 const key=state.source,area=$('#inspire22'),terms=fold(state.query).split(' ').filter(Boolean);
 const results=entries24.filter(r=>terms.length?terms.every(t=>r.terms.includes(t)):r.section===key);
 const heading='Sitios de referencia';
 $('#title').textContent=$('#current').textContent=heading;
 document.title=sections24[key]+' · '+heading+' · Trama';
 $('#actions').hidden=$('#filterLine').hidden=filters.hidden=$('#intro').hidden=$('#goNext').hidden=true;
 $('#count').textContent=results.length;
 $('#count').title=terms.length?'En todo el directorio':sections24[key];
 q.placeholder='Buscar sitios…';$('#clear').hidden=!state.query;$('kbd').hidden=!!state.query;
 const marker=terms.length?'search24':key;
 if(area.dataset.key!==marker){
  area.dataset.key=marker;
  const text=terms.length?'Resultados en las cuatro categorías.':{
   sitios:'Elige una galería o entra en una de sus secciones.',
   proyectos:'Entra al sitio original o revisa sus pantallas en Godly.',
   premiados:'Abre la ficha del premio o aprende la técnica con un ejemplo de Trama.',
   herramientas:'Visita la biblioteca original o explora su colección en Trama.'
  }[key];
  area.innerHTML=toggle24(true)+'<nav aria-label="Tipo de referencia">'+Object.entries(sections24).map(([id,title])=>
   '<a href="#inspiracion/'+id+'" '+(id===key&&!terms.length?'aria-current="page"':'')+'>'+title+'<span>'+catalog24[id].length+'</span></a>').join('')+
   '</nav><p class="hint24">'+text+' Algunos sitios requieren una cuenta.</p>';
  const strip=area.querySelector('nav'),active=strip.querySelector('[aria-current]');
  if(active)strip.scrollLeft=Math.max(0,active.offsetLeft-strip.clientWidth/2+active.offsetWidth/2);
  area.onclick=terms.length?e=>{if(e.target.closest('a')?.hash===location.hash){e.preventDefault();$('#clear').click()}}:null;
 }
 clearGallery();resizer.disconnect();showing=[];drawn=0;moreBtn.hidden=true;
 grid.className='directory24';grid.setAttribute('aria-label',heading);
 grid.innerHTML=results.map(reference24).join('');
 $('#empty').hidden=!!results.length;
 if(!results.length){
  $('#empty').innerHTML='<h2>No encontramos ese sitio</h2><button class="primary">Limpiar búsqueda</button>';
  $('#empty button').onclick=()=>$('#clear').click();
 }
}
