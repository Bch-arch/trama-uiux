FX("mapWorld","mapFx","Rutas del mundo","#92d4fc","mapa ubicación ruta geografía globo terráqueo esfera viajes vuelos 3d web efecto animacion canvas ","Gira un globo de puntos y conecta regiones con arcos elevados.","Guarda los vértices de los continentes en coordenadas geográficas.~Muestrea la superficie y proyecta sobre una esfera solo el lado visible.~Eleva la ruta por encima del horizonte y desplaza una luz a lo largo del arco.","La portada de una agencia sugiere la extensión internacional de su red.",({c,t,u,v,pulse,ink,cache,mini,sin,cos,PI,dot,ring,glow,stars,rect,grad,rot,mix,fract})=>{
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
FX("mapRail","mapFx","Líneas de metro","#92d4fc","mapa ubicación ruta geografía metro transporte público viaje estación web efecto animacion canvas ","Distingue los transbordos y la dirección del viaje en una red de transporte.","Limita los tramos a giros de 45 grados.~Dibuja primero las líneas y marca después las estaciones comunes.~Desliza un indicador por los tramos para comunicar el sentido del viaje.","Una guía cultural enseña las conexiones para llegar a un festival.",({t,u,v,rect,line,ring,dot,fract,mix,floor,ink,label,c})=>{
 rect(0,0,600,360,'#f1ede5');c.translate(u*18,v*16);
 const routes=[[[37,91],[142,91],[214,163],[311,163],[408,163],[491,246],[561,246]],[[92,298],[142,248],[214,248],[311,151],[311,86],[366,31]],[[408,37],[408,163],[345,226],[221,226],[135,312]]];
 routes[1][3]=[311,163];routes[1][2]=[226,248];
 routes.forEach((r,j)=>{const k=['#ff6b3b','#1c3452',ink][j];for(let i=1;i<r.length;i++)line(...r[i-1],...r[i],k,12)});
 routes.forEach((r,j)=>{const x=fract(t*(.14+.05*j)+j*.28)*(r.length-1),i=floor(x),p=r[i].map((a,n)=>mix(a,r[i+1][n],x-i));for(const a of r){dot(...a,8,'#141922');dot(...a,5,'white')}dot(...p,12,'#151923');dot(...p,7,'#fff')});label('Centro',288,130,17,'#222');label('Sur',90,329,17,'#222');label('Estación',506,277,17,'#222')
});
FX("mapTrail","mapFx","Perfil y posición de ruta","#92d4fc","perfil deportivo desnivel running carrera ubicación gráfica distancia","Desplaza un cursor sobre el perfil de una ruta urbana y lee la altitud del tramo.","Representa el desnivel con una serie de alturas normalizadas.~Interpola la posición según el gesto horizontal y recorta el tramo ya recorrido.~Ancla la lectura a la parte superior para no tapar las pendientes.","Un mapa de carrera permite anticipar las subidas en una vista del circuito.",({c,t,x,clamp,sin,cos,photo,rect,grad,curve,print,note,dot,ring,line,round,ink})=>{
  photo(4);rect(0,0,600,360,grad(0,0,0,360,'#06131c6e','#06162840','#06121bfa','#06121b'));
  const p=clamp((x-35)/530),y=k=>255-26*sin(4*k)-15*cos(15*k)+7*sin(k*51)+5*cos(k*29);
  note('MANHATTAN     /     RUN 10K',28,30);print('East Side',26,81,54,'#fff','Georgia',400);print((10*p).toFixed(1).replace('.',',')+' km',571,80,40,'#fff','Arial',600,'right');
  for(let i=0;i<3;i++)line(35,217+i*39,565,217+i*39,'#fff3');
  curve(165,k=>[35+k*530,y(k)],'#a5b8bf',2);curve(140,k=>[35+k*p*530,y(k*p)],'#e1ff79',3);
  const a=35+530*p,b=y(p);line(a,b-33,a,302,'#fffe',1);ring(a,b,9+2*sin(t*3),'#e1ff7999',2);dot(a,b,5,'#e1ff79');note(round((315-b)*.94)+' m',a,b-45,'#e1ff79','center');note('SALIDA',34,327);note('META',566,327,'white','right')
 });webFx.mapTrail.draw.artURL=webFx.mapTrail.asset="materia12.webp";