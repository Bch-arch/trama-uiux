'use strict';
const bySource22=Object.fromEntries(bases22.flatMap(s=>s.ids.map(id=>[id,s])));
function selection22(){return bases22.find(s=>s.id===state.source)}
function list22(){return selection22()?.ids||seleccion22}
function inspire22(){
 const area=$('#inspire22'),selected=selection22(),source=selected||bases22[0];
 const destination=(url,name)=>'<a target="_blank" rel="noopener noreferrer" href="'+html(url)+'">'+html(name)+icon('link',14)+'</a>';
 const direct=(item)=>destination(item.url,item.label);
 const bar=key=>key?'#inspiracion/'+key:'#inspiracion';
 const chip=(id,name,n)=>'<a href="'+bar(id)+'" '+((selected?.id||'')===id?'aria-current="page"':'')+'>'+name+'<span>'+n+'</span></a>';
 if(area.dataset.key===(selected?.id||'all')&&area.childElementCount)return;
 area.onclick=null;
 area.dataset.key=selected?.id||'all';
 area.innerHTML=toggle24(false)+'<nav aria-label="Filtrar por biblioteca">'+chip('','Selección',seleccion22.length)+bases22.map(s=>chip(s.id,s.name,s.ids.length)).join('')+'</nav>'+
 '<div class="sourceRow"><div class="primary22"><strong>'+source.name+'</strong>'+source.links.slice(0,3).map(direct).join('')+'</div>'+
 '<details><summary>'+icon('layers',17)+' Todas las bibliotecas</summary><div class="dir22">'+
 bases22.map(s=>'<section><h3><a href="'+bar(s.id)+'">'+s.name+' <span>'+s.ids.length+' con código</span></a></h3><div>'+s.links.map(direct).join('')+'</div></section>').join('')+
 '</div></details></div><p>'+ (selected?.id==='shadcn'?'Patrocinador de Godly. ':selected?.id==='recent'?'Aquí redirige godly.website. ':'')+
 'Las fichas incluyen código original de Trama. Los enlaces abren las referencias y algunas requieren una cuenta.</p>';
 const strip=area.querySelector('nav'),link=strip.querySelector('[aria-current]');
 if(link)strip.scrollLeft=Math.max(0,link.offsetLeft-strip.clientWidth/2+link.offsetWidth/2);
}
function credit22(id){
 const s=bySource22[id],record=inspos22[id];
 if(!s||!record)return '';
 return '<a class="origin22" target="_blank" rel="noopener noreferrer" title="'+html(record[0])+'" aria-label="Ver referencia de '+html(methods[id].title)+' en '+s.name+'" href="'+html(record[1])+'">'+s.name+icon('link',13)+'</a>';
}

