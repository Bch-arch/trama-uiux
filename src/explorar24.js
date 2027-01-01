'use strict';
document.head.append(Object.assign(document.createElement('style'),{textContent:referencesCSS24}));
const catalog24=makeIndex24(bases22,librariesUI,sources,awardList);
const sections24={sitios:'Galerías',proyectos:'Proyectos',premiados:'Premiados',herramientas:'Bibliotecas'};
const inDirectory24=()=>state.page==='inspiracion'&&owns(sections24,state.source);
const entries24=Object.entries(catalog24).flatMap(([section,items])=>items.map(item=>({
 item,section,terms:fold([sections24[section],item.name,item.url,item.tip,item.tag,...(item.links||[]).map(l=>l.label)].join(' '))
})));
function renderDirectory24(){
 const key=state.source,terms=fold(state.query).split(' ').filter(Boolean);
 const results=entries24.filter(r=>terms.length?terms.every(t=>r.terms.includes(t)):r.section===key);
 const title=terms.length?'Resultados':sections24[key];
 intro34(title,results.length,'Buscar sitios…');
 menu34([['',[['#descubrir','Tendencias','trending'],['#descubrir/websites','Sitios web','websites'],['#descubrir/posts','Posts','posts']]],['Directorio',library34],['',[['#inspiracion','Demos con código','recursos'],['#estilos','Estilos','layers']]]],'#inspiracion/'+key,'','Categorías');
 grid.className='directory24';grid.setAttribute('aria-label','Sitios de referencia');
 print34(grid,results.map(({item,section})=>{
  const {name,url,tag,tip,local}=item,links=[...(item.links||[])];
  if(name==='Godly')links.unshift({label:'Explorar en Trama',url:'#descubrir'},{label:'Proyectos',url:'#inspiracion/proyectos'});
  return {name,url,sub:tag||new URL(url).hostname.replace(/^www[.]/,''),tip,local,links,action:section==='premiados'?'Ver premio':'Visitar sitio'};
 }),'reference24')
}
