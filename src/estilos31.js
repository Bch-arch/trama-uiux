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
function panel31(spec){
 return '<aside class="guide31"><p>'+html(spec.desc)+'</p><h3>Más estilos en otras webs</h3><div class="sources31">'+spec.links.map(([label,url,host])=>externo31(url,html(label)+' <small>'+html(fuentes31[host])+'</small>')).join('')+'</div>'+
 '<details><summary>Más ejemplos con código</summary>'+spec.related.map(id=>'<a href="#metodo/'+id+'">'+html(methods[id].title)+'</a>').join('')+'</details></aside>';
}
function renderStyles31(){
 const cases=$('#cases31'),key=state.source,topic=owns(temas31,key)?temas31[key]:null;
 const terms=fold(state.query).split(' ').filter(Boolean),recent=key==='nuevos';
 const overview=!recent&&!topic&&key!=='todos'&&!terms.length;
 const set=recent?lista31.slice(0,atlas31.nuevos):topic?porTema31(key):lista31,host=state.host31||'';
 const hits=set.filter(c=>(!host||c.host===host)&&terms.every(t=>c.terms.includes(t)));
 const title=recent?'Nuevos estilos':overview?'Estilos':topic?.name||'Todos los estilos';
 const sites=[...new Set(set.map(r=>r.host))].sort((a,b)=>fuentes31[a].localeCompare(fuentes31[b],'es'));
 const choices=!overview?selector31('host31','Filtrar por sitio',[['','Todas las fuentes'],...sites.map(h=>[h,fuentes31[h]])],host):'';
 const iconFor={espacio:'3d',entrada:'entrada',cursor:'cta',cambio:'cambio',hero:'hero',nav:'menu',galeria:'og',producto:'ofertas',scroll:'scroll',tipografia:'texto',datos:'datos',precios:'paper',prueba:'check',faq:'info',contacto:'pen',footer:'footer'};
 const nav=Object.entries(temas31).map(([k,t])=>['#estilos/'+k,t.name,iconFor[k]]);
 const jump=[['#estilos','Por sección','grid'],['#estilos/todos','Todos los estilos','layers'],['#estilos/nuevos','Nuevos','star']];
 intro34(title,overview?lista31.length:hits.length,topic?'Buscar en la sección…':'Buscar estilos…');
 menu34([['',jump],['',nav.slice(0,4)],['',nav.slice(4)]],overview?'#estilos':topic?'#estilos/'+key:recent?'#estilos/nuevos':'#estilos/todos',choices);
 if(!overview)$('#host31').onchange=e=>{state.host31=e.target.value;state.limit31=12;render();$('#host31').focus({preventScroll:true})};
 cases.replaceChildren();
 if(overview){
  const keys=Object.keys(temas31);
  samples34(keys.map(k=>temas31[k].demo));grid.classList.add('topicGrid31');
  for(const [n,k] of keys.entries()){
   const el=grid.children[n],spec=temas31[k],count=porTema31(k).length;
   $('h2',el).innerHTML=aTema31(k,spec.name);
   $('.meta',el).innerHTML='<a class="browse31" href="#estilos/'+k+'">Ver '+count+' casos</a>';
   $('.meta',el).removeAttribute('title')
  }
  return
 }
 if(topic&&!terms.length){
  const row=document.createElement('div');row.className='shortcuts34';
  row.innerHTML=link34('#metodo/'+topic.demo,'Ver demo y código','switch34')+'<details><summary>Más recursos '+icon('down',15)+'</summary>'+panel31(topic)+'</details>';
  cases.append(row)
 }
 const mount=document.createElement('div');cases.append(mount);
 print34(mount,hits.map(r=>({...r,sub:r.style,practice:temas31[r.topic].demo,prompt:()=>receta31(r)})),'case31','Elige otra fuente o busca en todo el catálogo de estilos.')
}
