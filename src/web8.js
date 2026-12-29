"use strict";
// Recorridos con desplazamiento manual o autónomo
FX('scrollDeck','scrolly','Pila de portadas','#d2baff','tarjetas sticky stack sticky cards editorial tipografía','Apila láminas editoriales y retira la superior al recorrer la página.','Calcula el índice del cartel y el progreso dentro de su tramo.~Da a las capas del fondo una escala menor y un giro corto.~Desplaza la lámina frontal y lleva la siguiente al primer plano.','Un estudio muestra sus proyectos como una pila de folletos.',({c,t,u,v,ink,rect,ring,fract,floor,smooth,sin,cos,T,label,line,clamp})=>{
 const i=floor(t/3.1),f=smooth((fract(t/3.1)-.45)/.55);
 const names=['Líneas','Ritmo','Trama','Ondas'],colors=['#e6e5e0',ink,'#e9ac89','#a9c9dd'];
 for(let j=3;j>=0;j--){
  const k=(i+j)%4,n=j-f;
  c.save();c.translate(300-7*n+(j?0:405*f),184+8*n-(j?0:206*f));c.rotate(-.06+n*.123+(j?0:f*.54)+u*.05);c.scale(1-.04*n,1-.04*n);
  c.shadowColor='#0007';c.shadowBlur=15;rect(-114,-135,228,270,colors[k],6);c.shadowBlur=0;
  label(names[k],-98,-96,48,'#191919','Arial',700,'left');line(-98,-64,98,-64,'#191919',1.2);
  c.beginPath();c.rect(-98,-50,196,144);c.clip();
  for(let h=0;h<31;h++){
   if(k===0)ring(-37+u*11,90+v*14,4+h*6,'#202020',3.5);
   if(k===1)line(h*7-98,105,h*7-96,-15+32*sin(h*.27+t*2),'#272033',5);
   if(k===2){c.save();c.translate(0,19);c.rotate(h*T/31+t*.23);rect(18,0,80,5,'#351816');c.restore()}
   if(k===3)ring(8*sin(.4*h+t),5*h-45,40,'#132e46',1.7);
  }
  c.restore()
 }
 for(let j=0;j<4;j++)rect(531,130+j*27,4,19,j===i%4?ink:'#535353',2)
});
FX('horizonZoom','scrolly','Ventana al paisaje','#a2c8e7','zoom inmersivo clip mask mountains expansion','Convierte una ventana estrecha en una vista panorámica de montaña.','Fija el centro de la ventana y anima su ancho.~Recorta el paisaje con un rectángulo de esquinas variables.~Separa las capas por velocidad para simular el avance de la cámara.','Una revista de viajes enlaza su portada con el primer capítulo.',({c,t,u,v,ink,rect,grad,cos,sin,smooth,dot,label,grain,glow})=>{
 const z=smooth(.5-.5*cos(t*.94)),w=159+445*z,h=222+144*z;
 label('Sierra',300,179,183,'#dededb','Georgia',400);
 c.save();c.beginPath();c.roundRect(300-w/2,180-h/2,w,h,82*(1-z));c.clip();rect(0,0,600,360,grad(0,35,0,229,'#2b3a53',ink,'#ffe0ad'));glow(300+u*40,143,99,'#ffeff0',.53);dot(300+u*40,143+v*6,39+17*z,'#fff4d9');
 for(let j=0;j<5;j++){
   c.beginPath();c.moveTo(0,360);for(let k=0;k<=201;k++){const a=k*.046+j*.96+z*(.1+j*.27)+u*j*.19;
    c.lineTo(k*3,181+j*31+32*cos(a)+13*sin(3*a)+4*sin(7*a)+1.6*sin(23*a))}
   c.lineTo(605,360);c.closePath();c.fillStyle=['#768596','#5e6377','#383e54','#242636','#13151e'][j];c.fill()
 }
 grain(2350);c.restore();c.globalAlpha=z;label('Sierra',300,204,89,'#fff','Georgia',400)
});
FX('pinArticle','scrolly','Capítulos anclados','#ff754b','sticky editorial progreso del artículo scroll narrativo','Mantén el índice fijo mientras cada capítulo ocupa el centro.','Divide la lectura en cuatro tramos iguales.~Interpola el desplazamiento vertical del contenido.~Resalta el capítulo activo y revela su ilustración.','Un manual de identidad enlaza los fundamentos de una marca.',({c,t,ink,cos,sin,floor,T,PI,abs,smooth,mix,label,rect,line,dot,ring})=>{
 const names=['Origen','Sistema','Ritmo','Señal'],p=1.5-1.5*cos(t*.63),n=Math.round(p);
 label('Estudio  ·  Índice',43,55,15,'#9c9c9c','Arial',500,'left');line(44,86,44,287,'#444',2);line(44,86,44,88+65*p,ink,3);
 for(let i=0;i<4;i++)label(names[i],61,104+i*55,28,i===n?'#fff':'#848484','Arial',600,'left');
 c.save();c.beginPath();c.roundRect(240,26,315,308,12);c.clip();
 for(let i=0;i<4;i++){const y=180+314*(i-p);rect(240,y-154,315,308,[ink,'#c6cecf','#dfcfbf','#b3a6e6'][i]);c.save();c.translate(398,y);c.rotate(t*.35);for(let k=0;k<22;k++){c.rotate(T/22);if(i===0)rect(16,0,103,9,'#141414',4);if(i===1)ring(0,39,67,'#141414',1.8);if(i===2)rect(41,-22,53,44,'#141414',2);if(i===3)dot(40+60*k/22,0,3+k*.42,'#121212')}c.restore()}
 c.restore()
});
FX('train','scrolly','Galería horizontal','#95d8bc','carrusel horizontal scroll portafolio cinta fotográfica','Transforma la lectura vertical en un desfile horizontal de pósteres.','Calcula una distancia acumulada con el desplazamiento.~Recicla cada póster al cruzar el borde.~Ajusta la escala y el giro según su distancia al centro.','Una feria de arte exhibe las piezas de su programa sin saltos.',({c,t,ink,rect,label,sin,cos,abs,clamp,T,ring,dot,fract,floor})=>{
 const p=t*.41;
 for(let j=-2;j<3;j++){
 let k=(floor(p)+j+20)%5,a=j-fract(p),s=1-clamp(abs(a)*.19);
 c.save();c.translate(300+221*a,180+39*abs(a));c.rotate(a*.105);c.scale(s,s);
 rect(-110,-139,220,278,[ink,'#d7c2db','#b1b6ff','#eab08a','#ccccbe'][k],4);
 label(['Tierra','Aire','Noche','Fuego','Agua'][k],0,-95,43,'#191919','Georgia',500);
 c.beginPath();c.rect(-94,-54,188,172);c.clip();
 for(let i=0;i<28;i++){c.save();c.translate(0,35);c.rotate(i*(.04+k*.01)+.3*sin(t));if(k%2)ring(i*2,0,76-i,'#121212',1.6);else rect(-92,i*(k+1)*1.55-52,192,4,'#191919');c.restore()}c.restore()
 }
});
FX('routeLine','scrolly','Ruta dibujada','#c7f9c6','scrollytelling recorrido dibujo linea svg ciudades','Traza un recorrido a medida que avanza la historia.','Define una trayectoria continua y tres paradas.~Dibuja únicamente el segmento que corresponde al progreso actual.~Coordina una etiqueta y un marcador con el extremo visible.','Un festival usa la línea para recorrer sus tres escenarios.',({c,t,ink,sin,cos,curve,dot,label,glow,line,ring,smooth,PI,rect})=>{
 const p=.5-.5*cos(t*.79),f=q=>[59+482*q,178+66*sin(q*7.86+.27)+23*cos(q*14+.52)];
 for(let j=0;j<15;j++)curve(100,s=>[s*610,21*j+27*sin(s*10+j*.29+t*.15)+49*s],'#ffffff12',1);
 curve(108,f,'#606060',2);curve(108,s=>f(s*p),ink,4);
 for(const [i,q] of [0,.49,1].entries()){let [a,b]=f(q);dot(a,b,9,'#131313');ring(a,b,8,q>p?'#898989':ink,2);label(['Sur','Centro','Norte'][i],a,b-28,19,q<=p?'#fff':'#b1b1b1','Arial',600)}
 const [X,Y]=f(p);glow(X,Y,40,ink,.63);dot(X,Y,7,ink);ring(X,Y,15,ink,1);label(Math.round(100*p)+' %',35,41,21,ink,'monospace',400,'left')
});
FX('spiralIndex','scrolly','Índice en arco','#ccbbff','menu scroll radial lista rueda','Haz girar una lista de proyectos en torno a un centro que queda fuera de pantalla.','Separa el índice entero de la fracción desplazada.~Usa la fracción para rotar cada título sobre el arco.~Acentúa el proyecto que cruza la línea de lectura.','Un portafolio conecta el índice de series con una miniatura cambiante.',({c,t,ink,rect,label,floor,fract,abs,cos,sin,T,curve,ring,line})=>{
 const labels=['Marea','Fuga','Delta','Pulso','Alba','Origen','Vértice','Aura'],p=t*.57;
 rect(39,59,190,242,ink,4);c.save();c.beginPath();c.rect(46,67,176,226);c.clip();
 for(let j=0;j<29;j++)curve(70,q=>[53+166*q,74+j*7.4+26*sin(t*1.7+q*6+j*.31)+11*cos(q*11+t*1.3)],'#1c1922',2);c.restore();
 for(let i=-3;i<=4;i++){const r=i-fract(p);c.save();c.translate(624,180);c.rotate(-r*.173);c.globalAlpha=1-Math.min(.9,abs(r)*.24);label(labels[(floor(p)+i+8)%8],-326,0,41,abs(r)<.5?ink:'#d5d5d5','Arial',550,'left');c.restore()}
 line(246,180,279,180,'#ccc',2)
});
