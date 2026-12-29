'use strict';
// Diagramas ilustrativos. Todos los puntos de las demostraciones se simulan localmente.
{
const map=(id,title,terms,goal,steps,example,draw)=>FX('map'+id,'mapFx',title,'#92d4fc','mapa ubicación ruta geografía '+terms,goal,steps,example,draw);
map('World','Rutas del mundo','globo terráqueo esfera viajes vuelos 3d','Gira un globo de puntos y conecta regiones con arcos elevados.','Guarda los vértices de los continentes en coordenadas geográficas.~Muestrea la superficie y proyecta sobre una esfera solo el lado visible.~Eleva la ruta por encima del horizonte y desplaza una luz a lo largo del arco.','La portada de una agencia sugiere la extensión internacional de su red.',({c,t,u,v,pulse,ink,cache,mini,sin,cos,PI,dot,ring,glow,stars,rect,grad,rot,mix,fract})=>{
 rect(0,0,600,360,'#070c14');stars(46,'#b7cee5',.003);
 const r=141+9*pulse,turn=.15*t+.86+u*.73,tilt=-.26+v*.43;
 c.translate(300,180);glow(0,0,r+60,ink,.49);dot(0,0,r,grad(-60,-140,64,136,'#244b77','#101f32','#060c15'));ring(0,0,r,ink+'ad',1.2);
 if(!cache.land){
  const continents=[[[-168,62],[-149,71],[-126,70],[-107,75],[-91,70],[-84,60],[-73,64],[-53,52],[-82,25],[-97,23],[-83,8],[-103,16],[-124,41],[-129,54]],[[-82,10],[-69,12],[-54,4],[-36,-6],[-46,-26],[-69,-55],[-74,-47],[-72,-22],[-82,-7]],[[-73,81],[-32,83],[-22,73],[-44,59],[-54,67]],[[-17,17],[-11,32],[11,37],[35,31],[44,13],[51,11],[41,-8],[33,-25],[19,-36],[12,-30],[7,-5],[-12,4]],[[-10,37],[-5,48],[7,54],[23,71],[52,67],[84,75],[135,70],[175,63],[139,52],[120,28],[111,11],[100,20],[82,8],[73,22],[51,15],[33,38],[29,44],[20,39],[12,47]],[[112,-23],[134,-12],[149,-18],[153,-32],[137,-39],[114,-34]]];
  cache.land=[];
  for(let lat=-57;lat<80;lat+=cache.lite?4.5:mini?3.5:2.45)for(let lon=-175;lon<174;lon+=(cache.lite?4.5:mini?3.5:2.45)/cos(lat*PI/180)){
   if(continents.some(poly=>{let flag=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){let [a,b]=poly[i],[d,e]=poly[j];if((b>lat)!=(e>lat)&&lon<(d-a)*(lat-b)/(e-b)+a)flag=!flag}return flag})){
    let a=lon*PI/180,b=lat*PI/180;cache.land.push([sin(a)*cos(b),-sin(b),cos(a)*cos(b)])
   }
  }
 }
 for(const p of cache.land){const [x,y,z]=rot(...p,-turn,tilt);if(z>.02){c.globalAlpha=.25+.74*z;rect(x*r-1.4,y*r-1.4,mini?3.5:2.7,mini?3.5:2.7,ink)}}
 c.globalAlpha=1;
 for(let j=0;j<4;j++){
  const point=k=>{let a=k*(1.42+j*.08)-.78+j*.12+sin(turn)*.22,b=-.43+j*.24-.41*sin(k*PI)+tilt*.4;let R=r*(1+.34*sin(k*PI));return [R*sin(a)*cos(b),R*sin(b)]};
  c.beginPath();for(let i=0;i<=35;i++)c.lineTo(...point(i/35));c.strokeStyle='#e1efffb5';c.lineWidth=1.35;c.stroke();const p=point(fract(t*.39+j*.32));dot(...p,3.8,'#fff');glow(...p,14,ink,.95);dot(...point(0),3.5,ink);dot(...point(1),3.5,ink)
 }
});
map('Road','Ruta puerta a puerta','gps trayecto entrega recorrido','Identifica qué parte del trayecto ya se completó sin borrar la ruta pendiente.','Pinta la trama urbana en segundo plano.~Interpola la posición entre los cruces del itinerario.~Dibuja la parte completada con otro tono y centra un marcador visible.','La página de seguimiento sitúa al repartidor en un recorrido de ejemplo.',({c,t,u,v,rect,line,ring,dot,fract,sin,ink,mix,floor,grad,glow})=>{
 rect(0,0,600,360,'#121b20');c.translate(17*u,13*v);c.rotate(-.095);
 for(let i=-2;i<=12;i++)for(let j=-1;j<=8;j++)rect(i*55,j*48,49,42,(i+j)%9?'#24313a':'#1e473c',5);
 const pts=[[82,315],[82,191],[218,191],[218,93],[327,93],[327,238],[491,238],[491,137]],f=fract(t/8)*7,a=floor(f),p=pts[a].map((val,j)=>mix(val,pts[a+1][j],f-a));
 for(let j=0;j<7;j++)line(...pts[j],...pts[j+1],'#65747e',8);
 for(let j=0;j<=a;j++)line(...pts[j],...j===a?p:pts[j+1],ink,8);
 dot(...pts[7],12,'white');dot(...pts[7],6,'#252c36');glow(...p,43,ink,.88);ring(...p,19+4*sin(4*t),ink);dot(...p,12,'white');dot(...p,8,'#247aff')
});
map('Rail','Líneas de metro','metro transporte público viaje estación','Distingue los transbordos y la dirección del viaje en una red de transporte.','Limita los tramos a giros de 45 grados.~Dibuja primero las líneas y marca después las estaciones comunes.~Desliza un indicador por los tramos para comunicar el sentido del viaje.','Una guía cultural enseña las conexiones para llegar a un festival.',({t,u,v,rect,line,ring,dot,fract,mix,floor,ink,label,c})=>{
 rect(0,0,600,360,'#f1ede5');c.translate(u*18,v*16);
 const routes=[[[37,91],[142,91],[214,163],[311,163],[408,163],[491,246],[561,246]],[[92,298],[142,248],[214,248],[311,151],[311,86],[366,31]],[[408,37],[408,163],[345,226],[221,226],[135,312]]];
 routes[1][3]=[311,163];routes[1][2]=[226,248];
 routes.forEach((r,j)=>{const k=['#ff6b3b','#1c3452',ink][j];for(let i=1;i<r.length;i++)line(...r[i-1],...r[i],k,12)});
 routes.forEach((r,j)=>{const x=fract(t*(.14+.05*j)+j*.28)*(r.length-1),i=floor(x),p=r[i].map((a,n)=>mix(a,r[i+1][n],x-i));for(const a of r){dot(...a,8,'#141922');dot(...a,5,'white')}dot(...p,12,'#151923');dot(...p,7,'#fff')});label('Centro',288,130,17,'#222');label('Sur',90,329,17,'#222');label('Estación',506,277,17,'#222')
});
map('Radar','Radar costero','radar sonar señales','Revela posiciones al pasar una línea de barrido por el mapa.','Centra las marcas de distancia y la escala angular.~Calcula el tiempo desde el último barrido de cada señal.~Reduce el brillo de cada eco hasta que vuelva a pasar el haz.','Una web de navegación recrea un mapa de embarcaciones ficticias.',({c,t,T,u,v,ink,cos,sin,rnd,fract,dot,ring,line,rect,glow})=>{
 rect(0,0,600,360,'#07171f');c.translate(300+u*65,180+v*33);for(let i=1;i<9;i++)ring(0,0,i*43,ink+'35');
 for(let i=0;i<36;i++){let a=i*T/36;line(0,0,366*cos(a),366*sin(a),ink+'1d')}
 for(let i=0;i<46;i++){const a=t*1.6-i*.017;c.globalAlpha=.04+(46-i)*.002;line(0,0,357*cos(a),357*sin(a),ink,4)}c.globalAlpha=1;line(0,0,350*cos(t*1.6),350*sin(t*1.6),ink,2);
 for(let i=0;i<24;i++){let a=i*37,r=33+212*rnd(100+i),p=fract((t*1.6-a)/T),X=cos(a)*r,Y=sin(a)*r;c.globalAlpha=.14+(1-p)**3*.86;dot(X,Y,3.7,'white');ring(X,Y,5+p*14,ink);glow(X,Y,22,ink,.64)}
});
map('Trail','Perfil de montaña','senderismo ruta altura desnivel trekking','Vincula un punto de una ruta con su altitud relativa.','Dibuja el perfil con una serie de muestras de altura.~Calcula la posición del marcador en la misma función que dibuja la ruta.~Sitúa la lectura a una altura constante y déjala seguir al puntero.','Una guía de excursiones explica cuándo se llega a la cima del recorrido.',({t,u,v,ink,sin,cos,label,curve,line,rect,grad,dot,ring,clamp,round,c})=>{
 rect(0,0,600,360,grad(0,0,0,320,'#b5d4dd','#fcdbb3'));dot(470,68,30,'#ffeedd');
 const h=(x,j=2)=>137+j*36+34*sin(x*.018+j)+52*cos(x*.011+2*j)+9*sin(x*.075)+4*sin(x*.133);
 for(let j=0;j<3;j++){c.beginPath();c.moveTo(0,366);for(let x=0;x<=600;x+=3)c.lineTo(x,h(x+j*v*4,j));c.lineTo(605,370);c.fillStyle=['#857f87','#655d6b','#2b2f43'][j];c.fill()}
 const x=clamp(300+180*sin(t*.74)+u*120,77,523),y=h(x+v*8);
 curve(150,k=>[600*k,h(600*k+v*8)],ink,3);line(x,y,x,303,'#ffffff9e',1);dot(x,y,8,'#fff');ring(x,y,16,ink,2);rect(x-55,283,110,41,'#131722',20);label(round(3370-y*3)+' m',x,304,19,'white')
});
map('Flow','Corrientes de viento','meteorología océano mar vectorial flechas','Representa el sentido y la intensidad de un campo de viento.','Define una cuadrícula de vectores con magnitud y dirección.~Cambia el ángulo y la longitud de cada trazo según su posición.~Usa un acento junto al puntero para revelar la corriente local.','Una web de navegación ilustra corrientes costeras antes de explicar su lectura.',({t,x,y,c,ink,mini,rect,line,grad,sin,cos,atan2,hypot,clamp,glow})=>{
 rect(0,0,600,360,grad(0,0,600,360,'#0e2634','#144467','#12162e'));glow(x,y,206,ink,.38);
 for(let i=11;i<600;i+=mini?21:15)for(let j=10;j<360;j+=mini?21:15){const r=hypot(i-x,j-y),a=atan2(j-y,i-x)+1.52+.62*cos(t+i*.02+j*.014),w=6+5*sin(.052*r-t*3),X=cos(a),Y=sin(a);line(i-w*X*.5,j-w*Y*.5,i+w*X,j+w*Y,r<114?'white':ink,1.5);line(i+w*X,j+w*Y,i+(w-4)*X+3*Y,j+(w-4)*Y-3*X,ink,1.6)}
});
const astro=(id,title,goal,steps,example,draw)=>FX('astro'+id,'astroFx',title,'#edc39a','universo astronomía planetas cosmos espacio estrellas '+title,goal,steps,example,draw);
astro('Rings','Gigante anillado','Muestra la profundidad de un planeta con anillos que pasan delante y detrás de la esfera.','Dibuja la mitad lejana de las bandas y reserva una división oscura.~Recorta las nubes dentro del planeta y aplícales una sombra radial.~Pinta después el frente del anillo e inclina la vista con el puntero.','Un planetario abre su exposición con un modelo estilizado de Saturno.',({c,t,u,v,pulse,mini,ink,PI,T,sin,cos,rnd,rect,grad,dot,glow,stars,ring})=>{
 rect(0,0,600,360,'#07090e');glow(120,200,300,ink,.12);stars(96,'#f4f2ec',.001);
 c.translate(300+11*u,181+7*v);c.rotate(-.34+u*.18);const e=.24+.075*sin(.6*t)+v*.08+.09*pulse;
 function disc(near){
  c.save();c.scale(1,e);
  for(let i=0;i<112;i+=mini?1.5:1){
   const r=146+i;if(r>205&&r<211||r>240&&r<245)continue;
   c.globalAlpha=(.19+.5*rnd(i))*(r<165?.35:r>239?.44:.91);
   ring(0,0,r,i%11<4?'#fff3e0':ink,1.35+rnd(i+245),near?0:PI,near?PI:T)
  }c.restore()
 }
 disc(false);const R=110+5*pulse;dot(0,0,R,ink);
 c.save();c.beginPath();c.arc(0,0,R,0,T);c.clip();
 for(let j=0;j<60;j++){
   const h=(j-30)*4,y=h-2,dx=t*(.1+.26*rnd(j));c.beginPath();
   for(let k=-120;k<=120;k+=12)c.lineTo(k,y+9*(1-(k/R)**2)+1.5*sin(k*.06+dx)+2*cos(k*.033+dx*.8+h*.11));
   c.globalAlpha=.06+.36*rnd(j*11);c.lineWidth=1+6*rnd(j+619);c.strokeStyle=j%7>4?'#fffde6':j%9>4?'#652a14':'#875d51';c.stroke()
 }
 c.globalAlpha=1;const light=c.createRadialGradient(-81+u*22,-67,2,-79,-61,186);
 ['#fff8dcdd','#ffedd840','#1e172259','#05060ded','#030509'].forEach((q,i)=>light.addColorStop([0,.41,.72,.91,1][i],q));rect(-120,-120,240,240,light);c.scale(1,e);ring(-5,-26,193,'#08091145',69,0,PI);
 c.restore();disc(true);const a=t*.64+1.41;dot(261*cos(a),131*sin(a),7,ink)
});
astro('Hole','Agujero negro','Sugiere la curvatura de la luz con un arco que rodea una región oscura.','Usa una aureola como iluminación de fondo.~Superpón curvas de luz con una caída exponencial.~Deja pasar el disco comprimido frente al núcleo.','El índice de una historia espacial presenta un capítulo sobre lentes gravitatorias.',({c,t,u,v,ink,pulse,rect,cos,sin,T,PI,rnd,glow,dot,ring,grad,stars,curve,exp})=>{
 rect(0,0,600,360,'#050507');stars(84,'#fdf2e7',.002);c.translate(300+28*u,180+17*v);c.rotate(-.16+u*.16);
 const r=83+5*sin(.7*t)+pulse*12;glow(0,0,236,ink,.42);c.globalCompositeOperation='lighter';
 for(let i=0;i<37;i++){let p=i/37,R=r+4+95*p*p;c.globalAlpha=(1-p)*(.095+.28*rnd(i));curve(51,s=>{const x=(s-.5)*700;return [x,(-R+v*12)*exp(-(x*x)/(R*R*1.25))+7*sin(x*.01+t*.8+i)]},ink,1+2*rnd(i+35))}
 c.globalAlpha=1;c.globalCompositeOperation='source-over';dot(0,0,r,'#010103');ring(0,0,r+.3,'#ffe3c2',1.2);c.globalCompositeOperation='lighter';
 for(let j=0;j<46;j++){let k=j/46,ph=t*(.25+rnd(j)*.8)+j*116;c.save();c.translate(0,4+20*v);c.scale(1,.065+.066*k+v*.035);c.globalAlpha=(1-k*.66)*(.16+.28*sin(j)**2);ring(0,0,125+j*5.2,j%6===0?'#fff1b9':ink,1+4*rnd(j+2),ph,ph+PI*1.81);c.restore()}
 glow(-122,0,85,ink,.36);glow(93,3,60,ink,.24);rect(-298,-1,596,2,grad(-298,0,298,0,ink+'00','#ffe8b5','#fff',ink,ink+'00'))
});
astro('Moon','Fases lunares','Relaciona el avance de un ciclo lunar con la parte iluminada del disco.','Recorta la textura de cráteres dentro del círculo.~Combina una semicircunferencia con una elipse cuyo ancho depende de la fase.~Sincroniza la escala y la parte iluminada con el tiempo.','Un calendario ilustrado permite recorrer las fases de la Luna.',({c,t,u,v,ink,PI,T,abs,cos,sin,fract,floor,dot,ring,glow,rnd,grad,rect,label,line,stars,cache})=>{
 rect(0,0,600,360,'#0c1017');stars(62,'#f6f7ff',.001);
 const f=fract(.28+t/10+u*.21+2),a=f*T,r=114;
 const phase=['Nueva','Creciente','Cuarto creciente','Gibosa creciente','Llena','Gibosa menguante','Cuarto menguante','Menguante'][floor(f*8+.5)%8];
 c.save();c.translate(300,146);glow(0,0,180,ink,.32);dot(0,0,r,'#141c2b');c.beginPath();c.arc(0,0,r,0,T);c.clip();
 c.scale(a>PI?-1:1,1);c.beginPath();c.arc(0,0,r,-PI/2,PI/2);c.ellipse(0,0,abs(cos(a))*r,r,0,PI/2,-PI/2,cos(a)>=0);c.fillStyle=ink;c.fill();c.clip();
 for(let j=0;j<180;j++){const x=230*rnd(j)-115,y=230*rnd(j+765)-115,s=2+17*rnd(j+402)**5;dot(x,y+1.7,s,'#ffffff55');dot(x,y,s,'#37404a34')}
 const lit=c.createRadialGradient(0,0,64,0,0,r);lit.addColorStop(0,'#24243600');lit.addColorStop(1,'#0d152360');rect(-r,-r,r*2,r*2,lit);c.restore();
 label(phase,300,292,22,'#ecf3fe','Georgia',400);
 for(let i=0;i<=40;i++){const x=93+i*10.35;line(x,323,x,323+(i%5===0?11:5),'#7a8495',1.5)}
 dot(93+414*f,325,6,ink)
});
astro('Orbit','Reloj orbital','Compara varios ciclos en un mismo plano inclinado.','Proyecta las órbitas sobre elipses.~Ordena los cuerpos por profundidad en cada fotograma.~Inclina las órbitas conservando el origen.','Un museo compara periodos de planetas imaginarios.',({c,t,u,v,pulse,ink,PI,T,cos,sin,stars,dot,rect,grad,glow,ring,curve})=>{
 rect(0,0,600,360,'#09090b');stars(73,'#fffbf0',.001);c.translate(300,180);c.rotate(-.26+.21*u);let d=.49+.18*v;
 for(let i=0;i<5;i++){const R=63+47*i;curve(96,p=>[R*cos(T*p),R*sin(T*p)*d],'#e7e3d642',1.25)}
 const objs=[{q:0,fn:()=>{glow(0,0,142,ink,.53);glow(0,0,65,ink);dot(0,0,29+2*cos(3*t)+8*pulse,grad(0,-27,0,27,'#fff7d6','#fff6e3',ink))}}];
 for(let i=0;i<5;i++){const a=(2.14*t+u*1.2)/(1+i*.9)+i*2.65,R=63+47*i,x=cos(a)*R,y=sin(a)*R*d,col=['#b9c3ce',ink,'#8fcaff','#c7b4ff','#cfc3a0'][i],r=[6,10,13,8,18][i];objs.push({q:y,fn:()=>{dot(x,y,r,grad(x-cos(a)*r,y-sin(a)*r,x+cos(a)*r,y+sin(a)*r,'#ffffff',col,'#15161d'));if(i===4){let p=t*2.2;curve(40,k=>[x+35*cos(T*k),y+21*sin(T*k)],'#eee5');dot(x+35*cos(p),y+21*sin(p),4,'#fff2cd')}}})}
 objs.sort((a,b)=>a.q-b.q).forEach(z=>z.fn())
});
astro('Sky','Constelación nocturna','Descubre una figura entre estrellas conectando sus puntos en orden.','Dibuja un fondo de estrellas de baja intensidad.~Haz avanzar una línea entre los nodos de la figura.~Aumenta el halo de los nodos cercanos al puntero.','Un observatorio introduce un recorrido de figuras celestes imaginarias.',({t,x,y,u,v,ink,rect,grad,glow,dot,ring,stars,fract,line,sin,mix,hypot,clamp})=>{
 rect(0,0,600,360,grad(0,0,0,360,'#070d1d','#203c6c'));glow(390,256,300,ink,.15);stars(181,'white',.002);
 const points=[[79,143],[178,83],[229,115],[211,197],[279,254],[381,254],[418,183],[484,149],[510,91],[439,65],[314,91],[229,115],[318,156],[418,183]];
 let f=fract(t/5+.43)*16;
 for(let i=0;i<points.length;i++){let [a,b]=points[i],d=hypot(x-a,y-b),k=clamp(1-d/133);if(i){const [c,e]=points[i-1],p=clamp(f-i+1);line(c,e,a,b,'#ffffff29');line(c,e,mix(c,a,p),mix(e,b,p),ink,1.9)}
 glow(a,b,23+k*29,ink,.35+.38*k);dot(a,b,3+sin(t*3+i)+2*k,'white');if(k>.4)ring(a,b,11+k*10,ink+'98',1.2)}
});
astro('Warp','Salto espacial','Acelera una transición con líneas de fuga que nacen en el centro.','Usa ángulos estables para mantener la continuidad de las estrellas.~Haz avanzar cada punto con un radio que crezca al cuadrado.~Alarga las estelas al pulsar y vuelve a la velocidad normal.','Una experiencia de ciencia ficción conecta dos capítulos con un salto entre estrellas.',({t,u,v,pulse,ink,cos,sin,rnd,fract,rect,line,glow,mini})=>{
 rect(0,0,600,360,'#090818');const x=300+u*180,y=180+v*135;glow(x,y,230,'#4a4eff',.44);
 for(let i=0;i<(mini?250:530);i++){const a=rnd(i)*7+t*.028,p=fract(rnd(i+732)+t*(.29+.25*rnd(i+382))),r=p*p*453,e=r*(.9-.34*pulse);line(x+cos(a)*e,y+sin(a)*e,x+cos(a)*r,y+sin(a)*r,i%3?ink:'#a3c7ff',.25+1.6*p)}
});

const data=(id,title,goal,steps,example,draw)=>FX('data'+id,'dataFx',title,'#a5eed3','datos panel gráficos estadísticas gráfico visualización '+title,goal,steps,example,draw);
data('Flow','Flujos de Sankey','Relaciona el grosor de cada banda con la cantidad que circula entre dos etapas.','Define los totales de cada grupo en ambos extremos.~Construye las bandas con dos curvas de Bézier de igual grosor.~Usa el puntero para destacar una ruta sin ocultar las conexiones vecinas.','Una tienda explica el origen de sus visitas y cómo se distribuyen.',({t,c,y,ink,rect,grad,label,sin,abs})=>{
 rect(0,0,600,360,'#14161a');let L=57;const order=[2,1,3,0],width=[51+15*sin(t),54+12*sin(.86*t),43,0];width[3]=216-width[0]-width[1]-width[2];
 for(let i=0;i<4;i++){let R=57;for(const k of order){if(k===i)break;R+=width[k]+11}
 const h=width[i],color=[ink,'#99acff','#ec979a','#e4c39e'][i];c.globalAlpha=abs(y-L-h/2)<h/2+19?.94:.57;c.beginPath();c.moveTo(84,L);c.bezierCurveTo(248,L,345,R,516,R);c.lineTo(516,R+h);c.bezierCurveTo(345,R+h,248,L+h,84,L+h);c.closePath();c.fillStyle=grad(84,0,514,0,color,color+'74',color);c.fill();
 c.globalAlpha=1;rect(70,L,12,h,color,3);rect(518,R,12,h,color,3);label(['A','B','C','D'][i],46,L+h/2,17,'#f4f4f4');label(Math.round(h/216*100)+'%',558,R+h/2,16,'white');L+=h+11}
});
data('Bars','Clasificación en vivo','Deja que las barras cambien de posición conforme varía su valor.','Usa el valor como longitud horizontal.~Suaviza el cambio de rango con una distancia continua entre valores próximos.~Desplaza cada etiqueta junto a su barra para conservar la referencia.','Una portada compara la actividad de cinco ciudades con datos simulados.',({t,u,v,ink,label,rect,sin,cos,round,clamp,smooth})=>{
 rect(0,0,600,360,'#111213');let vals=[0,1,2,3,4].map(i=>204+85*sin(t*.79+i*2.5+u)+39*cos(i+t*1.8));for(let i=0;i<5;i++){
 const s=vals[i],k=vals.reduce((n,a,j)=>n+(j===i?0:smooth(.5+(a-s)/43)),0),y=65+k*57;
 label(['Lima','La Paz','Quito','Sucre','Potosí'][i],111,y,20,'#eee','Arial',500,'right');rect(131,y-16,s,32,[ink,'#a89ae8','#f99d83','#93c3f6','#e8d59c'][i],7);label(round(s),148+s,y,18,'white','Arial',500,'left')
 }
});
data('Area','Curva con lupa','Muestra el valor de una serie temporal al recorrer el gráfico.','Traza una línea suavizada sobre una escala estable.~Calcula el punto de lectura más cercano al cursor.~Alinea la etiqueta y el indicador sin recortar los extremos.','Un panel muestra las visitas de una web durante el día.',({t,x,v,ink,c,sin,rect,dot,line,curve,grad,clamp,label,round})=>{
 rect(0,0,600,360,'#111719');for(let i=0;i<6;i++)line(47,62+44*i,553,62+44*i,'#ffffff1f');
 const h=a=>204-49*sin(a*.017+t*.4)-22*sin(a*.05+t+v)-.093*a;
 c.beginPath();c.moveTo(47,283);for(let a=47;a<=553;a+=2)c.lineTo(a,h(a));c.lineTo(553,283);c.fillStyle=grad(0,81,0,283,ink+'88',ink+'03');c.fill();
 curve(205,k=>[47+k*506,h(47+k*506)],ink,3);
 let a=clamp(x,73,527),b=h(a);line(a,b,a,283,ink,1.5);dot(a,b,8,'#fff');dot(a,b,4,'#192e2b');rect(a-53,b-64,106,41,ink,12);label(round((283-b)*11),a,b-43,21,'#101413');
 for(let j=0;j<=4;j++)label(String(j*6).padStart(2,'0')+' h',47+j*126.5,309,16,'#bbc5c6')
});
data('Heat','Calendario de actividad','Relaciona la frecuencia de una acción con el color de cada día.','Crea una columna por semana y una fila por día.~Convierte la intensidad en una escala de opacidad.~Resalta la celda cercana al puntero y muestra el valor con texto.','Un perfil de programación resume las contribuciones semanales.',({t,x,y,ink,rnd,sin,rect,clamp,round,label,c})=>{
 rect(0,0,600,360,'#111714');const a=clamp(round((x-70)/28),0,16),b=clamp(round((y-109)/28),0,6);
 for(let i=0;i<17;i++)for(let j=0;j<7;j++){
  const value=round(25*rnd(10*i+j));c.globalAlpha=.08+value*.027+.18*(.5+.5*sin(t*2-i*.5-j*.23));rect(59+28*i,98+28*j,22,22,ink,5);c.globalAlpha=1;
  if(i===a&&j===b){rect(56+28*i,95+j*28,28,28,'#fff',7);rect(60+28*i,99+j*28,20,20,'#274936',4);label(value+' aportes',58,57,28,'white','Arial',600,'left');label('Semana '+(a+1),530,57,18,ink,'Arial',500,'right')}
 }
});
data('Radar','Radar de categorías','Compara varias dimensiones sobre una escala radial compartida.','Distribuye seis ejes a intervalos regulares.~Calcula la distancia de cada punto al centro según el valor.~Cierra el polígono y muestra las dimensiones fuera de la figura.','Un panel de diseño compara dos variantes con datos ficticios.',({t,u,v,ink,sin,cos,PI,T,c,rect,line,dot,label})=>{
 rect(0,0,600,360,'#13141b');const P=(i,r)=>[300+r*sin(i*T/6),180-r*cos(i*T/6)];
 for(let i=0;i<6;i++){line(300,180,...P(i,127),'#ffffff44');label(['Uso','Flujo','Rapidez','Claridad','Acceso','Estilo'][i],...P(i,154),18,'#eee');for(let k=1;k<=5;k++)line(...P(i,k*25),...P(i+1,k*25),'#ffffff26')}
 for(let j=0;j<2;j++){let col=j?ink:'#b192f9',pts=Array.from({length:6},(_,i)=>P(i,83+37*sin(j*2+i*2+t+u)));c.beginPath();pts.forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=col+'39';c.fill();c.strokeStyle=col;c.lineWidth=2.4;c.stroke();pts.forEach(p=>dot(...p,5,col))}
});
data('Tiles','Mosaico proporcional','Haz visible cómo se reparte un total entre distintas fuentes.','Divide primero el ancho y después la altura de cada región.~Usa cada área para calcular el porcentaje mostrado.~Mantén las etiquetas centradas mientras cambian los límites.','Una tienda muestra cómo se distribuyen los pedidos entre cuatro canales.',({t,u,v,sin,cos,ink,label,rect,round})=>{
 rect(0,0,600,360,'#16181a');const a=263+69*sin(.89*t+u),h=137+47*cos(1.1*t+v),k=150+48*sin(1.15*t);[[0,0,a,h],[0,h,a,278-h],[a,0,520-a,k],[a,k,520-a,278-k]].forEach(([x,y,w,b],i)=>{rect(44+x,45+y,w-8,b-8,[ink,'#e2ccff','#f6b092','#d2dbe7'][i],15);label(['Web','Tienda','Redes','Otros'][i],40+x+w/2,27+y+b/2,17,'#202132');label(round(w*b/1445.6)+'%',40+x+w/2,56+y+b/2,29,'#181824')})
});
const ai=(id,title,terms,goal,steps,example,draw)=>FX('ai'+id,'aiFx',title,'#9eabff','inteligencia artificial ia ai modelo asistente simulación '+terms,goal,steps,example,draw);
ai('Voice','Orbe de voz','voz interfaz conversacional micrófono','Indica cuándo un asistente está escuchando o preparando una respuesta.','Dibuja contornos concéntricos y modula el radio de cada uno.~Cambia el pulso entre estados y añade un texto equivalente.~Conecta los estados reales a los eventos del asistente al integrar el diseño.','Una interfaz de voz simula escucha y respuesta sin activar el micrófono.',({t,u,v,c,sin,cos,PI,T,ink,curve,glow,rect,label,grad,pulse,mini})=>{
 rect(0,0,600,360,'#0a0c18');glow(300,156,184,ink,.36);
 const n=mini?26:43,hears=sin(t*1.7)>0;
 const g=grad(194,39,401,268,'#edfcff',ink,'#6655db','#ffa5e8');c.globalCompositeOperation='lighter';
 for(let j=0;j<n;j++){let p=j/n;c.globalAlpha=.09+.34*p;
 curve(86,k=>{let a=k*T,r=67+37*p+(hears?11:16)*sin(3*a+t*2+p*3+u)+7*cos(5*a-t*2+p*3+v)+pulse*17;return [300+r*cos(a),157+r*sin(a)]},g,1.35)}
 c.globalAlpha=1;label(hears?'Escuchando':'Respondiendo',300,311,21,'#e9eafb')
});
ai('Scan','Detección de objetos','visión cámara scan','Representa la relación entre un objeto y su etiqueta de detección.','Construye una escena con elementos móviles.~Vincula cada caja a las coordenadas de su objeto.~Recorre la vista con una línea y conserva las etiquetas después del barrido.','Una demo de visión identifica piezas geométricas de ejemplo sin usar la cámara.',({t,c,ink,u,v,rect,line,grad,dot,cos,sin,label,fract})=>{
 rect(0,0,600,360,'#171920');for(let i=0;i<600;i+=24)for(let j=0;j<360;j+=24)rect(i,j,1,1,'#ffffff56');const s=fract(t/4)*620;
 for(let i=0;i<3;i++){const a=135+165*i+25*sin(t*1.35+i)+u*31,b=184+45*cos(t+i*1.5)+v*22;c.save();c.translate(a,b);
 const g=grad(-54,-47,42,45,'#fff',[ink,'#eaa280','#b6ece2'][i],'#34364a');
 if(i===1)rect(-46,-46,92,92,g,12);else if(!i)dot(0,0,48,g);else{c.beginPath();c.moveTo(-47,44);c.lineTo(0,-48);c.lineTo(47,44);c.fillStyle=g;c.fill()}
 c.strokeStyle=ink;c.lineWidth=1.6;c.strokeRect(-57,-57,114,114);rect(-57,-81,88,24,ink,3);label(['Esfera','Cubo','Triángulo'][i],-13,-69,15,'#151517');c.restore()}
 rect(s-95,0,95,360,grad(s-95,0,s,0,ink+'00',ink+'46'));line(s,0,s,360,ink,2)
});
ai('Stream','Texto en directo','respuesta tokens escritura chat streaming','Da ritmo a la respuesta de un chat sin cambiar continuamente el ancho del mensaje.','Reserva espacio para las líneas finales.~Revela palabras completas según el avance.~Desactiva el indicador de escritura al llegar al final.','Un prototipo de chat presenta un itinerario de muestra.',({t,u,ink,rect,label,dot,clamp,fract,floor,sin})=>{
 rect(0,0,600,360,'#111114');rect(197,50,350,54,'#2a2b31',24);label('Un día en Santa Cruz',371,77,20,'#f1eff4');
 let n=floor(fract(t/7+.12)*21+u*3);dot(63,161,15,ink);
 ['Empieza en la plaza.','Visita las galerías del centro.','Termina con un café al atardecer.'].forEach((s,i)=>{let a=s.split(' ');label(a.slice(0,clamp(n,0,a.length)).join(' '),98,162+37*i,22,'#f2f2f4','Arial',500,'left');n-=a.length});
 for(let i=0;i<3&&n<0;i++)dot(105+i*14,281+3*sin(t*6-i),4,ink)
});
ai('Nodes','Red de inferencia','capas neuronas datos proceso red neuronal','Ilustra el recorrido de una señal entre capas de un modelo.','Distribuye los nodos en columnas.~Relaciona nodos contiguos con líneas de baja opacidad.~Haz avanzar una señal luminosa sin atribuirle resultados reales.','Una portada educativa presenta el esquema simplificado de una red.',({t,u,v,ink,rect,line,dot,ring,glow,fract,sin,mix,abs})=>{
 rect(0,0,600,360,'#100d1e');const N=[3,5,6,4,2],P=(i,j)=>[72+i*114+9*sin(t+j*.7),180+(j-(N[i]-1)*.5)*50+v*18];let h=fract(t/3+u*.12)*4;
 for(let i=0;i<4;i++)for(let j=0;j<N[i];j++)for(let k=0;k<N[i+1];k++){let a=P(i,j),b=P(i+1,k);line(...a,...b,ink+'38',1.5);if(h>=i&&h<i+1&&(j+k)%2===0)dot(mix(a[0],b[0],h-i),mix(a[1],b[1],h-i),3.8,'#fafafa')}
 for(let i=0;i<5;i++)for(let j=0;j<N[i];j++){let p=P(i,j);glow(...p,30,ink,.54);dot(...p,10,abs(h-i)<.4?'#fff':ink);ring(...p,15,ink+'59')}
});
ai('Pixels','Imagen progresiva','generación paisaje difusión ilustración','Presenta la creación de una ilustración pasando de manchas a una imagen definida.','Usa una paleta coherente desde la primera iteración.~Reduce la variación aleatoria de color a medida que avanza el proceso.~Reemplaza la ilustración provisional por el resultado real cuando esté disponible.','Una app creativa ilustra el progreso de una generación sin enviar peticiones a un modelo.',({t,u,v,ink,rect,cos,sin,mini,clamp,rnd,floor,smooth,hypot})=>{
 const q=smooth(.64-.61*cos(t+u)),d=mini?10:6,C=['#11204f',ink,'#ffb18f','#fff8c4','#524078','#2c2954','#141e3f'];
 for(let i=0;i<600;i+=d)for(let j=0;j<360;j+=d){let h=j<80?0:j<127?1:2;if(hypot(i-391,j-126)<65)h=3;if(j>191+31*cos(i*.022+v)+13*sin(i*.04))h=4;if(j>233+31*sin(i*.018+v))h=5;if(j>311+21*cos(i*.02))h=6;const seed=700*i+j;if(rnd(seed)>q)h=floor(rnd(seed+floor(t*4))*7);rect(i,j,d+.1,d+.1,C[h])}
});
ai('Tokens','Contexto por bloques','texto segmentación tokens palabras etiquetas','Representa los fragmentos de una consulta y su posición en la frase.','Divide la frase en grupos de lectura.~Separa los grupos y asigna un tono a cada uno.~Resalta el bloque que se está procesando antes de volver a unir el texto.','Un tutorial explica la segmentación mediante un ejemplo de palabras ilustrativo.',({t,u,v,ink,rect,label,sin,cos,clamp,abs,smooth,fract,floor,line,dot})=>{
 rect(0,0,600,360,'#0f1015');const a=fract(t/5+u*.1)*6;const words=['Un','cielo','de','color','azul','.'];let x=52;
 words.forEach((s,i)=>{const k=clamp(1-abs(i-a)),w=31+s.length*13,y=172-41*k,col=[ink,'#a5ddb3','#f6b790','#e9c0fa','#a9d3fa','#f9edb5'][i];rect(x,y-30,w,60,col,11);label(s,x+w/2,y,23,'#16161a');line(x+w/2,y+36,x+w/2,235,col+'60',1.7);dot(x+w/2,235,4+k*4,col);x+=w+7});
 label('Segmentación de texto',300,290,18,'#aaaeb9')
});
}

