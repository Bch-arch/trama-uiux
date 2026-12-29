FX("helios","hero","Helios · Eclipse solar","#ff571b","revista editorial espacio negro sol estrella eclipse corona luz fuego astronomía web efecto animacion canvas landing page pagina sitio hero portada ","Enmarcar la cabecera de una revista con la luz que escapa por el borde de un eclipse.","Coloca el disco solar fuera del centro y reserva la izquierda para el nombre de la revista.~Superpón filamentos de distinta longitud y dibuja un segundo disco oscuro por delante.~Desplaza la sombra con el puntero y concentra el destello en el borde que queda al descubierto.","Una revista de astronomía abre el especial sobre la corona solar con un eclipse interactivo.",({c,t,u,v,pulse,ink,mini,T,PI,sin,cos,rnd,rect,line,dot,ring,label,grad,glow,stars,grain})=>{
  rect(0,0,600,360,'#080708');
  stars(100,'#ffead4',.001);
  const X=462+u*14,Y=194+v*12,R=135+12*pulse;
  glow(X,Y,275,ink,.58);
  c.save();c.translate(X,Y);
  c.globalCompositeOperation='lighter';
  for(let i=0;i<11;i++)ring(0,0,R,ink+'12',5+i*i*1.3);
  const n=mini?510:1120;
  c.lineCap='butt';
  for(let i=0;i<n;i++){
    const a=T*i/n+.038*t,s=sin(a),q=cos(a),f=(sin(a*13+t)+cos(a*4-.9*t)+sin(a*23+t*1.3))*.14+.55;
    const r=R-2+f*(7+64*rnd(i)**3),w=.19*sin(11*a+t);
    c.beginPath();c.moveTo((R-3)*q,(R-3)*s);
    c.quadraticCurveTo(r*q,r*s,(r+5)*cos(a+w*f*.4),(r+5)*sin(a+w*f*.4));
    c.lineWidth=.35+rnd(i+41)*1.7;c.strokeStyle=ink+'35';c.stroke()
  }
  for(let i=0;i<86;i++){
    const a=i*2.4+.075*t,h=5+23*rnd(i)*(.65+.35*sin(t*1.9+i)),w=6+18*rnd(i+90);
    c.save();c.rotate(a);c.beginPath();c.moveTo(R-2,-w);c.bezierCurveTo(R+h*1.3,-w,R+h,-w+h,R-3,w*.3);
    c.lineWidth=.86;c.strokeStyle=ink+'9b';c.stroke();c.restore()
  }
  dot(0,0,R+1,ink);ring(0,0,R,'#ffe3b7',2.4);
  c.restore();
  const A=X+14+10*u+sin(.61*t)*8+59*pulse,B=Y+6-13*v+9*cos(.8*t);
  dot(A,B,R+4,grad(A-R,B-R,A+R,B+R,'#2c1511','#0c0808','#070609','#050509'));
  ring(A,B,R+4,ink+'77',.8);
  const a=PI+.46+.48*sin(t*.7)-v*.48,F=X+R*cos(a),G=Y+R*sin(a);
  c.save();c.globalCompositeOperation='lighter';
  glow(F,G,80,ink,.79);glow(F,G,31,'#ffa339');glow(F,G,13,'#fffbe0');
  rect(F-120,G,240,.7,grad(F-120,0,F+120,0,'#ffd59700','#fff6c9','#ffd59700'));
  c.restore();grain(1450);
  const paper='#fff8ed';
  for(let i=0;i<16;i++){
    const a=T*i/16+t*.13;
    line(39+5*cos(a),34+5*sin(a),39+11*cos(a),34+11*sin(a),paper,1.35)
  }
  label('OBSERVATORIO SOLAR',60,35,10,paper,'Arial',700,'left');
  label('VOL. 07    /    ASTROFÍSICA',570,35,10,paper,'monospace',400,'right');
  c.save();c.font='normal 143px Georgia, "Times New Roman", serif';c.letterSpacing='-8px';c.fillStyle=paper;
  c.textAlign='left';c.textBaseline='alphabetic';c.translate(22,225+24*pulse);c.scale(326/c.measureText('Helios').width,1);c.fillText('Helios',0,0);c.restore();
  label('Anatomía de un eclipse',32,259,18,paper,'Georgia',400,'left');
  line(32,307,209,307,'#ffffff66',.7);
  label('01    /    LA CORONA',32,325,10,paper,'monospace',400,'left');
  label('Hα   656,3 nm',569,325,11,paper,'monospace',400,'right');
});
FX("fugaClub","hero","Fuga · Club de carrera","#d4ff37","atletismo deporte velocidad carrera deportista barrido entrenamiento cinético web efecto animacion canvas landing page pagina sitio hero portada ","Anuncia una carrera urbana con una estela fotográfica que responde al puntero.","Enmarca el perfil de la atleta a la derecha. Usa un degradado para separar el título.~Recorta unas franjas de la misma toma y desplázalas con la velocidad del barrido.~Adelanta la palabra principal, deja fija la fecha y dibuja una pista de progreso.","Un club presenta su prueba nocturna de diez kilómetros.",({c,t,u,v,pulse,cache,ink,sin,cos,rect,label,grad,line,rnd,fract,PI})=>{
   const f=cache.image;if(!f)return;const w=f.width/3,h=f.height/3,shift=11*u-16*pulse;
   c.drawImage(f,4,4,w-8,h-8,-24+shift,-33+v*7,650,433);
   for(let i=0;i<13;i++){const y=35+rnd(i)*299,l=rnd(123+i),d=fract(t*.86+l),a=337-d*420;
    c.save();c.globalAlpha=.37*Math.sin(PI*d);c.beginPath();c.rect(a,y,60+l*210,2+(i%3)*6);c.clip();c.drawImage(f,4,4,w-8,h-8,-32+shift-98*d,-33+v*7,650,433);c.restore()}
   rect(0,0,600,360,grad(0,0,450,40,'#000b','#0003','#0000'));rect(0,0,600,360,grad(0,220,0,363,'#0000','#0009'));
   label('FUGA®    /    CLUB DE CARRERA',24,27,12,'white','Arial',700,'left');label('BUE     10 KM',574,27,13,ink,'monospace',600,'right');
   c.save();c.transform(.89,0,-.17,1,32+u*11,189);c.letterSpacing='-9px';label('FUGA',0,0,143,ink,'Arial',1000,'left');c.restore();
   label('SERIE NOCTURNA',24,311,16,'white','Arial',700,'left');label('INSCRIPCIONES  ↗',576,311,14,'white','Arial',600,'right');line(25,334,575,334,'#ffffff6e',1);line(25,334,26+548*(.5-.5*cos(t*1.51)),334,ink,3)
 });webFx.fugaClub.draw.artURL=webFx.fugaClub.asset="editorial11.webp";
FX("pomeloSoda","hero","Pomelo · Soda artesanal","#fff5cc","bebida naranja destellos burbuja macro gotas lata web efecto animacion canvas landing page pagina sitio hero portada ","Realza las gotas de una lata fría con refracciones en movimiento.","Enmarca el envase en el lado derecho y termina la fotografía con un degradado lateral.~Distribuye gotas de diferentes tamaños con una semilla estable.~Haz que cada burbuja ascienda en su propio ciclo y refleje un punto de luz al pasar.","Una marca de bebidas presenta una soda de cítricos con un titular de dos líneas.",({c,t,u,v,pulse,cache,ink,sin,cos,rect,grad,label,dot,ring,PI,T,rnd,fract})=>{
  const f=cache.image;if(!f)return;const w=f.width/3,h=f.height/3;
  rect(0,0,600,360,'#a3240c');c.drawImage(f,2*w+3,2*h+3,w-6,h-6,132+8*u,-13+7*v,573,382);rect(90,0,250,360,grad(108,0,336,0,'#a3240c','#a3240ce8','#a3240c00'));
  for(let i=0;i<33;i++){let x=242+rnd(i)*357+sin(i+t)*8,y=390-fract(t*(.095+rnd(i+73)*.15)+rnd(i+56))*427,r=1.5+rnd(i+43)**3*(9+5*pulse);ring(x,y,r,'#ffe9cb60',.8);ring(x,y,r*.8,'#fff2daab',1.1,PI,PI*1.43);dot(x+r*.4,y+r*.54,r*.17,'#ffe6bd8c')}
  label('SODA DE AUTOR     /     Nº 03',25,31,11,ink,'monospace',500,'left');c.save();c.letterSpacing='-6px';label('Pomelo',18,162+v*6,94,ink,'Georgia',500,'left');c.restore();
  label('Cítrico y ligero.',26,228,21,ink,'Georgia',400,'left');label('330 ML    —    CON GAS',26,328,12,ink,'monospace',500,'left');ring(552,315,21,ink,1);label('↗',552,315,23,ink)
 });webFx.pomeloSoda.draw.artURL=webFx.pomeloSoda.asset="producto11.webp";
FX("derivaMar","hero","A la deriva · Vida marina","#53e4ff","océano azul medusa acuario mar bioluminiscencia submarino naturaleza documental tentáculos web efecto animacion canvas landing page pagina sitio hero portada ","Acompañar el título de un documental con la pulsación y el movimiento de una medusa.","Filtra la luz de la superficie en haces y reparte partículas en el agua.~Dibuja una campana translúcida con nervaduras que se comprimen al mismo ritmo.~Retrasa la oscilación hacia la punta de cada tentáculo y orienta el cuerpo con el puntero.","La portada de una serie de biología marina permite observar una medusa en la zona crepuscular.",({c,t,u,v,pulse,ink,mini,T,PI,sin,cos,rnd,rect,curve,label,grad,glow,line,dot,ring,fract})=>{
  rect(0,0,600,360,grad(0,0,80,360,'#083c55','#052039','#020b22','#01061b'));
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<14;i++){
    const a=160+rnd(i)*580+18*cos(.62*t+i);
    c.beginPath();c.moveTo(a,-4);c.lineTo(a-218,341);c.lineTo(a-124,341);c.lineTo(a+13,-4);c.fillStyle=grad(0,0,0,341,ink+'0b',ink+'00');c.fill()
  }
  for(let i=0;i<140;i++){
    const a=600*rnd(i)+7*sin(t*.8+i),b=360*fract(rnd(300+i)-t*rnd(100+i)*.053);
    dot(a,b,.35+1.4*rnd(i+18),ink+'62')
  }
  const k=t*2.24,h=sin(k),w=106+9*h-20*pulse;
  c.translate(406+u*36,158+18*v+10*cos(k)-31*pulse);c.rotate(.22+.13*cos(.94*t)+u*.34);
  glow(0,-29,176,ink,.27);
  for(let i=0;i<39;i++){
    const a=(rnd(i)-.5)*w*1.6,L=115+165*rnd(i+99),p=i*.47;
    curve(mini?39:69,f=>[a*(1-f*.37)+f*(19*sin(f*7-t*2+p)+23*cos(f*5-t))+6*sin(p+f*13-k),-9+f*L],i%4?ink+'93':'#ecd5ffab',i%5?.69:1.45)
  }
  for(let i=0;i<8;i++){
    const a=(i-3.5)*9;
    for(let j=0;j<5;j++){
      curve(mini?35:74,f=>[a+f*27*sin(f*6-t*1.57+i*.78)+(6+j*1.8)*cos(33*f+i*4-k),-16+f*(178+38*sin(i))],i%3?'#b2d7fa28':'#ffa2fc40',j*.53+.5)
    }
  }
  const top=104-h*12+22*pulse;
  c.beginPath();c.ellipse(0,0,w,top,0,PI,T);c.ellipse(0,0,w,21,0,0,PI);
  c.fillStyle=grad(0,-top,0,21,ink+'c5',ink+'2d',ink+'11','#fc9aff5e');c.fill();c.lineWidth=1.6;c.strokeStyle=ink;c.stroke();
  for(let i=0;i<33;i++){
    const a=i*T/33+t*.12;
    curve(25,f=>[w*cos(a)*sin(f*PI/2),-top*cos(f*PI/2)+21*sin(a)*f+2*sin(f*8+a*2+k)],ink+'67',.72)
  }
  for(let j=0;j<7;j++)curve(166,f=>[w*cos(T*f),(21-1.4*j)*sin(T*f)+3*cos(24*T*f+k)+j],j===0?'#e2ffff':ink+'60',1.15);
  for(let i=0;i<86;i++){
    const f=1.48*rnd(i),a=i*2.39+t*.12;
    dot(w*cos(a)*sin(f),-top*cos(f)+21*sin(a)*sin(f),.54+1.1*rnd(i+6),'#d0fbff95')
  }
  c.restore();
  const white='#e9ffff';
  for(let j=0;j<3;j++)curve(16,f=>[30+24*f,30+5*j+2*sin(T*f+t)],white,1.7);
  label('OCÉANO   /   SERIES',65,35,10,white,'Arial',700,'left');
  label('CAP.  03',570,35,10,white,'monospace',400,'right');
  c.save();c.fillStyle=white;c.textAlign='left';c.letterSpacing='-4px';c.font='78px Georgia,serif';c.fillText('A la',34,143);
  c.font='italic 91px Georgia,serif';c.fillText('deriva',30,211);c.restore();
  label('La luz de las profundidades',35,273,14,white,'Arial',400,'left');
  const depth=Math.floor(250+v*26+11*sin(t*.5));
  label(depth+' m',33,326,12,white,'monospace',400,'left');
  for(let i=0;i<21;i++)line(568-(i%5?5:13),90+i*10,568,90+i*10,'#edfcff88',.7);
  line(550,190+v*55,571,190+v*55,white,2)
});
FX("patioObra","hero","Patio · Espacio y luz","#fff6e5","arquitectura estudio inmueble vivienda obra fachada perspectiva plano web efecto animacion canvas landing page pagina sitio hero portada ","Superpón las cotas de una vivienda a una foto panorámica de la obra terminada.","Coloca la línea de cubierta y el límite de la piscina en coordenadas relativas a la imagen.~Dibuja cada segmento desde su origen y escalona la entrada de las medidas.~Transforma la fotografía y los trazos dentro del mismo sistema de coordenadas al mover el puntero.","Un estudio de arquitectura presenta una casa en pendiente, con una lectura técnica de la fachada.",({c,t,cache,u,v,ink,cos,smooth,label,rect,grad,line,dot})=>{
  const f=cache.image;if(!f)return;const w=f.width/3,h=f.height/3,q=.5-.5*cos(t*1.3);
  c.save();c.translate(-8+7*u,-30+6*v);c.drawImage(f,w+4,2*h+4,w-8,h-8,0,0,618,412);
  const edge=(x,y,X,Y,z)=>{line(x,y,x+(X-x)*z,y+(Y-y)*z,ink,1.1);dot(x,y,2.6,ink);dot(x+(X-x)*z,y+(Y-y)*z,2.1,ink)};
  edge(133,143,495,38,smooth(q*1.42));edge(137,170,456,164,smooth(q*1.4-.21));edge(296,219,598,236,smooth(q*1.6-.57));
  c.globalAlpha=smooth(q*2-.9);rect(266,73,81,24,'#24251fd9');label('12,45 m',306,85,12,ink,'monospace',400);c.restore();
  rect(0,0,600,360,grad(0,130,0,360,'#17110d00','#130e0bc5'));label('PATIO   /   ARQUITECTURA',24,29,12,'#28201b','Arial',700,'left');label('04　 /　 12',575,29,13,'#fff','monospace',600,'right');
  c.save();c.letterSpacing='-5px';label('Casa del Aire',20,276+6*q,67,ink,'Georgia',400,'left');c.restore();label('SIERRA NORTE　 /　 315 M²',25,332,11,ink,'monospace',400,'left');label('VER PROYECTO　↗',574,332,12,ink,'Arial',600,'right')
 });webFx.patioObra.draw.artURL=webFx.patioObra.asset="producto11.webp";
FX("ladoBDiscos","hero","Lado B · Aguja y surco","#ffb37e","sello discográfico audio música giro vinilo tocadiscos portada web efecto animacion canvas landing page pagina sitio hero portada ","Gira la etiqueta del disco mientras la aguja y la base del tocadiscos permanecen fijas.","Centra la rotación sobre el eje del plato.~Recorta el círculo de papel del vinilo y vuelve a dibujarlo al ángulo actual con una inscripción radial.~Mantén fija la aguja y visualiza la posición del disco como un arco.","Un sello de música muestra la edición en vinilo de un nuevo álbum.",({c,t,u,v,cache,ink,rect,label,grad,dot,ring,T,sin,PI})=>{
  const f=cache.image;if(!f)return;const w=f.width/3,h=f.height/3,a=t*1.53+u*.48,x=382,y=180;
  rect(0,0,600,360,'#120f0f');c.drawImage(f,3,h*2+3,w-6,h-6,119,-10,590,393);rect(104,0,196,360,grad(112,0,285,0,'#120f0f','#120f0feb','#120f0f00'));
  c.save();c.translate(x,y);c.rotate(a);dot(0,0,60,'#f6dfb8');const str='LADO B  •  33 RPM   •  VOL. 04  •  ';for(let i=0;i<str.length;i++){label(str[i],0,-47,10,'#28150b','monospace',700);c.rotate(T/str.length)}dot(0,0,6,'#24201e');dot(-1,-1,2,'#a8a8ab');label('B',0,21,20,'#28150b','Georgia',700);c.restore();
  ring(x,y,70,'#fff4',1);ring(x,y,70,ink,2,0,a%T);
  label('PRENSA INDEPENDIENTE',26,30,11,ink,'monospace',500,'left');label('Lado',21,124,75,'#fff1d9','Georgia',400,'left');label('B',24,194,80,'#fff1d9','Georgia',400,'left');
  for(let i=0;i<21;i++){let dh=4+23*(.5+.5*sin(i*.6+t*3))*Math.abs(sin(i*9+t*2));rect(27+i*7,270-dh/2,4,dh,ink)}label('A1　/　ÚLTIMA LUZ',27,327,12,'white','monospace',500,'left')
 });webFx.ladoBDiscos.draw.artURL=webFx.ladoBDiscos.asset="producto11.webp";
FX("tintaTipo","hero","Tinta · Lupa tipográfica","#2441ef","fundición tipográfica serif tipos de letra tipografía diseño lupa máscara contraste caligrafía web efecto animacion canvas landing page pagina sitio hero portada ","Comparar dos dibujos de la misma letra desplazando una lente por la portada de una fundición.","Encaja dos estilos de letra en la misma caja y conserva una línea base común.~Recorta el segundo dibujo dentro de un círculo que sigue al puntero.~Marca los extremos de la lente con puntos de control y aumenta su diámetro al pulsar.","Una fundición presenta las versiones con y sin remates de su familia de letras.",({c,t,x,y,v,ink,pulse,T,sin,cos,rect,line,dot,ring,label,grain})=>{
  const bg='#faf9ef',black='#171716',X=122+x*.594,Y=100+y*.44,R=102+6*sin(t*1.7)+80*pulse;
  rect(0,0,600,360,bg);
  for(let j=0;j<4;j++)line(23,[56,131,263,305][j],577,[56,131,263,305][j],ink+'60',.7);
  function type(inside){
    c.save();c.font=inside?'italic bold 292px Georgia, "Times New Roman", serif':'900 286px Inter, Arial, sans-serif';
    c.fillStyle=inside?bg:black;c.letterSpacing=inside?'-20px':'-26px';c.textAlign='left';c.textBaseline='alphabetic';
    const m=c.measureText('Aa'),a=m.actualBoundingBoxLeft||0,b=m.actualBoundingBoxRight||m.width,h=m.actualBoundingBoxAscent||205;
    c.translate(95,263);c.scale(409/(a+b),193/h);c.fillText('Aa',a,0);c.restore()
  }
  type(false);
  c.save();c.beginPath();c.arc(X,Y,R,0,T);c.clip();rect(0,0,600,360,ink);
  for(let j=0;j<4;j++)line(0,[56,131,263,305][j],600,[56,131,263,305][j],bg+'6b',.7);
  type(true);c.restore();
  ring(X,Y,R+4,ink,1.2);
  c.save();c.translate(X,Y);c.rotate(.21*sin(t*.5)+v*.22);
  for(let i=0;i<4;i++){
    c.rotate(T/4);const a=R+4;line(-39,a,39,a,ink,1);dot(-39,a,2.6,ink);dot(39,a,2.6,ink);
    rect(-4,a-4,8,8,ink);rect(-2.6,a-2.6,5.2,5.2,bg)
  }
  c.restore();
  rect(23,19,23,23,ink);label('T',34,32,20,bg,'Georgia',700);
  label('Tinta',56,31,21,black,'Arial',900,'left');
  label('FUNDICIÓN TIPOGRÁFICA',575,32,11,black,'monospace',700,'right');
  label('01    GROTESCA',24,329,11,black,'monospace',700,'left');
  label('02    CURSIVA',576,329,11,black,'monospace',700,'right');
  label('U+0041    /    U+0061',300,329,10,black,'monospace',400);grain(600)
});
FX("nidoSelva","hero","Nido · Observatorio tropical","#ffc751","aves bosque selva tucán naturaleza cámara safari observación visor foco web efecto animacion canvas landing page pagina sitio hero portada ","Usa una retícula de enfoque que sigue el ojo del ave y permite explorar su plumaje.","Alinea el punto de enfoque con la mirada del tucán.~Anima las cuatro esquinas de la retícula para simular la adquisición del foco.~Acerca la toma desde el punto de interés. Al pulsar, amplía el detalle sin mover la navegación.","Una guía de campo digital identifica a las aves por los rasgos de la cabeza.",({c,t,cache,u,v,pulse,ink,sin,cos,label,rect,line,grad,ring})=>{
  const f=cache.image;if(!f)return;const w=f.width/3,h=f.height/3,px=454+u*19,py=77+v*16,k=1.04+(.5+.5*cos(t*1.1))*.14+pulse*.22,a=26+12*(1+sin(t*2.2))+u*5;
  c.save();c.translate(px,py);c.scale(k,k);c.drawImage(f,w+3,3,w-6,h-6,-459,-97,605,404);c.restore();
  rect(0,0,600,360,grad(0,0,360,0,'#001407e8','#00140700'));
  for(let dx of [-1,1])for(let dy of [-1,1]){line(px+dx*a,py+dy*a,px+dx*(a-12),py+dy*a,ink,1.5);line(px+dx*a,py+dy*a,px+dx*a,py+dy*(a-12),ink,1.5)}
  label('AVES DEL TRÓPICO',28,33,12,ink,'monospace',700,'left');c.save();c.letterSpacing='-7px';label('Nido',20,192,110,'#ffffed','Georgia',400,'left');c.restore();label('Ramphastos toco',29,255,20,'#ffffed','Georgia',400,'left');label('GUÍA DE CAMPO  /  014',28,328,12,'#fff','monospace',400,'left');ring(550,311,20,'#fff9');label('↗',550,311,19,ink)
 });webFx.nidoSelva.draw.artURL=webFx.nidoSelva.asset="editorial11.webp";