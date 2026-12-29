'use strict';
const premios=[["tableroAutor","Lando Norris",2025,"Deporte","Telemetría editorial","Combina un dorsal de escala exagerada con una franja de resultados. Mueve las cifras en dirección contraria a la imagen para transmitir velocidad.","lando-norris"],
["altitudAutor","Mammut Expedition Baikal",2020,"Narrativa","Crónica de expedición","Ancla la foto de fondo y dibuja la ruta conforme avanza el relato. Sitúa la cota al lado de la línea y adelanta el siguiente capítulo antes de salir.","mammut-expedition-baikal"],
["especimenAutor","Pangram Pangram Foundry",2021,"Tipografía","Espécimen variable","Empieza con una palabra que llene todo el ancho. La misma letra sirve de ancla al cambiar hacia la tabla de glifos y la muestra de pesos.","pangram-pangram-foundry"],
["orbitaAutor","Opal Tadpole",2024,"Producto","Presentación de producto","Acerca el producto desde su punto de giro y congela el movimiento al mostrar las cotas. La etiqueta debe aparecer después de que se asiente la pieza.","opal-tadpole"],
["umbralAutor","KPR",2022,"Interacción","Pulsación prolongada","Usa el mismo valor de progreso para el indicador y el radio del portal. Permite invertirlo en cualquier punto y deja un enlace para saltar la animación.","kpr"],
["espejoAutor","Dark: Official Netflix Guide",2020,"Narrativa","Eje de simetría","Duplica una sola imagen y refleja una mitad en el eje que sigue al cursor. La tipografía permanece fija mientras cambian las dos caras del encuadre.","dark-official-netflix-guide"],
["burbujas","Mana Yerba Mate",2023,"Producto","Transición por fusión","Expande varias formas hasta cubrir el corte entre dos sabores. Conserva un color común antes de separar las formas y descubrir la segunda ficha.","mana-yerba-mate"],
["ingredientes","Umami Land",2021,"Producto","Recorrido gastronómico","Convierte cada ingrediente en una etapa. Respeta el orden de montaje y alinea los centros para que se entienda el plato al recomponerlo.","umami-land"],
["pieMenu","Chungi Folio",2021,"Interacción","Índice con vista previa","Vincula cada enlace con una miniatura en un espacio reservado. Usa el foco y el toque además del gesto de pasar el puntero.","chungi-folio"],
["pieSello","Synchronized studio",2020,"Tipografía","Firma de estudio","Haz que el cierre de la página funcione como pieza de identidad. Gira el texto circular alrededor de un enlace de contacto bien separado.","synchronized-studio"],
["wipeFan","MA",2019,"Interacción","Cambio de color por capas","Cubre la escena con láminas de la misma familia cromática. Sustituye el contenido solo cuando la última lámina tape la imagen anterior.","ma"],
["folioLab","The Cool Club x FWA",2019,"Producto","Colección de cartas","Orienta la baraja en perspectiva y aumenta el espacio alrededor de la carta elegida. Haz que la vista de detalle nazca de su propio rectángulo.","the-cool-club-x-fwa"],
["historiaWeb","Immersive Garden",2025,"Narrativa","Índice cronológico","Conecta la fecha activa con la imagen y la posición del lector. Al saltar varios años, actualiza el destino sin reproducir las escalas intermedias.","immersive-garden-website","SOTD"],
["vuelo","The Power of Storytelling",2026,"3D","Viaje por planos","Distribuye los contenidos en planos cercanos y lejanos. Desplaza la cámara hacia el centro y conserva una salida visible.","the-power-of-storytelling/49404","WOTD"],
["corteLab","The Spark",2025,"Narrativa","Montaje cinematográfico","Relaciona el recorrido con una línea de tiempo. Alterna un plano general con un detalle y usa el mismo acento para señalar dónde está el lector.","the-spark/48435","WOTD"],
["pinArticle","Inkwell",2025,"Narrativa","Lectura por capítulos","Fija la imagen dentro de su sección y cambia la explicación al cruzar cada capítulo. Libera el bloque al terminar el último.","inkwell/47447","WOTD"],
["vivo","emblematica agency",2026,"Tipografía","Manifiesto cinético","Intercala imágenes dentro del titular. Fija la altura de las líneas para que las entradas y salidas no desplacen el texto siguiente.","emblematica-agency/50704","WOTD"],
["maquina","Looking for D. V.",2026,"Interacción","Selección de proyectos","Sincroniza el índice de proyectos y la vista previa. La pieza activa debe destacarse con una señal de posición además del color.","looking-for-d-v/50883","WOTD"],
["typeFold","The Fold",2026,"Tipografía","Papel y pliegues","Corta la palabra por la línea base y enfrenta dos planos con un eje compartido. Cierra las caras al mismo tiempo para evitar huecos.","the-fold/50839","WOTD"],
["typeBeat","1367 Studio",2026,"Tipografía","Ritmo tipográfico","Cambia el ancho o el peso por grupos y conserva un borde alineado. Usa el desplazamiento para marcar el ritmo entre frases.","1367-studio/50191","WOTD"],
["cromoPortada","LITESHOP2",2026,"Producto","Dirección de arte","Alterna fotografías con cambios tipográficos. Conserva una zona de lectura tranquila y un único movimiento dominante en cada etapa.","liteshop2/48831","WOTD"]];

const yearRoll='https://www.awwwards.com/websites/sites_of_the_year/';
const awardList=Object.fromEntries(premios.map(([id,name,year,kind,style,note,slug,type='SOTY'])=>[id,{name,year,kind,style,note,type,url:!slug?yearRoll:type==='WOTD'?'https://www.cssdesignawards.com/sites/'+slug+'/':'https://www.awwwards.com/sites/'+slug}]));
let awardMode='';
const awardCaption=e=>(e.type==='WOTD'?'CSS Design Awards':'Awwwards')+' · '+({WOTD:'Website of the Day',SOTY:'Site of the Year',SOTD:'Site of the Day'})[e.type]+' '+e.year;
function extraCollections(){
 const ids=Object.keys(awardList);
 collections.premios=['Técnicas de sitios premiados','Ejemplos originales de Trama. En «Inspeccionar» puedes comparar la técnica con el sitio premiado y copiar el código.',ids];
 collections.scout=['Tool Scout','Dos demostraciones de Trama por cada herramienta de la lista de @toolfinds_daily. Puedes copiar el código sin instalar esas aplicaciones.',scoutOrder,'postTF'];
 for(const [id,e] of Object.entries(awardList))methods[id].terms+=' premios premiados awards awwwards '+e.style+' '+e.name+' '+e.kind+' '+e.year+' '+e.type;
 for(const id of scoutOrder){
   methods[id].terms+=' tool scout toolfinds daily efectos';
   reelCredits[id]=sources[scoutLinks[id]][0];
 }
}
function awardStrip(){
 return '<div class="awardBar" aria-label="Estilo de la referencia">'+['',...new Set(premios.map(e=>e[3]))].map(k=>'<button data-estilo="'+k+'" aria-pressed="'+(awardMode===k)+'">'+(k||'Todos')+'</button>').join('')+'</div>'
}
function awardInfo(id){
 const p=awardList[id];
 if(!p)return '';
 return '<aside class="awardNote"><span>Referencia · '+awardCaption(p)+'</span><h3>'+p.name+'</h3><p>'+p.note+'</p>'+openRepo(p.url,'Ver premio '+icon('link',14))+'</aside>'
}
function showTen(){
 return '<details class="directorio"><summary>Ver las 10 herramientas</summary><div class="reelLinks">'+scouts.map(([key,name])=>'<a href="#coleccion/'+key+'">'+name+'</a>').join('')+'</div></details>';
}

