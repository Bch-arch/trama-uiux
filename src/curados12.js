
'use strict';
{
 const A='autor12.webp',B='materia12.webp',C='coleccion12.webp';
 webFx.espejoAutor.asset=webFx.espejoAutor.draw.artURL=A;
 webFx.liquida.asset=webFx.liquida.draw.artURL=A;
 methods.espejoAutor.goal='Refleja la arquitectura de una sala sobre un eje que se desplaza con el dedo o el puntero.';
 methods.espejoAutor.example='Un portafolio de arquitectura crea una sala simétrica a partir de una sola fotografía.';

 function edit(id,asset,title,goal,steps,example,draw,terms=''){
  const f=webFx[id],m=methods[id];f.asset=asset;f.draw=draw;f.draw.artURL=asset;
  Object.assign(m,{title,goal,steps:steps.split('~'),example,terms:m.terms.split(' web efecto')[0]+' '+terms});
 }
 edit('horizonZoom',A,'Ventana al paisaje','Lleva la mirada desde un detalle de la cima hasta el ancho completo de una crónica.',
 'Crea un marco centrado y limita el dibujo a su interior.~Aplica un zoom inverso a la foto mientras crece la abertura.~Vincula el título y los márgenes al mismo progreso para evitar saltos.',
 'Una expedición presenta el amanecer en la cumbre.',
 ({c,t,u,v,smooth,cos,rect,note,print,photo,grad})=>{
  const p=smooth(.5-.62*cos(t*.96)),w=208+392*p,h=258+102*p;
  rect(0,0,600,360,'#e9e8df');note('CUADERNO  /  ALPINISMO',22,25,'#24241f');note('6.088 M',573,25,'#24241f','right');
  c.save();c.beginPath();c.roundRect(300-w/2,180-h/2,w,h,(1-p)*106);c.clip();
  photo(6,0,0,600,360,1.64-.62*p,u,v*.3);rect(0,0,600,360,grad(0,50,0,360,'#0000','#06151b65'));c.restore();
  c.save();c.globalCompositeOperation='difference';print('Cumbre',300,192+74*p,113-29*p,'#fff','Georgia',400,'center',-.085);c.restore();
  note('ANDES    /    PRIMERA LUZ',300,331,p>.6?'#fff':'#24241f','center')
 },'scroll horizontal mask zoom');
 edit('mapTrail',B,'Perfil y posición de ruta','Desplaza un cursor sobre el perfil de una ruta urbana y lee la altitud del tramo.',
 'Representa el desnivel con una serie de alturas normalizadas.~Interpola la posición según el gesto horizontal y recorta el tramo ya recorrido.~Ancla la lectura a la parte superior para no tapar las pendientes.',
 'Un mapa de carrera permite anticipar las subidas en una vista del circuito.',
 ({c,t,x,clamp,sin,cos,photo,rect,grad,curve,print,note,dot,ring,line,round,ink})=>{
  photo(4);rect(0,0,600,360,grad(0,0,0,360,'#06131c6e','#06162840','#06121bfa','#06121b'));
  const p=clamp((x-35)/530),y=k=>255-26*sin(4*k)-15*cos(15*k)+7*sin(k*51)+5*cos(k*29);
  note('MANHATTAN     /     RUN 10K',28,30);print('East Side',26,81,54,'#fff','Georgia',400);print((10*p).toFixed(1).replace('.',',')+' km',571,80,40,'#fff','Arial',600,'right');
  for(let i=0;i<3;i++)line(35,217+i*39,565,217+i*39,'#fff3');
  curve(165,k=>[35+k*530,y(k)],'#a5b8bf',2);curve(140,k=>[35+k*p*530,y(k*p)],'#e1ff79',3);
  const a=35+530*p,b=y(p);line(a,b-33,a,302,'#fffe',1);ring(a,b,9+2*sin(t*3),'#e1ff7999',2);dot(a,b,5,'#e1ff79');note(round((315-b)*.94)+' m',a,b-45,'#e1ff79','center');note('SALIDA',34,327);note('META',566,327,'white','right')
 },'carrera mapa perfil deportivo running');
 edit('lensTrail',C,'Lupa de producto','Amplía la trama de una prenda sin perder la posición del detalle bajo el puntero.',
 'Calcula el centro de la lente con las coordenadas locales del puntero.~Recorta un círculo y aumenta la escala alrededor de ese mismo centro.~Marca la magnificación y permite mover la lupa con el dedo.',
 'Una ficha de indumentaria permite examinar una costura en la tela.',
 ({c,t,x,y,clamp,photo,rect,print,ring,note,grad,hit})=>{
  const a=clamp(x,86,514),b=clamp(y,88,270),s=hit%2?2.5:1.8;
  photo(2);rect(0,0,600,360,grad(0,180,0,360,'#00113b00','#021734a8'));note('ATELIER   /   NYLON RIPSTOP',25,28);print('Textura',24,301,79,'#fff','Georgia',400);
  c.save();c.beginPath();c.arc(a,b,81,0,Math.PI*2);c.clip();c.translate(a,b);c.scale(s,s);c.translate(-a,-b);photo(2);c.restore();ring(a,b,81,'#fff',1.8);ring(a,b,86,'#fff7',.9);rect(a-28,b+54,56,24,'#eaf1fd',12);print('× '+s.toFixed(1),a,b+66,15,'#102356','Arial',600,'center')
 },'magnifier imagen macro zoom puntero');
 edit('pinArticle',A,'Capítulos anclados','Mantén visible el índice y revela una imagen por capítulo sin que cambie la columna de lectura.',
 'Reserva una columna permanente para el texto.~Recorta la fotografía entrante desde el borde inferior.~Indica el capítulo activo con un número, una barra de avance y texto de mayor contraste.',
 'Reportaje de arquitectura sobre tres maneras de iluminar un espacio.',
 ({c,t,photo,rect,note,print,floor,smooth,fract})=>{
  const z=t*.4,j=floor(z)%3,p=smooth((fract(z)-.53)*2.3);
  rect(0,0,600,360,'#ebe8dd');photo(j,269,0,331,360,1+.08*fract(z));c.save();c.beginPath();c.rect(269,360-360*p,331,360*p);c.clip();photo((j+1)%3,269,0,331,360);c.restore();
  note('ARCHIVO / LUZ',22,26,'#26271c');print('Espacios',20,77,46,'#151714','Georgia',400);
  ['El salón','El patio','El teatro'].forEach((label,k)=>{let a=158+k*45,col=k===j?'#171810':'#77786b';note('0'+(k+1),24,a,col);print(label,68,a,26,col,'Arial',k===j?600:400)});
  rect(24,310,216,2,'#bbb9ad');rect(24,310,216*fract(z),2,'#282821');note('ESTUDIO NORTE',24,332,'#242320')
 },'sticky capítulos fijar lectura');
 edit('train',C,'Tira de contacto continua','Avanza por un reportaje sin cortar el fotograma que llega al centro.',
 'Prepara tres negativos con distinta proporción de encuadre.~Desplaza cada uno por el mismo recorrido envolvente.~Aumenta el tamaño del negativo central y conserva su pie de foto.',
 'Una publicación de fotografía deportiva cambia de disciplina al deslizar.',
 ({c,t,photo,note,rect,print,fract,abs,clamp})=>{
  rect(0,0,600,360,'#131414');print('ISO / 400',20,31,25,'white','Arial',600);note('ENSAYOS DE MOVIMIENTO',580,30,'white','right');
  for(let i=0;i<3;i++){const p=fract((i+1.5-t*.32)/3)-.5,x=300+p*1040,k=clamp(1-abs(p)*4),h=145+83*k,w=301+21*k;
    photo([3,4,0][i],x-w/2,182-h/2,w,h,1.12-.1*k,p,0);note(['MAR ABIERTO','PELOTÓN','ANTES DE SALIR'][i],x,204+h/2,'#f9f6ef','center')}
  rect(287,344,26,2,'#eaff9b')
 },'horizontal infinito carrete deslizamiento');
 edit('luzVentana',B,'Sombras de la tarde','Simula el cambio de luz de una ventana sobre una portada de interiores.',
 'Usa una foto de pared con sombras suaves como base.~Proyecta una franja de luz con un degradado oblicuo y desplázala según el puntero.~Deja quieta la tipografía para que el titular siga legible.',
 'Dirección de arte para un estudio de materiales naturales.',
 ({c,photo,rect,grad,u,v,print,note,sin,t})=>{
  photo(1,0,0,600,360,1.09,.52*u,.44*v);const a=122*u+sin(t)*32;
  c.save();c.globalCompositeOperation='soft-light';rect(0,0,600,360,grad(a,0,420+a,145,'#291304','#fff6df','#fffdf0','#201702','#fff9e3'));c.restore();
  const k='#1d2218';note('COLECCIÓN  /  ACEITE DE OLIVA',28,28,k);print('Olea',29,204,118,k,'Georgia',400,'left',-.09);print('Cosecha de otoño',36,280,21,k,'Arial',500)
 },'iluminación sombra fotografía solar');
 edit('corteEolico',B,'Turbina en detalle','Relaciona los datos de un aerogenerador con puntos situados sobre la fotografía.',
 'Sitúa anclas en el eje, la pala y la torre.~Traza una línea desde cada punto hasta el margen de lectura.~Mueve la señal al pasar por cada componente y actualiza el rótulo en el mismo fotograma.',
 'Guía visual del rotor en un parque eólico marino.',
 ({t,photo,print,note,rect,line,ring,dot,floor,sin,grad,x,clamp})=>{
  photo(2);rect(0,0,600,360,grad(0,0,600,0,'#06121cce','#06121c33','#0000'));
  const pts=[[346,130,'Eje del rotor','Transmite el giro'],[431,241,'Pala','Captura el viento'],[366,308,'Torre','Sostiene la góndola']],i=clamp(floor(x/200),0,2);
  const [a,b,h,j]=pts[i];note('MAR ABIERTO   /   0'+(i+1),28,31);print('Eólica',25,99,66,'white','Georgia',400);
  print(h,27,238,28,'white','Arial',600);print(j,27,272,17,'#d3e7ea');line(28,208,200,208,'#a9e4fc',1);line(200,208,a,b,'#a9e4fc',1);
  pts.forEach(([px,py],k)=>{dot(px,py,k===i?5:3,'white');ring(px,py,k===i?13+sin(t*4)*3:7,'#fff9',1.6)})
 },'hotspots aerogenerador detalles');
 edit('relojMecanico9',B,'Calibre bajo la lupa','Señala las oscilaciones de un mecanismo mediante una escala radial sobre una fotografía macro.',
 'Ancla el centro al volante visible en la fotografía.~Proyecta las marcas en una circunferencia y diferencia las principales.~Sincroniza la aguja y la lectura con el mismo ángulo.',
 'Explicación de un calibre de cuerda manual.',
 ({c,t,u,photo,grad,rect,print,note,ring,sin,cos,line,T,round})=>{
  photo(5);rect(0,0,600,360,grad(0,0,425,0,'#100d0afa','#130c07a8','#0000'));note('Nº 08    /    CALIBRE',25,27,'#efe3c8');print('Reserva',23,102,55,'#fff','Georgia',400);const a=406,b=236,progress=.58+.28*u;
  for(let j=0;j<=50;j++){const angle=2.4+j*.092,x=cos(angle),y=sin(angle);line(a+92*x,b+92*y,a+(j%5?97:105)*x,b+(j%5?97:105)*y,j<progress*50?'#fff0ab':'#fff9',j%5?1:2)}
  ring(a,b,85,'#fff9',1,2.4,7);ring(a,b,85,'#ffdb97',5,2.4,2.4+progress*4.6);
  print(round(progress*72)+' h',24,272,64,'#ffebc4','Arial',500);note('DE MARCHA',26,324)
 },'relojería escala radial cronómetro');
 edit('dadosTres',B,'Muestrario de materiales','Separa las tres superficies de un muestrario con una franja de luz que recorre cada acabado.',
 'Toma una sola fotografía de las piezas superpuestas.~Delimita tres zonas de interés sobre la piedra y el metal.~Relaciona la luz y los rótulos con la posición vertical del gesto.',
 'Selector de piedra y metal para un estudio de arquitectura.',
 ({c,photo,rect,note,print,line,dot,grad,y,clamp,floor,cos,t})=>{
  rect(0,0,600,360,'#eee9df');photo(3,0,0,358,360,1.04,.65,0);const k=clamp(floor(y/120),0,2),z=100+k*92;
  c.save();c.beginPath();c.rect(0,0,358,360);c.clip();c.globalCompositeOperation='screen';const a=175+cos(t*1.55)*190;rect(0,z-66,358,112,grad(a-64,z,a+70,z+64,'#fff0','#fff3','#fff0'));c.restore();
  const ink='#27251e';note('MATERIA  /  03',386,31,ink);print('Acabados',383,87,42,ink,'Georgia',400);
  ['Granito','Cobre','Caliza'].forEach((v,i)=>{const b=159+46*i;line(386,b-21,579,b-21,'#29221940');print(v,389,b,24,i===k?ink:'#796f63','Arial',i===k?600:400);if(i===k){dot(565,b,5,ink);line(251,z,357,b,'#fff',1.4);dot(251,z,4,'white')}})
 },'mármol cobre diseño de producto selector');
 edit('zorroGuia',C,'Firma sensible al movimiento','Adapta la apertura del monograma al movimiento del puntero y fija su posición al pulsar.',
 'Define una retícula de trazos curvos y un origen fijo.~Aplica un desfase a cada trazo para abrir la firma por capas.~Ajusta la separación al gesto y permite alternar el modo compacto.',
 'Identidad de un estudio de ciclismo con un emblema inspirado en una rueda.',
 ({c,t,x,u,v,hit,photo,note,print,rect,T,cos,sin,ring})=>{
  photo(4);rect(0,0,600,360,'#060b11a3');note('FORM / MOTION',24,27);note('CYCLING CLUB',575,27,'#fff','right');
  const a=.98+(hit%2?-.3:u*.46);c.save();c.translate(300,167);c.rotate(.44*t+v*.28);
  for(let i=0;i<15;i++){c.rotate(T/15);c.beginPath();c.moveTo(24,5);c.bezierCurveTo(30,-12,60,-54*a,93,-41*a);c.bezierCurveTo(65,-43*a,47,1,26,10);c.closePath();c.fillStyle='#e4ff74';c.fill()}c.restore();
  print('VÉLO',300,302,43,'#fff','Arial',700,'center',-.08)
 },'identidad generativa rive interactivo');
 edit('voronoiVivo',C,'Vidrio celular','Refracta una fotografía dentro de celdas que cambian de tamaño cerca del cursor.',
 'Distribuye semillas sobre siete columnas con un pequeño desfase.~Recorta cada polígono por las mediatrices de las semillas vecinas.~Vuelve a dibujar la foto por celda con una traslación proporcional a la proximidad del gesto.',
 'Transición de mosaico para un archivo de historia natural.',
 ({c,t,x,y,photo,rnd,sin,cos,rect,note,print,exp,hypot,grad,cache})=>{
  photo(7);const cols=7,rows=4,points=Array.from({length:cols*rows},(_,i)=>[(i%cols+.5)*600/cols+31*sin(t*.55+i*23),(Math.floor(i/cols)+.5)*90+27*cos(t*.64+i*34)]);
  for(const [a,b] of points){
   let path=[[0,0],[600,0],[600,360],[0,360]];
   for(const [h,j] of points){if(a===h&&b===j||hypot(h-a,j-b)>310)continue;
    const f=([m,n])=>(m-(a+h)/2)*(h-a)+(n-(b+j)/2)*(j-b);
    let poly=[];for(let k=0;k<path.length;k++){const start=path[k],end=path[(k+1)%path.length],d=f(start),e=f(end);if(d<=0)poly.push(start);if((d<=0)!==(e<=0)){const r=d/(d-e);poly.push([start[0]+r*(end[0]-start[0]),start[1]+r*(end[1]-start[1])])}}path=poly
   }
   const strength=exp(-hypot(x-a,y-b)/120);c.save();c.beginPath();path.forEach(([m,n],i)=>i?c.lineTo(m,n):c.moveTo(m,n));c.closePath();c.clip();c.translate(a,b);c.scale(1.03+.61*strength,1.03+.61*strength);c.translate(-a,-b);photo(7);c.restore();c.strokeStyle='#fef7ea4f';c.lineWidth=1;c.stroke()
  }
  rect(0,176,600,184,grad(0,176,0,360,'#00100000','#081200cd'));print('Monarca',23,284,66,'#fff','Georgia',400);note('ARCHIVO NATURAL     /     LEPIDOPTERA',26,333)
 },'shaders voronoi refracción');
}


// Las cifras son ilustrativas. Cada ejemplo describe la tarea de su propia escena.
{
 const cases12={
 filterChip:'En el archivo del estudio, elige «Web» e «Identidad» para encontrar el único proyecto que combina las dos disciplinas.',
 ascii:'Un observatorio usa caracteres para sugerir la dirección de las ráfagas. Desliza el dedo o usa las flechas para girar la esfera.',
 taskScore:'Siete de diez participantes guardan una dirección sin ayuda. Dos necesitan una pista y uno abandona. El éxito autónomo observado es del 70 %.',
 ab:'Con mil visitas por variante, 65 personas inician el pago desde «Comprar» y 88 desde «Continuar al pago». Revisa también las compras completadas antes de cambiar el botón.',
 bulkPick:'Una editora prepara una selección con el inventario y el mapa del sitio. La casilla de cabecera muestra que falta un documento por seleccionar.',
 journey:'Al calcular el envío, el comprador descubre un costo que no esperaba. El equipo prueba mostrar una estimación junto al precio del producto.',
 inlineName:'Una diseñadora corrige el título de la portada de primavera sin salir del archivo de campaña.',
 interview:'Una compradora cuenta que solo vio el costo del envío al pagar. Pregunta dónde lo buscó antes para averiguar qué información le faltó.',
 heat:'En el buscador de alojamientos, muchos clics se concentran en la fecha de salida. Observa una sesión para saber qué esperan cambiar los huéspedes.',
 noResults:'«Polera oversize» no devuelve prendas porque el catálogo usa «camiseta holgada». Se ofrece la segunda búsqueda y se comprueba si ayuda.',
 assistTest:'El lector de pantalla anuncia un botón sin nombre. Tras añadir la etiqueta «Ver carrito», se repite la misma compra con la persona participante.',
 exitPoll:'Quienes abandonan una compra pueden señalar qué dato les faltó sobre el envío, la forma de pago o la fecha de entrega.',
 prototype:'Una reserva de visita permite elegir la hora y verla en el resumen. La prueba consiste en cambiar la hora antes de confirmar.',
 flow:'Una solicitud para recuperar el acceso sigue dos rutas internas. La respuesta pública es la misma, exista o no la cuenta.',
 sorting:'Ocho de doce participantes colocan «Devoluciones» en «Pedidos». Antes de cambiar el menú, comprueba si un segundo grupo lo encuentra ahí.',
 jobs:'Al cambiar de teléfono, una persona quiere recuperar sus notas para seguir trabajando. El primer documento recuperado sirve para observar si lo consigue.',
 usability:'Una participante busca su última factura dos veces en Pedidos. Solo la encuentra cuando le dan una pista sobre el menú Cuenta.',
 system:'El botón Guardar ocupa el mismo espacio en reposo, con foco y cuando está inactivo. El contorno de foco se dibuja sin mover el texto.',
 reduced:'Al ir de Resumen a Detalle, activar el movimiento reducido suprime el desplazamiento y mantiene la información de destino.',
 affinity:'Tres notas sobre la búsqueda del precio y el último paso de compra apuntan a una dificultad común para conocer el costo del envío.',
 benchmark:'Tres estudios requieren cuatro, seis y tres pasos para reservar. Compara qué datos pide cada uno y dónde surgen dudas.',
 sitemap:'El menú de un hotel agrupa habitaciones y tarifas en «Estancias». La reserva conserva su propio acceso desde la portada.',
 heuristic:'Al salir de un formulario se pierden cambios sin aviso. El equipo prioriza evitar la pérdida del borrador antes de corregir un aviso duplicado.',
 tree:'Ocho de diez personas encuentran una factura pasando por Mi cuenta y Compras sin retroceder. Revisa también los dos recorridos fallidos.',
 click:'Seis de ocho participantes pulsan primero en «Asiento» para cambiar su plaza. Los otros dos eligen «Trayecto» y «Pasajero».',
 funnel:'De 713 carritos, 350 llegan al pago. Se pierde aproximadamente el 51 % en ese paso. Revisa ese tramo antes de cambiar la ficha del producto.',
 audit:'En el pago móvil, el total se lee bien, pero el cupón pierde el indicador de foco. Se corrige el foco y se comprueba si el lector anuncia los errores.',
 sus:'Después de reservar una visita, diez participantes dan una media de 76,5 puntos sobre 100. Contrasta la puntuación con los problemas observados.'
 };
 for(const [k,ex] of Object.entries(cases12))methods[k].example=ex;
 methods.ascii.terms+=' viento costero movimiento tipográfico';
 methods.validation.steps[1]='Actualiza la pista al escribir y comprueba el formato al enviar. Evita anunciar un error por cada letra.';
 methods.burbujas.terms='máscara de gotas sabores refresco lima naranja foto de producto mask-image css transición';
 methods.zorroGuia.terms='identidad marca emblema cursor bicicleta logo rotación movimiento deportivo';
 methods.dadosTres.terms='materiales piedra acabados cobre granito caliza selección interactiva producto arquitectura';
 methods.mapTrail.terms='perfil deportivo desnivel running carrera ubicación gráfica distancia';
 methods.mapaPixel.terms+=' foto nocturna ciudad ruta mirador paseo';
}
