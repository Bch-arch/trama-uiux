'use strict';
// Esta función se comparte entre la aplicación y la exportación del catálogo.
function makeIndex24(bases,libraries,sources,awards){
 const link=(label,url)=>({label,url});
 const gallery=(id,tip,cover,entry=0)=>{
  const s=bases.find(b=>b.id===id);
  return {name:s.name,url:s.links[entry].url,tip,cover,links:s.links,local:link('Ver demos','#inspiracion/'+id)};
 };
 const site=(name,url,tip,cover,paths=[],local)=>({name,url,tip,cover,links:paths.map(([label,path])=>link(label,path.startsWith('https:')?path:url+path)),local});
 const sitios=[
  gallery('godly','Recorre páginas completas y compara sus portadas, menús y llamadas a la acción.',0),
  site('Awwwards','https://www.awwwards.com/','Estudia cómo combinan el recorrido, la tipografía y el movimiento los sitios premiados.',8,[['Animación','websites/animation/'],['3D','websites/3d/'],['Scroll','websites/scrolling/'],['Tiendas','websites/e-commerce/']],link('Ver premiados','#inspiracion/premiados')),
  site('Nibble','https://nibble.lat/websites','Compara el tamaño de las imágenes y la distancia entre secciones antes de elegir una retícula.',3,[['Ficha del estudio','https://galavic.world/projects/nibble']]),
  gallery('spells','Busca el instante en que un gesto cambia la interfaz. Fíjate en qué ocurre al soltar el dedo.',2),
  gallery('refero','Sigue un mismo flujo en la web y en el teléfono. Compara qué controles siguen visibles.',5,1),
  gallery('ripplix','Aísla una interacción y examina su entrada, la pausa y la salida antes de reproducirla.',4,1),
  gallery('prompt','Relaciona cada ejemplo con las palabras que describen su cámara, ritmo y profundidad.',6),
  gallery('recent','Explora sitios y publicaciones. Mira cómo cambia la composición al pasar a una pantalla estrecha.',1,2),
  gallery('shadcn','Prueba bloques de producto y compara cómo mantienen la información al cambiar de estado.',7),
  gallery('codrops','Pasa del efecto al tutorial para entender el orden de las capas y las máscaras.',14),
  gallery('motion','Experimenta con gestos y transiciones en los ejemplos de React y JavaScript.',17),
  site('CSS Design Awards','https://www.cssdesignawards.com/','Compara la navegación y la respuesta al desplazamiento entre proyectos premiados.',11,[],link('Ver premiados','#inspiracion/premiados')),
  site('Siteinspire','https://www.siteinspire.com/','Compara dos portafolios y observa cómo las columnas marcan el orden de lectura.',12,[['Tipografía','websites/category/typographic'],['Portafolios','websites/category/portfolio'],['Composición','websites/category/unusual-layout'],['Tiendas','websites/category/e-commerce']]),
  site('Lapa Ninja','https://www.lapa.ninja/','Sigue una página de venta desde la primera promesa hasta el botón de compra.',13,[['Estudios','category/agency/'],['Tiendas','category/ecommerce/'],['Portafolios','category/portfolio/']]),
  site('Minimal Gallery','https://minimal.gallery/','Observa cómo el espacio en blanco y el contraste separan grupos sin añadir bordes.',15,[['Plantillas','templates/'],['Herramientas','tools/']]),
  site('One Page Love','https://onepagelove.com/','Estudia cómo contar una historia en una sola página y dónde colocar los enlaces internos.',9,[['Plantillas','templates']]),
  site('Hoverstat.es','https://www.hoverstat.es/','Explora navegaciones experimentales y piensa qué gesto sustituiría al cursor en móvil.',10),
  site('Curated Design','https://curated.design/','Compara cómo texto, fotografía y color presentan la personalidad de cada marca.',16)
 ];
 const proyectos=[
  ['LocalCan','www.localcan.com','Fíjate en el cambio de escala entre una ventana de producto y su contexto.','escala22'],
  ['Gumloop','www.gumloop.com','Sigue las conexiones de un flujo y observa cuándo se abre cada rama.','ramas22'],
  ['CodeRabbit','www.coderabbit.ai','Compara el espacio de cada función con el que ocupa el testimonio que la acompaña.'],
  ['AgentWork','agentwork.com','Observa cómo una anotación desvía la atención hacia un detalle de la interfaz.','agentworkNotas22'],
  ['Griffin','www.griffin.com','Mira cómo se ordenan las cifras y los movimientos de una cuenta.','griffinCuenta22'],
  ['Serro','serro.ai','Sigue la alineación de títulos y paneles en una retícula oscura.'],
  ['Auxia','www.auxia.io','Compara la primera llamada a la acción con la que cierra la página en móvil.'],
  ['Vessa','vessa.design','Revisa cómo se conserva la identidad visual entre precios y preguntas frecuentes.'],
  ['Lightspark','www.lightspark.com','Observa dónde una cita interrumpe el ritmo de los módulos oscuros.'],
  ['Pryzm','pryzm.design','Compara la jerarquía de los planes y las respuestas que resuelven dudas antes de contratar.'],
  ['Spade','spade.com','Fíjate en las diferencias de tamaño y peso que guían la lectura en una portada mínima.'],
  ['Deck','deck.co','Compara el contraste de los textos y el de las capturas sobre una superficie oscura.']
 ].map(([name,host,tip,demo])=>({name,url:'https://'+host+'/',tip,tag:'Godly',links:[link('Ver en Godly','https://godly.design/website/'+name.toLowerCase()+'/')],local:demo?link('Ver demo','#metodo/'+demo):undefined}));
 proyectos.splice(2,0,{name:'Samana Studio',url:'https://samanastudio.es/',tip:'Sigue la transición entre la lista de trabajos y una pieza visual a gran escala.',tag:'Estudio',links:[link('Proyectos','https://samanastudio.es/work/')],local:link('Ver colección','#coleccion/samana')});
 const premiados=Object.entries(awards).map(([id,a])=>({name:a.name,url:a.url,tip:a.note,tag:(a.type==='WOTD'?'CSS Design Awards':'Awwwards')+' · '+a.year+' · '+a.style,local:link('Ver técnica','#metodo/'+id)}));
 const herramientas=libraries.map(([id,tag,tip])=>({name:sources[id][0],url:sources[id][1],tip,tag,local:link('Ver colección','#coleccion/'+id)}));
 return {sitios,proyectos,premiados,herramientas};
}
