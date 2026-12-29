'use strict';
FX('filamento','labCanvas','Botón con filamento','#101115','venom button cursor líquido magnetic gooey metafluido botón viscoso acción','Estira un filamento desde la llamada a la acción hacia el puntero. Si se aleja demasiado, el hilo se recoge.','Mide la distancia hasta el perímetro del botón.~Une ambos círculos con dos curvas Bézier que adelgazan con la distancia.~Limita el radio de atracción para que el botón siga siendo fácil de tocar.','En una portada, un enlace para explorar reacciona al ratón sin desplazar su zona táctil.',
({c,x,y,ink,pulse,rect,label,clamp,dot,hypot,atan2,smooth})=>{
 rect(0,0,600,360,'#eeeee9');
 const bx=300+Math.max(-64,Math.min(x-300,64)),by=180,dx=x-bx,dy=y-by,r=hypot(dx,dy),u=clamp((r-30)/131);
 if(r>1&&u<1){
  c.save();c.translate(bx,by);c.rotate(atan2(dy,dx));const w=29*(1-smooth(u)),rad=10*(1-u)+4;
  c.beginPath();c.moveTo(4,-w-5);c.bezierCurveTo(45,-w-4,r*.6,-.5,r,-rad);c.lineTo(r,rad);c.bezierCurveTo(r*.6,.5,45,w+4,4,w+5);c.closePath();c.fillStyle=ink;c.fill();c.restore()
 }
 rect(186-pulse*5,136-pulse*3,228+10*pulse,88+6*pulse,ink,54);
 dot(x,y,10+4*(1-u),ink);if(r>42)dot(x,y,2.5,'white');
 label('Explorar',294,180,29,'white','Arial',600);label('↗',368,180,23,'white');
});
FX('mapaTermico','labCanvas','Logotipo térmico','#ff532f','bencho interactive logo heat map puntos marca gradiente reactivo','Colorea el logotipo según la distancia al puntero y conserva una estela térmica de corta duración.','Define el símbolo sobre una malla de puntos.~Guarda el calor residual y redúcelo en función del tiempo real.~Mezcla tonos fríos y cálidos sin mover la zona activa.','La portada de un estudio de tecnología convierte su símbolo en una pequeña superficie táctil.',
({x,y,dt,ink,cache,rect,dot,hypot,exp,clamp,floor,pulse})=>{
 rect(0,0,600,360,'#f4f4f4');const heat=cache.values||(cache.values=new Float32Array(120)),decay=exp(-dt*2.9);
 const colors=['#b2b5bc','#99ace6','#4789ff','#3e51ea','#4834a3','#7d49e7',ink,'#ff9223','#ffcc29','#fff5a0'];
 for(let i=0;i<15;i++)for(let j=0;j<8;j++){
  let k=i*8+j,a=104+i*28,b=82+j*28;
  if(i<5&&j>1&&i>2||i>9&&j>1&&i<12||i>5&&i<9&&j<6||j===7&&i===0||j===7&&i===14)continue;
  const h=heat[k]=Math.max(heat[k]*decay,clamp(1-hypot(x-a,y-b)/(130+80*pulse)));
  dot(a,b,12.5+3.6*h,colors[floor(h*9.99)])
 }
 dot(x,y,10,'#10121c');dot(x,y,6,'white');
});
FX('puntosPuente','labCanvas','Semitono al tacto','#f8f894','kobra halftone trama de puntos impresión portada fotografía','Revela la imagen original a través de una trama de imprenta que se retira bajo el dedo.','Crea una retícula de puntos sobre un lienzo auxiliar, una sola vez.~En cada cuadro, borra una zona de la retícula con una máscara radial que sigue el gesto.~Compón la trama sobre la fotografía y reserva una zona de alto contraste para el titular.','El número de verano de una revista de surf abre con una fotografía que cambia de textura.',
({c,x,y,t,ink,rect,cache,photo,grad,note,print,pulse,sin})=>{
 photo(3);
 if(!cache.layer){
  const paper=document.createElement('canvas'),layer=document.createElement('canvas');
  paper.width=layer.width=600;paper.height=layer.height=360;
  const g=paper.getContext('2d'),q=cache.lite?8:6;
  g.fillStyle='#0b2852df';g.fillRect(0,0,600,360);g.globalCompositeOperation='destination-out';
  g.beginPath();
  for(let j=0;j<=360;j+=q)for(let i=j%(2*q)?q/2:0;i<=600;i+=q){g.moveTo(i+q*.42,j);g.arc(i,j,q*.42,0,Math.PI*2)}
  g.fill();cache.mesh=paper;cache.layer=layer
 }
 const mask=cache.layer.getContext('2d');
 mask.globalCompositeOperation='source-over';mask.clearRect(0,0,600,360);mask.drawImage(cache.mesh,0,0);
 mask.globalCompositeOperation='destination-out';
 const light=mask.createRadialGradient(x,y,46,x,y,148+12*sin(t*2)+60*pulse);
 light.addColorStop(0,'#000');light.addColorStop(.42,'#000e');light.addColorStop(1,'#0000');mask.fillStyle=light;mask.fillRect(0,0,600,360);
 c.drawImage(cache.layer,0,0);
 rect(0,0,600,360,grad(0,0,0,360,'#00102b55','#061a3600','#04132984'));
 note('REVISTA DE SURF',24,29);note('Nº 04   /   VERANO',575,29,'#fff','right');
 print('Salitre',19,283,105,ink,'Georgia',400);rect(24,337,552,1.5,ink)
});
webFx.puntosPuente.asset=webFx.puntosPuente.draw.artURL='coleccion12.webp';

FX('disparo','labCanvas','Explosión tramada','#fafaf3','dither explosion eclipse expansión puntos blancos onda de choque dispersión','Expulsa una corona de puntos y deja un hueco negro que respira al ritmo de la onda.','Usa una matriz de puntos y un umbral periódico para construir semitonos.~Expande un frente radial desde el punto de contacto.~Combina ruido estable y una caída suave de la amplitud antes del siguiente pulso.','Una pantalla de lanzamiento convierte cada toque en una onda de tinta.',
({t,c,x,y,rect,ink,sin,cos,pulse,abs,clamp,rnd,fract,cache,age})=>{
 rect(0,0,600,360,'#080909');const gap=cache.lite?6:4.8,tt=fract(t*.32),R=43+80*sin(tt*3.14159)+pulse*68;
 const a=age<1?x:300,b=age<1?y:180;
 c.fillStyle=ink;
 for(let i=0;i<600;i+=gap){
  const dx=i-a,w=6*cos(dx*.041+t*2.2);
  if(abs(dx)>R+106)continue;
  for(let j=0;j<360;j+=gap){
   const dy=j-b,r=Math.sqrt(dx*dx+dy*dy),q=r-R-5*sin(dy*.05+t*4)-w;
   if(q<-16||q>95)continue;
   const f=clamp(1-abs(q-2)/75),n=rnd(Math.floor(i*389+j)),p=f*f;
   if(n>p*1.6)continue;
   const h=gap*clamp(p*1.2+n*.25),s=tt*n*25/(r+.1);
   c.fillRect(i+dx*s,j+dy*s,h,h)
  }
 }
});
FX('retrato','labCanvas','Retrato de partículas','#fbf6eb','motion sites pixel portrait moda cara persona 3d imagen partículas puntos dispersión','Reúne partículas de distintos tamaños hasta que el ojo reconozca un retrato. Al tocarlo, los puntos se dispersan.','Muestrea la luminosidad de cada zona de la foto una sola vez.~Asigna tamaños y posiciones iniciales a las partículas según la luminosidad.~Calcula una repulsión local y vuelve al retrato al terminar el gesto.','En la portada de un festival se forma un retrato de moda a partir de una retícula de luces.',
({c,t,x,y,ink,rect,sin,cos,smooth,rnd,cache,fract,pulse})=>{
 rect(0,0,600,360,'#090909');const image=cache.image;if(!image?.complete||!image.naturalWidth)return;
 if(!cache.points?.length){
  const a=document.createElement('canvas');a.width=cache.lite?84:122;a.height=Math.floor(a.width*2/3);const ctx=a.getContext('2d');ctx.drawImage(image,image.width*.673,6,image.width*.32,image.height*.322,0,0,a.width,a.height);
  const data=ctx.getImageData(0,0,a.width,a.height).data,gap=550/a.width;cache.points=[];
  for(let j=0;j<a.height;j++)for(let i=0;i<a.width;i++){const k=j*a.width+i,v=data[k*4]/255;if(v>.09)cache.points.push([i*gap+25,j*gap-2,gap*(.12+.85*v),rnd(k)*6.283,rnd(k+43005)])}
 }
 const q=fract(t/5.4),disperse=smooth((Math.abs(q-.5)-.27)*4.45);c.fillStyle=ink;
 for(const [ax,ay,w,d,n] of cache.points){
  const dx=ax-x,dy=ay-y,r2=dx*dx+dy*dy,p=r2<7396?(1-Math.sqrt(r2)/86)**2*(1.2+pulse):0,l=n*disperse*227;
  c.fillRect(ax+(l?cos(d)*l:0)+(dx-dy)*p,ay+(l?sin(d+t)*l:0)+(dy+dx)*p,w*.92,w*.92)
 }
});
FX('liquida','labCanvas','Distorsión líquida','#faff7e','motion sites image liquid distortion wave imagen deformación ondulación refracción desplazamiento shader','Refracta una zona de la fotografía al pasar el dedo. El borde se curva y el centro sigue al puntero.','Dibuja la imagen con un margen de seguridad en un lienzo auxiliar.~Divide el área de influencia en bandas y desplaza la muestra según su distancia al centro.~Atenúa el desplazamiento en el borde y reduce las bandas en pantallas pequeñas.','Una colección de moda presenta los pliegues de la seda con una refracción que sigue el dedo.',
({c,t,x,y,ink,cache,rect,sin,cos,sqrt,clamp,ring,pulse,age,print,note,grad})=>{
 rect(0,0,600,360,'#862815');if(!cache.image?.complete||!cache.image.naturalWidth)return;
 if(!cache.surface){const a=document.createElement('canvas');a.width=660;a.height=420;const src=cache.image;a.getContext('2d').drawImage(src,src.width*.337,src.height*.347,src.width*.326,src.height*.303,0,0,660,420);cache.surface=a}
 const a=cache.surface;c.drawImage(a,-30,-30);
 const R=97+11*sin(t*2)+29*pulse,step=cache.lite?4:2;
 for(let i=-R+1;i<R;i+=step){
  const w=sqrt(R*R-i*i),f=w/R;
  const dx=f*(18*sin(i*.058+t*3.2)+7*cos(t*2)),dy=f*(9*cos(i*.048-t*2.6)+6*sin(i*.01));
  c.drawImage(a,30+x-w+dx,30+y+i+dy,2*w,step+1,x-w,y+i,2*w,step+1)
 }
 rect(0,0,600,360,grad(0,68,0,360,'#17020100','#13020380'));
 note('ESTUDIO TEXTIL    /    05',25,29);print('Seda',21,283,96,'#ffffe9','Georgia',400);
 note('COLECCIÓN    /    PLIEGUES',574,323,'#fff','right');
 ring(x,y,R,ink,.9);if(age<1){c.globalAlpha=clamp(1-age);ring(x,y,R+58*age,ink,2)}
});
FX('galPeonza','labCanvas','Espiral de fotografías','#e5ff6b','spiral gallery fotos circulares profundidad archivo imagen espiral 3d motion sites','Enlaza miniaturas en una espiral que avanza hacia el espectador alrededor de un título fijo.','Interpola un radio y una escala según la profundidad de cada miniatura.~Dibuja primero las más lejanas y recorta cada foto dentro de un círculo.~Conserva libre el centro y usa el puntero para cambiar el eje de la espiral.','Un portafolio presenta sus trabajos a diferentes escalas sin que se pierda el nombre del estudio.',
({c,t,ink,cache,x,y,sin,cos,fract,rect,label,T,smooth})=>{
 rect(0,0,600,360,'#111112');const img=cache.image;if(!img?.complete||!img.naturalWidth)return;
 const w=img.width/3,h=img.height/3;
 if(!cache.thumbs){
  cache.thumbs=Array.from({length:9},(_,k)=>{
   const a=document.createElement('canvas');a.width=a.height=cache.lite?100:180;
   const g=a.getContext('2d'),r=a.width/2;
   g.beginPath();g.arc(r,r,r,0,T);g.clip();
   g.drawImage(img,w*(k%3)+(w-h)/2+6,h*Math.floor(k/3)+6,h-12,h-12,0,0,r*2,r*2);
   return a
  })
 }
 for(let i=0;i<18;i++){
  const z=fract((i+t*1.14)/18),a=z*T*1.64+t*.34;
  const radius=12+z*z*45,dx=300+cos(a)*(122+z*192)+(x-300)*.08*z,dy=178+sin(a)*(66+z*117)+(y-180)*.16*z;
  const k=(i*5)%9;c.save();c.globalAlpha=smooth(z*10)*smooth((1-z)*8);
  c.drawImage(cache.thumbs[k],dx-radius,dy-radius,radius*2,radius*2);c.restore()
 }
 label('FORMA',300,174,49,'#efefea','Arial',800);label('ARCHIVO VISUAL',300,211,12,ink,'monospace',500)
});
FX('nieve3D','labCanvas','Foto con profundidad 3D','#ffda6e','motion sites parallax 3D depth map capas movimiento de cámara escena deportes nieve','Separa la nieve, el horizonte y el saltador en capas que responden a la posición del puntero.','Traza las siluetas y extiende los bordes fuera del encuadre.~Asigna menos recorrido al horizonte y más al primer plano.~Calcula el movimiento desde el centro y limita el giro al tocar la pantalla.','La cabecera de una escuela de snowboard muestra el salto con parallax sin descargar un video.',
({c,t,ink,rect,cache,label,sin,u,v})=>{
 const img=cache.image;rect(0,0,600,360,'#372346');if(!img?.complete||!img.naturalWidth)return;
 if(!cache.layer){
  const make=()=>{const a=document.createElement('canvas');a.width=510;a.height=340;return a};
  const bg=make(),g=bg.getContext('2d');g.drawImage(img,513,683,510,340,0,0,510,340);
  const jumper=make(),j=jumper.getContext('2d');j.drawImage(bg,0,0);
  const pixels=j.getImageData(0,0,510,340),p=pixels.data;
  for(let Y=0;Y<340;Y++)for(let X=0;X<510;X++){
   const i=(Y*510+X)*4;
   if(Y<23||Y>128||X<223||X>368)p[i+3]=0;else p[i+3]=Math.max(0,Math.min(255,(136-p[i])*4.8))
  }j.putImageData(pixels,0,0);
  for(let i=225;i<365;i++){
   const k=g.createLinearGradient(0,26,0,129),a=p.subarray((26*510+i)*4,(26*510+i)*4+3),b=p.subarray((130*510+i)*4,(130*510+i)*4+3);
   k.addColorStop(0,'rgb('+a.join(',')+')');k.addColorStop(1,'rgb('+b.join(',')+')');g.fillStyle=k;g.fillRect(i,26,1,105)
  }
  cache.layer=[bg,jumper]
 }
 const [bg,jump]=cache.layer;c.save();c.translate(-62-u*13,-53-v*10);c.scale(1.42,1.42);c.drawImage(bg,0,0);
 c.save();c.translate(u*51,v*24+5*sin(t*2));c.translate(295,82);c.rotate(u*.22);c.translate(-295,-82);c.drawImage(jump,0,0);c.restore();
 c.save();c.translate(12+u*13,v*9);c.beginPath();c.moveTo(0,198);c.lineTo(180,334);c.lineTo(180,340);c.lineTo(0,340);c.closePath();c.clip();c.drawImage(bg,0,0);c.restore();c.restore();
 label('FUERA',392+u*14,274+v*9,65,'white','Arial',800);label('DE PISTA',427+u*14,312+v*9,19,ink,'monospace',600);
});
FX('galope','labCanvas','Galope ASCII','#d3fa71','animación caballo tipografía caracteres animados ascii animation horse motion typography silueta','Convierte la silueta de un caballo al galope en una retícula de caracteres.','Compón la silueta con trazos articulados y desfasa las cuatro patas.~Calcula la cobertura de cada celda en un lienzo auxiliar de baja resolución.~Asigna un carácter a cada intensidad e imprime una fila por vez.','Una revista experimental usa un caballo tipográfico como firma en su portada.',
({c,t,ink,cache,rect,sin,cos,PI,T,rnd,floor})=>{
 rect(0,0,600,360,'#111215');
 if(!cache.mini){cache.mini=document.createElement('canvas');cache.mini.width=100;cache.mini.height=55}
 const m=cache.mini.getContext('2d',{willReadFrequently:true}),s=t*7;
 if(cache.tick!==floor(t*24)){
  cache.tick=floor(t*24);m.clearRect(0,0,100,55);m.fillStyle=m.strokeStyle='white';m.lineCap='round';m.lineJoin='round';
  const blob=(x,y,w,h,a)=>{m.beginPath();m.ellipse(x,y,w,h,a,0,T);m.fill()};
  const stroke=(x,y,X,Y,w)=>{m.lineWidth=w;m.beginPath();m.moveTo(x,y);m.lineTo(X,Y);m.stroke()};
  const base=25+1.5*sin(s);
  blob(49,base,17,6.2,.05*sin(s));blob(38,base-.4,8.6,7,.1);blob(61,base-1,7.3,7.2,.2);
  const head=12+sin(s+.5)*2;
  stroke(61,base-2,70,head,9);stroke(67,head+1,73,head,6);stroke(73,head,80,head+5,5);
  blob(80,head+5,2.6,2.3,.2);stroke(71,head,72,head-5,1.6);stroke(73,head,76,head-4,1.5);
  for(let i=0;i<10;i++){const f=i/10;stroke(69-i*.94,head+f*9,61-i,head+f*6+sin(i+s),1.25)}
  for(let i=0;i<5;i++){
   let X=33,Y=base-4+i*.6;
   for(let k=1;k<=10;k++){const a=33-k*(2.1+i*.13),b=base-5+i*.5+sin(k*.5-s*.65)*k*.43+k*.41;stroke(X,Y,a,b,2.2-k*.16);X=a;Y=b}
  }
  for(let k=0;k<4;k++){
   const rear=k<2,f=s+(k%2)*1.23+(rear?PI:0),x=rear?37:61,y=base+2;
   const knee=x+sin(f)*9+(rear?1:2),ky=y+7+3*cos(f);
   const hock=knee+(rear?-4:1)+6*sin(f-.5),hy=ky+5+1.2*cos(f);
   const hoof=hock+(rear?-1:2)+7*sin(f-.96),end=Math.min(47,hy+5+2*cos(f-.7));
   stroke(x,y,knee,ky,rear?5:4);stroke(knee,ky,hock,hy,2.75);stroke(hock,hy,hoof,end,1.85);stroke(hoof,end,hoof+1.75,end+.3,2.2)
  }
  const p=m.getImageData(0,0,100,55).data;cache.rows=[];
  for(let y=0;y<55;y++){let line='';for(let x=0;x<100;x++){const k=x+y*100,a=p[k*4+3]/255;line+=a<.08?' ':a<.5?'.':a<.75?'+':'@%B#8WX'.charAt(floor(rnd(k+floor(t*9))*7))}cache.rows.push(line.trimEnd())}
 }
 c.font='bold 10px monospace';c.fillStyle=ink;c.textAlign='left';for(let j=0;j<55;j++)if(cache.rows[j])c.fillText(cache.rows[j],3,j*6.1+18);
 c.globalAlpha=.42;
 for(let i=0;i<21;i++){const x=600-((rnd(i)*600+240*t)%600);rect(x,303+rnd(i+20)*15,4+27*rnd(i+100),1.7,ink)}
});
