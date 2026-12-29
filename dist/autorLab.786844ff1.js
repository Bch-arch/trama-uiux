FX("dadosTres","labCanvas","Muestrario de materiales","#3160ff","materiales piedra acabados cobre granito caliza selección interactiva producto arquitectura","Separa las tres superficies de un muestrario con una franja de luz que recorre cada acabado.","Toma una sola fotografía de las piezas superpuestas.~Delimita tres zonas de interés sobre la piedra y el metal.~Relaciona la luz y los rótulos con la posición vertical del gesto.","Selector de piedra y metal para un estudio de arquitectura.",({c,photo,rect,note,print,line,dot,grad,y,clamp,floor,cos,t})=>{
  rect(0,0,600,360,'#eee9df');photo(3,0,0,358,360,1.04,.65,0);const k=clamp(floor(y/120),0,2),z=100+k*92;
  c.save();c.beginPath();c.rect(0,0,358,360);c.clip();c.globalCompositeOperation='screen';const a=175+cos(t*1.55)*190;rect(0,z-66,358,112,grad(a-64,z,a+70,z+64,'#fff0','#fff3','#fff0'));c.restore();
  const ink='#27251e';note('MATERIA  /  03',386,31,ink);print('Acabados',383,87,42,ink,'Georgia',400);
  ['Granito','Cobre','Caliza'].forEach((v,i)=>{const b=159+46*i;line(386,b-21,579,b-21,'#29221940');print(v,389,b,24,i===k?ink:'#796f63','Arial',i===k?600:400);if(i===k){dot(565,b,5,ink);line(251,z,357,b,'#fff',1.4);dot(251,z,4,'white')}})
 });webFx.dadosTres.draw.artURL=webFx.dadosTres.asset="materia12.webp";
FX("tornoBarro","labCanvas","Torno de cerámica","#df7549","spline pottery jarrón arcilla modelado 3d taller torno web efecto animacion canvas ","Moldea una pieza mientras gira en el torno. El perfil responde a la altura y presión de tu gesto.","Describe el radio de la pieza en cada altura.~Desplaza una depresión local siguiendo el puntero.~Proyecta vetas de esmalte y conserva la boca elíptica.","En un catálogo artesanal, enseña cómo cambia el volumen de una pieza antes del acabado.",({c,rect,t,x,y,ink,u,v,PI,T,cos,sin,pow,exp,grad,max,min,label,line,cache,pressed,pulse})=>{
 rect(0,0,600,360,grad(0,0,500,360,'#e8d9c3','#f5ede2','#ccb59d'));label('Forma viva',22,30,19,'#463120','Georgia',500,'left');label('TALLER   /   03',577,30,12,'#463120','monospace',500,'right');
 const ellipse=(x,y,a,b,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,T);c.fill()};
 ellipse(303,317,182,25,'#40220d30');ellipse(300,305,157,24,'#7b634e');ellipse(300,297,157,24,'#baa18b');ellipse(300,295,142,20,'#705343');ellipse(300,294,129,18,'#b79578');
 const H=222+sin(t*1.3)*13-6*pulse,top=297-H;
 const radius=q=>{const D=exp(-(((top+H*q-y)/49)**2));return max(27,59+51*exp(-(((q-.67)/.24)**2))+11*sin(PI*q)-18*sin(q*PI*2.2)+8*cos(t*.99+q*8)+(u*38-(pressed?28:6))*D)};
 const gradBar=grad(173,0,421,0,'#602911',ink,'#ffcb9e',ink,'#692816','#3b210e');
 const N=cache.lite?66:108;
 for(let j=N;j>=0;j--){
  const q=j/N,b=top+q*H,a=radius(q);
  ellipse(300,b,a,a*.155,gradBar);
  c.beginPath();c.ellipse(300,b,a,a*.155,0,0,PI);c.lineWidth=.85;c.strokeStyle=j%3?'#6d310f4d':'#fff1cb7d';c.stroke()
 }
 for(let n=0;n<15;n++){
  c.beginPath();let start=true;
  for(let j=0;j<=36;j++){
   const q=j/36,a=radius(q),ang=T*n/15+t*1.05+.14*sin(5*q+t*.3);
   if(sin(ang)<0){start=true;continue}
   const point=[300+a*.994*cos(ang),top+H*q+.155*a*sin(ang)];
   start?c.moveTo(...point):c.lineTo(...point);start=false;
  }
  c.strokeStyle='#ffe4bf77';c.lineWidth=1.6;c.stroke();
 }
 const R=radius(0);ellipse(300,top,R+3,R*.18,'#ffd0a8');ellipse(300,top,R-4,R*.142,grad(300,top-10,300,top+10,'#532512','#ae5728'));
 const fy=min(286,max(top+18,y)),edge=300+radius((fy-top)/H)+13;
 line(edge,fy,554,fy,'#593f2a75',1);c.setLineDash([3,4]);line(557,top,557,295,'#593f2a75',1);c.setLineDash([]);ellipse(edge,fy,4,4,'#2e1b13');
 label('Ø '+Math.round((edge-313)*2)+' mm',550,fy-12,13,'#392011','monospace',500,'right')
});
FX("corteEolico","labCanvas","Turbina en detalle","#00dcff","spline wind turbine energía despiece detalle mecánico aspas hotspots aerogenerador detalles","Relaciona los datos de un aerogenerador con puntos situados sobre la fotografía.","Sitúa anclas en el eje, la pala y la torre.~Traza una línea desde cada punto hasta el margen de lectura.~Mueve la señal al pasar por cada componente y actualiza el rótulo en el mismo fotograma.","Guía visual del rotor en un parque eólico marino.",({t,photo,print,note,rect,line,ring,dot,floor,sin,grad,x,clamp})=>{
  photo(2);rect(0,0,600,360,grad(0,0,600,0,'#06121cce','#06121c33','#0000'));
  const pts=[[346,130,'Eje del rotor','Transmite el giro'],[431,241,'Pala','Captura el viento'],[366,308,'Torre','Sostiene la góndola']],i=clamp(floor(x/200),0,2);
  const [a,b,h,j]=pts[i];note('MAR ABIERTO   /   0'+(i+1),28,31);print('Eólica',25,99,66,'white','Georgia',400);
  print(h,27,238,28,'white','Arial',600);print(j,27,272,17,'#d3e7ea');line(28,208,200,208,'#a9e4fc',1);line(200,208,a,b,'#a9e4fc',1);
  pts.forEach(([px,py],k)=>{dot(px,py,k===i?5:3,'white');ring(px,py,k===i?13+sin(t*4)*3:7,'#fff9',1.6)})
 });webFx.corteEolico.draw.artURL=webFx.corteEolico.asset="materia12.webp";
FX("zorroGuia","labCanvas","Firma sensible al movimiento","#f47738","identidad marca emblema cursor bicicleta logo rotación movimiento deportivo","Adapta la apertura del monograma al movimiento del puntero y fija su posición al pulsar.","Define una retícula de trazos curvos y un origen fijo.~Aplica un desfase a cada trazo para abrir la firma por capas.~Ajusta la separación al gesto y permite alternar el modo compacto.","Identidad de un estudio de ciclismo con un emblema inspirado en una rueda.",({c,t,x,u,v,hit,photo,note,print,rect,T,cos,sin,ring})=>{
  photo(4);rect(0,0,600,360,'#060b11a3');note('FORM / MOTION',24,27);note('CYCLING CLUB',575,27,'#fff','right');
  const a=.98+(hit%2?-.3:u*.46);c.save();c.translate(300,167);c.rotate(.44*t+v*.28);
  for(let i=0;i<15;i++){c.rotate(T/15);c.beginPath();c.moveTo(24,5);c.bezierCurveTo(30,-12,60,-54*a,93,-41*a);c.bezierCurveTo(65,-43*a,47,1,26,10);c.closePath();c.fillStyle='#e4ff74';c.fill()}c.restore();
  print('VÉLO',300,302,43,'#fff','Arial',700,'center',-.08)
 });webFx.zorroGuia.draw.artURL=webFx.zorroGuia.asset="coleccion12.webp";
FX("reguladorGoma","labCanvas","Volumen con retorno elástico","#92e7ce","slider volumen elástico canvas audio ui control arrastre spring elastic overshoot web efecto animacion canvas ","Diseña un control de volumen profesional con respuesta elástica al arrastre y retorno amortiguado.","Dibuja la tarjeta oscura, las escalas y los iconos de altavoz.~Convierte la posición del puntero en valor y guarda desplazamiento e inercia en cache.~Permite sobrepasar los límites al tirar y devuelve el mando con un resorte amortiguado.","Un mezclador de audio ofrece un control de volumen que se siente directo y preciso.",({c,t,dt,x,y,pressed,ink,cache,rect,dot,line,ring,clamp,sin,cos,exp,smooth})=>{
 rect(0,0,600,360,'#11161b');
 // Fondo con sutiles líneas de instrumento.
 for(let i=0;i<18;i++){c.globalAlpha=.07;c.fillStyle='#c8e3df';c.fillRect(0,22+i*18,600,1)}c.globalAlpha=1;
 const bx=72,by=77,bw=456,bh=206;rect(bx,by,bw,bh,'#202a31',22);rect(bx+1,by+1,bw-2,bh-2,'#202a31',21);
 c.fillStyle='#dce9e6';c.font='600 14px Arial';c.textAlign='left';c.fillText('SALIDA PRINCIPAL',bx+25,by+29);c.fillStyle='#8e9c9b';c.font='11px monospace';c.fillText('MASTER / 01',bx+25,by+49);
 const left=bx+67,right=bx+bw-54,trackY=by+118,span=right-left;
 const demo=pressed?0:Math.max(0,1-(cache.rest||0));
 cache.rest=pressed?5:Math.max(0,(cache.rest||0)-dt);
 const anchor=.67+demo*(.29*sin(t*2.1)-.1*cos(t*4.2));
 let value=cache.val??anchor,velocity=cache.vel??0,target=value;
 if(pressed){target=clamp((x-left)/span,-.18,1.18);const raw=(x-left)/span;cache.over=clamp(raw,-.18,1.18)-clamp(raw);value+= (target-value)*clamp(dt*18,.12,.85);velocity=clamp((value-(cache.val??value))/Math.max(dt,.001),-3,3)}
 else{const pull=(anchor-value)*78;velocity=(velocity+pull*dt)*exp(-dt*7.8);value+=velocity*dt; if(Math.abs(value-anchor)<.0015&&Math.abs(velocity)<.012){value=anchor;velocity=0}cache.over=(cache.over||0)*exp(-dt*5)}
 cache.val=value;cache.vel=velocity;
 // Ticks and halo.
 for(let i=0;i<=20;i++){const px=left+span*i/20,major=i%5===0;c.globalAlpha=major?.72:.3;line(px,trackY-13,px,trackY-(major?4:8),major?'#c7d5d0':'#8a9993',1)}c.globalAlpha=1;
 rect(left,trackY-3,span,6,'#101518',3);const shown=clamp(value,0,1),filled=span*shown;
 const gradient=c.createLinearGradient(left,trackY,right,trackY);gradient.addColorStop(0,'#5dc7bb');gradient.addColorStop(.72,ink);gradient.addColorStop(1,'#f5d38c');rect(left,trackY-3,filled,6,gradient,3);
 // Glossy knob and elastic tail beyond the normal range.
 const knobX=left+span*value,knobY=trackY+cache.over*8;
 c.globalAlpha=.18;dot(knobX,knobY,27,ink);c.globalAlpha=1;rect(knobX-12,knobY-18,24,36,'#d7e5df',11);rect(knobX-9,knobY-15,18,30,'#eff6f1',9);rect(knobX-7,knobY-13,5,11,'#ffffffa8',3);
 c.fillStyle='#dce9e6';c.font='500 32px Arial';c.textAlign='right';c.fillText(Math.round(shown*100)+'%',bx+bw-24,by+42);
 // Vector speaker icons with a low amplitude visualizer.
 const sy=by+117;c.fillStyle='#9eadab';c.beginPath();c.moveTo(bx+24,sy-7);c.lineTo(bx+33,sy-7);c.lineTo(bx+44,sy-16);c.lineTo(bx+44,sy+16);c.lineTo(bx+33,sy+7);c.lineTo(bx+24,sy+7);c.closePath();c.fill();
 c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.arc(bx+43,sy,18,-.85,.85);c.stroke();c.beginPath();c.arc(bx+43,sy,27,-.83,.83);c.stroke();
 c.strokeStyle='#9eadab';c.lineWidth=1.4;c.beginPath();c.arc(bx+bw-26,sy,6,-.9,.9);c.stroke();c.beginPath();c.arc(bx+bw-26,sy,12,-.9,.9);c.stroke();
 // Small meter pulses only while active, but animation runs from the first frame.
 for(let i=0;i<12;i++){const hh=4+shown*(6+16*Math.abs(sin(t*3.1+i*.58)));rect(bx+144+i*12,by+171-hh/2,5,hh,i/12<shown?ink:'#63716f',2)}
 c.fillStyle='#8c9996';c.font='10px monospace';c.textAlign='left';c.fillText('−∞',left-11,by+157);c.textAlign='right';c.fillText('0 dB',right+13,by+157);
 c.fillStyle='#9ba9a6';c.font='11px monospace';c.textAlign='left';c.fillText('DRAG TO SET LEVEL',bx+25,by+bh-17);c.textAlign='right';c.fillText('STEREO  ·  48 kHz',bx+bw-25,by+bh-17);
 });
FX("alasEnjambre","labCanvas","Herbario cinético","#bd72ff","botánica abstracta campo de formas orgánicas composición editorial web efecto animacion canvas ","Reorganiza formas botánicas entre una roseta radial y una lámina abierta, con respuesta leve al cursor.","Distribuye módulos lanceolados alrededor de un eje.~Interpola entre la roseta y una retícula conservando la escala.~Desvía las formas cercanas al puntero y reduce el detalle en modo lite.","Una apertura para una exposición de botánica contemporánea, construida como estudio de formas y color.",({c,t,x,y,cache,rect,line,ring,sin,cos,sqrt,rnd})=>{
 rect(0,0,600,360,'#101016');c.fillStyle='#f1eadf';c.font='10px monospace';c.textAlign='left';c.fillText('HERBARIO / FORMA 07',27,29);c.textAlign='right';c.fillText('ESTUDIO DE CRECIMIENTO',573,29);
 const phase=.5+.5*sin(t*.63),cx=300,cy=177,count=cache.lite?52:86,cols=['#b1d18b','#e6a879','#b08cc9','#d7c5a5','#78a899'];c.globalAlpha=.22;ring(cx,cy,102,'#c9b5e9',1);ring(cx,cy,142,'#c9b5e933',1);c.globalAlpha=1;
 for(let i=0;i<count;i++){const a=i*2.399963+t*.035,q=sqrt(rnd(i+17)),rad=25+q*122,rx=cx+cos(a)*rad,ry=cy+sin(a)*rad*.67,gx=80+(i%11)*44,gy=93+Math.floor(i/11)*28;let px=rx+(gx-rx)*phase,py=ry+(gy-ry)*phase;const dx=px-x,dy=py-y,d=Math.sqrt(dx*dx+dy*dy),push=d<65?(1-d/65)*13:0;px+=d?dx/d*push:0;py+=d?dy/d*push:0;const len=12+q*19,w=3+q*5,ang=a+phase*.7;c.save();c.translate(px,py);c.rotate(ang);c.globalAlpha=.7+.2*sin(t+i);c.beginPath();c.moveTo(-len/2,0);c.quadraticCurveTo(-len*.08,-w,len/2,-w*.14);c.quadraticCurveTo(len*.12,w*.8,-len/2,0);c.fillStyle=cols[i%cols.length];c.fill();c.strokeStyle='#f3e5ca88';c.lineWidth=.7;c.beginPath();c.moveTo(-len*.38,0);c.lineTo(len*.36,-w*.05);c.stroke();c.restore()}
 c.globalAlpha=1;c.strokeStyle='#e5d9c4';c.beginPath();c.moveTo(27,319);c.lineTo(573,319);c.stroke();c.fillStyle='#e5d9c4';c.textAlign='left';c.font='10px monospace';c.fillText(phase>.5?'PLATE 07 / INDEXED':'PLATE 07 / RADIAL',27,340);c.textAlign='right';c.fillText('BOTANICAL STUDIES',573,340);
});
FX("prismaTexto","labCanvas","Texto bajo un prisma","#8df0e8","prisma hexagonal cristal refraccion dispersion canales RGB tipografia poster web efecto animacion canvas ","Un prisma hexagonal refracta una palabra monumental y separa sus canales de color.","Traza un cristal facetado que flota ante la tipografía.~Desplaza copias cromáticas de las letras según su proximidad al prisma.~Anima reflejos y giro con el tiempo y el puntero.","Un cartel tipográfico para una exposición sobre óptica y color.",({c,t,x,y,ink,rect,sin,cos,PI,clamp})=>{
 rect(0,0,600,360,'#101522');const cx=315+sin(t*.48)*30+(x-300)*.07,cy=170+cos(t*.39)*18+(y-180)*.06;c.textAlign='center';c.font='900 102px Arial';c.fillStyle='#ff466b99';c.fillText('PRISM',300+7,195);c.fillStyle='#5df4e499';c.fillText('PRISM',293,195);c.fillStyle='#f4f3ee';c.fillText('PRISM',300,195);c.textAlign='left';
 c.save();c.translate(cx,cy);c.rotate(sin(t*.33)*.12);const pts=[];for(let i=0;i<6;i++){const a=i*PI/3+PI/6;pts.push([cos(a)*94,sin(a)*94])}c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();const g=c.createLinearGradient(-80,-80,80,80);g.addColorStop(0,'#b6ffff66');g.addColorStop(.48,'#d7eaff19');g.addColorStop(1,'#ffb7d255');c.fillStyle=g;c.fill();c.strokeStyle='#e9ffffcc';c.lineWidth=2;c.stroke();for(let i=0;i<6;i++){const p=pts[i];c.beginPath();c.moveTo(0,0);c.lineTo(p[0],p[1]);c.strokeStyle=i%2?'#c9ffff55':'#ffdf9d70';c.lineWidth=1;c.stroke()}c.restore();c.fillStyle=ink;c.font='600 11px monospace';c.fillText('LIGHT / TEXT / SPECTRUM',24,328);c.fillStyle='#e8ecf2';c.font='500 12px monospace';c.fillText('01—06',520,328);
});
FX("voronoiVivo","labCanvas","Vidrio celular","#c6ff58","voronoi mosaico celular movimiento organico iluminacion nítida generativo shaders voronoi refracción","Refracta una fotografía dentro de celdas que cambian de tamaño cerca del cursor.","Distribuye semillas sobre siete columnas con un pequeño desfase.~Recorta cada polígono por las mediatrices de las semillas vecinas.~Vuelve a dibujar la foto por celda con una traslación proporcional a la proximidad del gesto.","Transición de mosaico para un archivo de historia natural.",({c,t,x,y,photo,rnd,sin,cos,rect,note,print,exp,hypot,grad,cache})=>{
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
 });webFx.voronoiVivo.draw.artURL=webFx.voronoiVivo.asset="coleccion12.webp";
FX("luzVentana","labCanvas","Sombras de la tarde","#f2aa67","sombras animadas hojas rayos ventana arquitectura luz tarde iluminación sombra fotografía solar","Simula el cambio de luz de una ventana sobre una portada de interiores.","Usa una foto de pared con sombras suaves como base.~Proyecta una franja de luz con un degradado oblicuo y desplázala según el puntero.~Deja quieta la tipografía para que el titular siga legible.","Dirección de arte para un estudio de materiales naturales.",({c,photo,rect,grad,u,v,print,note,sin,t})=>{
  photo(1,0,0,600,360,1.09,.52*u,.44*v);const a=122*u+sin(t)*32;
  c.save();c.globalCompositeOperation='soft-light';rect(0,0,600,360,grad(a,0,420+a,145,'#291304','#fff6df','#fffdf0','#201702','#fff9e3'));c.restore();
  const k='#1d2218';note('COLECCIÓN  /  ACEITE DE OLIVA',28,28,k);print('Olea',29,204,118,k,'Georgia',400,'left',-.09);print('Cosecha de otoño',36,280,21,k,'Arial',500)
 });webFx.luzVentana.draw.artURL=webFx.luzVentana.asset="materia12.webp";
FX("telaViento","labCanvas","Tela al viento","#eddfc9","tela editorial cosida movimiento 3d malla tejido poster web efecto animacion canvas ","Un paño cosido ondula en perspectiva mientras una retícula acompaña cada pliegue.","Proyecta una malla ondulada con coordenadas dependientes del tiempo.~Dibuja primero el tejido y luego las costuras con luz lateral.~Inclina la tela hacia el puntero y compón gráfica editorial alrededor.","Portada de un dossier de diseño textil y materiales.",({c,t,x,y,ink,rect,sin,cos,PI,clamp})=>{
 rect(0,0,600,360,'#202528');const u=(x-300)/300,v=(y-180)/180;function p(a,b){const X=(a-.5)*390,Y=(b-.5)*226,Z=26*sin(a*7+t*1.4+b*3)+18*cos(b*7-t*.9+a*2);return [300+X+Z*.42+u*22*b,180+Y+Z+v*16*a]}
 c.save();c.translate(0,0);for(let j=0;j<19;j++){const b=j/18;c.beginPath();for(let i=0;i<=60;i++){const q=p(i/60,b);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.strokeStyle=j%3===0?'#f4e8d477':'#d5c5ad44';c.lineWidth=j%3===0?1.4:.7;c.stroke()}for(let i=0;i<31;i++){const a=i/30;c.beginPath();for(let j=0;j<=44;j++){const q=p(a,j/44);j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.strokeStyle=i%5===0?'#ffedda88':'#cabba333';c.lineWidth=i%5===0?1:.55;c.stroke()}c.restore();
 c.fillStyle='#f1e9dc';c.font='600 10px monospace';c.fillText('MATERIAL STUDY   /   08',24,29);c.font='500 32px Georgia';c.fillText('Soft structure',24,326);c.fillStyle=ink;c.fillRect(548,24,26,3);c.fillStyle='#ddd4c8';c.font='500 10px monospace';c.textAlign='right';c.fillText('WARP × WEFT',576,340);c.textAlign='left';
});