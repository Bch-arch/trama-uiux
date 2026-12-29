FX("horizonZoom","scrolly","Ventana al paisaje","#a2c8e7","zoom inmersivo clip mask mountains expansion scroll horizontal mask zoom","Lleva la mirada desde un detalle de la cima hasta el ancho completo de una crónica.","Crea un marco centrado y limita el dibujo a su interior.~Aplica un zoom inverso a la foto mientras crece la abertura.~Vincula el título y los márgenes al mismo progreso para evitar saltos.","Una expedición presenta el amanecer en la cumbre.",({c,t,u,v,smooth,cos,rect,note,print,photo,grad})=>{
  const p=smooth(.5-.62*cos(t*.96)),w=208+392*p,h=258+102*p;
  rect(0,0,600,360,'#e9e8df');note('CUADERNO  /  ALPINISMO',22,25,'#24241f');note('6.088 M',573,25,'#24241f','right');
  c.save();c.beginPath();c.roundRect(300-w/2,180-h/2,w,h,(1-p)*106);c.clip();
  photo(6,0,0,600,360,1.64-.62*p,u,v*.3);rect(0,0,600,360,grad(0,50,0,360,'#0000','#06151b65'));c.restore();
  c.save();c.globalCompositeOperation='difference';print('Cumbre',300,192+74*p,113-29*p,'#fff','Georgia',400,'center',-.085);c.restore();
  note('ANDES    /    PRIMERA LUZ',300,331,p>.6?'#fff':'#24241f','center')
 });webFx.horizonZoom.draw.artURL=webFx.horizonZoom.asset="autor12.webp";
FX("pinArticle","scrolly","Capítulos anclados","#ff754b","sticky editorial progreso del artículo scroll narrativo sticky capítulos fijar lectura","Mantén visible el índice y revela una imagen por capítulo sin que cambie la columna de lectura.","Reserva una columna permanente para el texto.~Recorta la fotografía entrante desde el borde inferior.~Indica el capítulo activo con un número, una barra de avance y texto de mayor contraste.","Reportaje de arquitectura sobre tres maneras de iluminar un espacio.",({c,t,photo,rect,note,print,floor,smooth,fract})=>{
  const z=t*.4,j=floor(z)%3,p=smooth((fract(z)-.53)*2.3);
  rect(0,0,600,360,'#ebe8dd');photo(j,269,0,331,360,1+.08*fract(z));c.save();c.beginPath();c.rect(269,360-360*p,331,360*p);c.clip();photo((j+1)%3,269,0,331,360);c.restore();
  note('ARCHIVO / LUZ',22,26,'#26271c');print('Espacios',20,77,46,'#151714','Georgia',400);
  ['El salón','El patio','El teatro'].forEach((label,k)=>{let a=158+k*45,col=k===j?'#171810':'#77786b';note('0'+(k+1),24,a,col);print(label,68,a,26,col,'Arial',k===j?600:400)});
  rect(24,310,216,2,'#bbb9ad');rect(24,310,216*fract(z),2,'#282821');note('ESTUDIO NORTE',24,332,'#242320')
 });webFx.pinArticle.draw.artURL=webFx.pinArticle.asset="autor12.webp";
FX("train","scrolly","Tira de contacto continua","#95d8bc","carrusel horizontal scroll portafolio cinta fotográfica horizontal infinito carrete deslizamiento","Avanza por un reportaje sin cortar el fotograma que llega al centro.","Prepara tres negativos con distinta proporción de encuadre.~Desplaza cada uno por el mismo recorrido envolvente.~Aumenta el tamaño del negativo central y conserva su pie de foto.","Una publicación de fotografía deportiva cambia de disciplina al deslizar.",({c,t,photo,note,rect,print,fract,abs,clamp})=>{
  rect(0,0,600,360,'#131414');print('ISO / 400',20,31,25,'white','Arial',600);note('ENSAYOS DE MOVIMIENTO',580,30,'white','right');
  for(let i=0;i<3;i++){const p=fract((i+1.5-t*.32)/3)-.5,x=300+p*1040,k=clamp(1-abs(p)*4),h=145+83*k,w=301+21*k;
    photo([3,4,0][i],x-w/2,182-h/2,w,h,1.12-.1*k,p,0);note(['MAR ABIERTO','PELOTÓN','ANTES DE SALIR'][i],x,204+h/2,'#f9f6ef','center')}
  rect(287,344,26,2,'#eaff9b')
 });webFx.train.draw.artURL=webFx.train.asset="coleccion12.webp";
FX("spiralIndex","scrolly","Índice en arco","#ccbbff","menu scroll radial lista rueda web efecto animacion canvas ","Haz girar una lista de proyectos en torno a un centro que queda fuera de pantalla.","Separa el índice entero de la fracción desplazada.~Usa la fracción para rotar cada título sobre el arco.~Acentúa el proyecto que cruza la línea de lectura.","Un portafolio conecta el índice de series con una miniatura cambiante.",({c,t,ink,rect,label,floor,fract,abs,cos,sin,T,curve,ring,line})=>{
 const labels=['Marea','Fuga','Delta','Pulso','Alba','Origen','Vértice','Aura'],p=t*.57;
 rect(39,59,190,242,ink,4);c.save();c.beginPath();c.rect(46,67,176,226);c.clip();
 for(let j=0;j<29;j++)curve(70,q=>[53+166*q,74+j*7.4+26*sin(t*1.7+q*6+j*.31)+11*cos(q*11+t*1.3)],'#1c1922',2);c.restore();
 for(let i=-3;i<=4;i++){const r=i-fract(p);c.save();c.translate(624,180);c.rotate(-r*.173);c.globalAlpha=1-Math.min(.9,abs(r)*.24);label(labels[(floor(p)+i+8)%8],-326,0,41,abs(r)<.5?ink:'#d5d5d5','Arial',550,'left');c.restore()}
 line(246,180,279,180,'#ccc',2)
});