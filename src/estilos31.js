'use strict';
document.head.append(Object.assign(document.createElement('style'),{textContent:stylesCSS31}));
const temas31=atlas31.temas;
const lista31=atlas31.casos.map(([name,topic,style,tip,url,host],i)=>({
 name,topic,style,tip,url,host,i,terms:fold([name,topic,temas31[topic].name,style,tip,host,atlas31.fuentes[host]].join(' '))
}));
const porTema31=key=>lista31.filter(x=>x.topic===key);
const fuentes31=atlas31.fuentes;
const externo31=(u,label,cls='')=>'<a class="'+cls+'" href="'+html(u)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const aTema31=(k,txt)=>'<a href="#estilos/'+k+'">'+html(txt)+'</a>';
const selector31=(id,name,items,current)=>'<label class="choice31"><span class="sr">'+name+'</span><select id="'+id+'" aria-label="'+name+'">'+items.map(([v,l])=>'<option value="'+html(v)+'" '+(v===current?'selected':'')+'>'+html(l)+'</option>').join('')+'</select>'+icon('down',14)+'</label>';
function receta31(r){
 const spec=temas31[r.topic],goal=methods[spec.demo].goal;
 const cues={entrada:'Prepara una entrada breve que se ejecute una sola vez, sin bloquear la navegación. Muestra el contenido aunque falle un recurso.',espacio:'Define un eje de giro y un límite de profundidad. Admite arrastre y ofrece una vista estática para equipos modestos.',cursor:'Convierte la posición del puntero en coordenadas locales, con respuesta equivalente por toque y teclado. Conserva el scroll vertical.',cambio:'Prepara el destino antes de retirar la vista anterior. Restaura el foco y la posición de lectura al volver.'};
 const motion=['cursor','espacio','entrada','cambio','hero','galeria','nav','producto','tipografia','scroll','footer'].includes(r.topic);
 return 'Diseña el bloque «'+spec.name+'» para mi sitio. Usa «'+r.name+'» como referencia de '+r.style.toLowerCase()+' ('+r.url+'). Emplea contenido propio. '+r.tip+' '+(cues[r.topic]||'Como ejercicio de Trama, '+goal.charAt(0).toLowerCase()+goal.slice(1))+' '+
 (motion?'Usa una línea de tiempo de GSAP con entrada, pausa y salida. Si el efecto depende del recorrido, sincroniza ScrollTrigger con el scroll suave y conserva el desplazamiento nativo en móvil.':'Mantén los datos legibles durante el cambio de estado. Si ya usas GSAP, anima solo opacidad y transformación, con una transición CSS de respaldo.')+
 ' Entrega HTML, CSS y JavaScript reutilizables. Conserva el foco visible, el teclado, el uso táctil y una versión estática con prefers-reduced-motion. Prueba 320, 390 y 1366 px y pausa los efectos fuera de pantalla.';
}
function card31(r){
 return `<article class="case31"><header>${aTema31(r.topic,temas31[r.topic].name)}<span>${html(fuentes31[r.host])}</span></header>
 <h3>${externo31(r.url,html(r.name))}</h3><strong>${html(r.style)}</strong><p>${html(r.tip)}</p>
 <div class="caseLinks31">${externo31(r.url,'Ver original')}<button type="button" aria-expanded="false" aria-controls="recipe${r.i}" data-recipe="${r.i}">Ver prompt</button></div>
 <div hidden id="recipe${r.i}" class="recipe31"></div></article>`;
}
function panel31(spec){
 return '<aside class="guide31"><p>'+html(spec.desc)+'</p><h3>Más estilos en otras webs</h3><div class="sources31">'+spec.links.map(([label,url,host])=>externo31(url,html(label)+' <small>'+html(fuentes31[host])+'</small>')).join('')+'</div>'+
 '<details><summary>Más ejemplos con código</summary>'+spec.related.map(id=>'<a href="#metodo/'+id+'">'+html(methods[id].title)+'</a>').join('')+'</details></aside>';
}
function renderStyles31(){
 const root=$('#inspire22'),cases=$('#cases31'),key=state.source;
 const topic=owns(temas31,key)?temas31[key]:null,terms=fold(state.query).split(' ').filter(Boolean);
 const recent=key==='nuevos';
 const overview=!recent&&!topic&&key!=='todos'&&!terms.length;
 const set=recent?lista31.slice(0,atlas31.nuevos):topic?porTema31(key):lista31,host=state.host31||'';
 const hits=set.filter(c=>(!host||c.host===host)&&terms.every(t=>c.terms.includes(t)));
 const active=recent?'nuevos':topic?key:overview?'':'todos';
 const title=recent?'Recién añadidos':overview?'Estilos por sección':topic?.name||'Todos los estilos';
 document.title=title+' · Trama';$('#title').textContent=title;
 $('#count').textContent=(overview?lista31.length:hits.length)+' '+(!overview&&hits.length===1?'caso':'casos');
 $('#count').title='Referencias externas seleccionadas';
 $('#actions').hidden=$('#filterLine').hidden=filters.hidden=$('#intro').hidden=$('#goNext').hidden=$('#empty').hidden=true;
 q.placeholder=topic?'Buscar en la sección…':'Buscar estilos…';q.setAttribute('aria-label','Buscar estilos');$('#clear').hidden=!state.query;$('kbd').hidden=!!state.query;
 root.dataset.key='estilos31';root.onclick=null;
 const cats=[['','Por sección'],['todos','Todos los estilos'],['nuevos','Recién añadidos'],...Object.entries(temas31).map(([k,t])=>[k,t.name])];
 const sites=[...new Set(set.map(r=>r.host))].sort((a,b)=>fuentes31[a].localeCompare(fuentes31[b],'es'));
 const choices=selector31('topic31','Elegir sección',cats,active)+(!overview?selector31('host31','Filtrar por sitio',[['','Todos los sitios'],...sites.map(h=>[h,fuentes31[h]])],host):'');
 root.innerHTML=toggle24('estilos')+'<div class="bar31"><div class="pick31">'+choices+'</div>'+(overview?'<div class="moreStyles32"><a class="fresh32" href="#estilos/nuevos">'+atlas31.nuevos+' nuevos</a><a class="all31" href="#estilos/todos">Ver todos los casos</a></div>':'<a class="all31" href="#estilos">Ver las '+Object.keys(temas31).length+' secciones</a>')+'</div>';
 $('#topic31').onchange=e=>{
  const dest='#estilos'+(e.target.value?'/'+e.target.value:'');
  if(location.hash===dest)route();else location.hash=dest;
 };
 if(!overview)$('#host31').onchange=e=>{state.host31=e.target.value;state.limit31=12;paintCases();$('#count').textContent=cases.dataset.count+(cases.dataset.count==='1'?' caso':' casos')};
 clearGallery();resizer.disconnect();moreBtn.hidden=true;showStats=false;
 const keys=overview?Object.keys(temas31):topic&&!terms.length?[key]:[];
 showing=keys.map(k=>temas31[k].demo);drawn=showing.length;
 grid.className='catalogue grid topicGrid31'+(topic?' detailGrid31':'');
 grid.setAttribute('aria-label','Demos con código por sección');
 grid.innerHTML=showing.map(id=>galleryCard(id,false)).join('');
 if(overview)for(const [n,k] of keys.entries()){
  const el=grid.children[n],spec=temas31[k],count=porTema31(k).length;
  $('h2',el).innerHTML=aTema31(k,spec.name);
  $('.meta',el).innerHTML='<a class="browse31" href="#estilos/'+k+'">Ver '+count+' casos</a>';
  $('.meta',el).removeAttribute('title');
 }
 if(showing.length){bindGallery();updateSaves()}
 if(topic&&!terms.length)grid.insertAdjacentHTML('beforeend',panel31(topic));
 cases.onclick=null;cases.replaceChildren();
 if(overview)return;
 function paintCases(){
  const results=set.filter(r=>(!state.host31||r.host===state.host31)&&terms.every(t=>r.terms.includes(t)));
  const count=results.length;cases.dataset.count=count;
  if(!count){
   cases.innerHTML='<div class="none31"><h2>Sin coincidencias</h2><p>Prueba otra fuente o busca en todo el módulo.</p><button class="tButton" data-reset31>Limpiar filtros</button><a href="#estilos/todos">Ver todos los casos</a></div>';
   return;
  }
  cases.innerHTML='<div class="caseHeader31"><h2>Referencias seleccionadas</h2><span>Los originales se abren en otra pestaña.</span></div><div class="records31"></div><button class="tButton" data-batch31>Mostrar más</button>';
  append31(results,0,state.limit31||12);
 }
 function append31(results,start,end){
  $('.records31',cases).insertAdjacentHTML('beforeend',results.slice(start,end).map(card31).join(''));
  const more=$('[data-batch31]',cases);more.hidden=results.length<=end;
  if(start){const first=$('.records31',cases).children[start];first?.querySelector('h3 a')?.focus({preventScroll:true})}
  more.onclick=()=>{state.limit31=end+12;append31(results,end,state.limit31)};
 }
 cases.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-reset31')){state.host31='';q.value='';applyQuery();return}
  if(!b.hasAttribute('data-recipe'))return;
  const r=lista31[b.dataset.recipe],box=$('#recipe'+r.i);
  box.hidden=!box.hidden;b.setAttribute('aria-expanded',String(!box.hidden));b.textContent=box.hidden?'Ver prompt':'Ocultar prompt';
  if(!box.hidden&&!box.firstChild){
   box.innerHTML='<textarea class="editor" aria-label="Prompt de '+html(r.name)+'" readonly rows="6"></textarea><button type="button">Copiar prompt</button><a href="#metodo/'+temas31[r.topic].demo+'">Ejemplo de código</a>';
   const input=$('textarea',box);input.value=receta31(r);
   $('button',box).onclick=e=>copyText(input.value,e.currentTarget)
  }
 };
 paintCases();
}
