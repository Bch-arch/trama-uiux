
FX('dadosTres','labCanvas','Volúmenes en estudio','#3160ff','composición isométrica módulos materiales geometría arquitectura','Compone una muestra espacial de volúmenes facetados que se separan y vuelven a encajar en una lámina de materiales.','Proyecta planos con una inclinación constante.~Desplaza cada volumen en una trayectoria independiente y amortiguada.~Usa el cursor para cambiar el punto de vista y revela el nombre del acabado.', 'Una oficina de arquitectura presenta familias de materiales como una composición en movimiento.',
({c,rect,dot,t,u,v,ink,ring,sin,cos,PI,T,cache,label,line,clamp,pulse})=>{
 rect(0,0,600,360,'#edeae3');label('MATERIA / ESTUDIO 04',24,27,12,'#202329','monospace',600,'left');label('VOLUMEN Y LUZ',576,27,12,'#202329','monospace',500,'right');
 c.strokeStyle='#c9c4b9';c.lineWidth=1;for(let i=0;i<7;i++){line(40,84+i*34,560,84+i*34,'#c9c4b9',1)}
 const mats=['#202b34','#546b75','#c96d4a','#e4c89a','#82928a','#b7b5ae','#d9d4c9'];
 for(let n=0;n<7;n++){
  const phase=t*.52+n*2.399, spread=25+((n%3)*24)+pulse*12;
  const cx=300+cos(phase)*spread+u*15,cy=180+sin(phase)*spread*.42+v*10;
  const s=31+(n%3)*4,tilt=.13*sin(t*.7+n);
  c.save();c.translate(cx,cy);c.rotate(tilt);
  c.globalAlpha=.12; c.fillStyle='#17191d';c.beginPath();c.ellipse(4,s*1.25,s*1.2,s*.35,0,0,T);c.fill();c.globalAlpha=1;
  const face=(pts,col)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#f4eee4';c.lineWidth=1;c.stroke()};
  face([[-s,-s*.45],[0,-s],[s,-s*.45],[0,0]],mats[n]);face([[-s,-s*.45],[0,0],[0,s],[ -s,s*.54]],mats[(n+2)%7]);face([[0,0],[s,-s*.45],[s,s*.54],[0,s]],mats[(n+4)%7]);
  c.restore();
 }
 c.strokeStyle='#252a2d';c.lineWidth=1;c.beginPath();c.moveTo(28,307);c.lineTo(572,307);c.stroke();label('BASALTO / ROBLE / ALUMINIO',28,331,11,'#343a3c','monospace',500,'left');label('SERIE 07　·　2025',572,331,11,ink,'monospace',500,'right');
});
FX('tornoBarro','labCanvas','Torno de cerámica','#df7549','spline pottery jarrón arcilla modelado 3d taller torno','Moldea una pieza mientras gira en el torno. El perfil responde a la altura y presión de tu gesto.','Describe el radio de la pieza en cada altura.~Desplaza una depresión local siguiendo el puntero.~Proyecta vetas de esmalte y conserva la boca elíptica.','En un catálogo artesanal, enseña cómo cambia el volumen de una pieza antes del acabado.',
({c,rect,t,x,y,ink,u,v,PI,T,cos,sin,pow,exp,grad,max,min,label,line,cache,pressed,pulse})=>{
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
FX('corteEolico','labCanvas','Turbina por dentro','#00dcff','spline wind turbine energía despiece detalle mecánico aspas','La cubierta de una turbina se separa para revelar cómo conecta el rotor con el generador.','Mantén las aspas ancladas al eje.~Desplaza la cubierta en altura sin parar el giro.~Acerca las piezas de transmisión y revela sus nombres.','Convierte un esquema industrial en una explicación interactiva del flujo de energía.',
({c,t,u,v,ink,sin,cos,PI,T,rect,grad,dot,ring,label,line,smooth,clamp,pulse})=>{
 rect(0,0,600,360,grad(0,0,0,360,'#142540','#263d58','#577083'));
 const open=clamp((.55+.68*sin(t*1.3)+u*.31)+pulse),cx=202+u*9,cy=185+v*12;
 for(let i=0;i<600;i+=27)for(let j=0;j<360;j+=27)dot(i,j,.7,'#fff3');
 label('EÓLICA  /  01',24,23,13,'#d3edff','monospace',600,'left');label('× '+Math.round((1+u*.25)*12)+' rpm',577,23,13,ink,'monospace',500,'right');
 const metal=grad(305,0,359,0,'#52687e','#e5f3ff','#728398','#344760');
 rect(311,cy+18,43,220,metal);rect(299,cy+24,67,27,'#8a9bb3',5);
 rect(cx,cy-9,251,18,grad(0,cy-9,0,cy+9,'#668294','#e5eeff','#293950'),5);
 for(let j=0;j<3;j++){
  const bx=282+65*j+open*j*11,r=26+j*3;
  const top=cy-r;
  rect(bx,top,41,r*2,grad(0,top,0,top+2*r,'#859ab7','#fff','#4f617b','#1d263d'),9);
  for(let i=0;i<7;i++)line(bx+6+i*5,top+5,bx+6+i*5,top+2*r-5,'#2037589c',1.6);
  c.save();c.translate(bx+1,cy);c.scale(.54,1);dot(0,0,r,'#142540');ring(0,0,r-1,'#98afc4',3);
  for(let i=0;i<10;i++){const a=t*(j===0?1.85:4)+i*T/10;line(0,0,cos(a)*r*.86,sin(a)*r*.86,j===2?ink:'#91afc9',4)}
  dot(0,0,8,'#eef4ff');c.restore()
 }
 c.save();c.translate(0,-open*84);
 rect(cx+23,cy-46,260,86,grad(0,cy-46,0,cy+40,'#fff','#c9e1f1','#8297b1'),22);
 rect(cx+29,cy+11,245,5,ink);label('AERO  /  08',cx+250,cy-10,15,'#152946','Arial',700,'right');c.restore();
 c.save();c.translate(cx,cy);c.scale(.76,1);c.rotate(t*1.85);
 for(let i=0;i<3;i++){c.rotate(T/3);c.beginPath();c.moveTo(-9,0);c.bezierCurveTo(-23,-62,-7,-92,12,-164);c.quadraticCurveTo(21,-155,12,-60);c.lineTo(7,0);c.closePath();c.fillStyle=grad(-16,0,12,-130,'#637b9a','#f1f9ff','#adc4d9');c.fill()}
 c.restore();dot(cx,cy,22,'#9fb5c8');dot(cx-6,cy-3,17,'#e9f3fa');dot(cx-11,cy-3,7,ink);
 c.globalAlpha=open;line(455,cy+9,495,cy+63,ink,1);line(495,cy+63,560,cy+63,ink,1);label('Generador',560,cy+80,15,'#eefafa','Arial',500,'right');
});


FX('umbralAutor','labCanvas','Mantener para entrar','#c2fe5c','inmersivo hold revelado kpr pulsación portal mapa cielo','Mantén pulsado para abrir un paisaje detrás de una superficie de luz. Al soltar, el mundo vuelve a cerrarse.','Reserva un fotograma con el paisaje y otro con la portada.~Vincula la apertura y el indicador al mismo progreso.~Invierte la transición al soltar e incluye una vía con teclado.','Una experiencia de marca deja que el visitante decida si quiere entrar en la historia.',
({c,t,x,y,ink,cache,pressed,dt,pulse,clamp,exp,label,dot,ring,rect,cos,sin,PI,T,grad,rnd})=>{
 const image=cache.image;
 rect(0,0,600,360,'#0c101b');
 if(!image?.naturalWidth)return;
 if(pressed)cache.wait=t+1.4;
 const goal=pressed?1:t<cache.wait?0:(.5+.5*sin(t*1.16-1.11))**2;
 const r=cache.r??.2;
 cache.r=r+(goal-r)*(1-exp(-dt*(pressed?2.5:4.3)));
 const a=cache.r,cx=300+(x-300)*.22,cy=172+(y-180)*.23;
 c.fillStyle='#bcc6da';for(let i=1;i<85;i++){c.globalAlpha=.25+.23*sin(i+t);c.fillRect(600*rnd(i),360*rnd(i+42),1.6,1.6)}c.globalAlpha=1;
 label('Órbita',300,175,117,'#f1efe5','Georgia',400);
 const radius=44+a*339;
 c.save();c.beginPath();for(let j=0;j<=98;j++){let q=j*T/98,R=radius+(4+6*(1-a))*sin(q*5+3*t)+3*sin(3*q+t);c.lineTo(cx+R*cos(q),cy+R*sin(q))}c.closePath();c.strokeStyle=ink;c.lineWidth=2;c.stroke();c.clip();
 const s=1.15-a*.15;
 c.drawImage(image,4,3,image.width/3-8,image.height/3-6,300-300*s,180-200*s,600*s,400*s);
 rect(0,0,600,360,grad(0,110,0,360,'#0e172000','#0e1220ce'));c.globalAlpha=clamp((a-.57)*4);
 label('El otro lado',300,174,70,'#f7f5f2','Georgia',400);c.restore();
 const txt=pressed?'Suelta para salir':'Mantén para entrar';
 rect(197,294,206,42,'#0a0c12dc',24);ring(222,315,9,'#ffffff44',2);ring(222,315,9,ink,2,-PI/2,T*a-PI/2);label(txt,316,315,15,'#fff','Arial',600)
});
FX('espejoAutor','labCanvas','Archivo en espejo','#ffb280','archivo doble espejo reflejo eje transferencias memoria personajes dual mirror','Dos mitades enfrentadas comparten un eje que viaja con el cursor. La separación descubre los datos de la imagen.','Elige una foto con una silueta clara.~Invierte un lado con una escala negativa sobre el mismo punto de anclaje.~Desplaza el eje con inercia y mantén fijos los textos del archivo.','Una revista de fotografía contrasta el encuadre real con su versión simétrica.',
({c,t,x,y,ink,cache,label,dot,rect,line,cos,sin,grad})=>{
 rect(0,0,600,360,'#111');const im=cache.image;if(!im?.naturalWidth)return;
 const mid=300+118*sin(t*.86)+(x-300)*.21;
 for(const side of [1,-1]){
   c.save();c.translate(mid,0);c.scale(side,1);c.beginPath();c.rect(0,0,610,360);c.clip();
   c.drawImage(im,2*im.width/3+4,5,im.width/3-8,im.height/3-10,-130+109*sin(t*.72),-86+y*.12,765,510);c.restore()
 }
 rect(0,0,600,360,grad(0,160,0,360,'#0000','#0d0915ca'));line(mid,17,mid,341,'#fff7',1);dot(mid,180,5,ink);
 label('Doble',24,300,66,'#faf7f5','Georgia',400,'left');label('01    /    08',574,309,16,ink,'monospace',500,'right');label('ARCHIVO    —    ÓPTICA',23,28,13,'white','monospace',600,'left')
});

