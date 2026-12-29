FX('nucleus','grains','Esfera de partículas','#ffffff','núcleo esfera 3d puntos nube fibonacci globo partícula orb ruido giro sphere','Dar volumen a una esfera con puntos de luz que se mueven como una membrana.','Reparte los puntos con el ángulo áureo para evitar que se acumulen en los polos.~Modula el radio con ondas que viajan en distintas direcciones y gira las coordenadas con el puntero.~Proyecta cada punto según su profundidad y aumenta el radio al pulsar.','En la portada de un estudio sonoro, la esfera se expande al iniciar una pista.',({c,t,u,v,pulse,ink,cache,mini,sin,cos,sqrt,abs,exp,max,T,glow})=>{
  const n=cache.lite?760:mini?1360:3550;
  if(cache.shell?.length!==n){
    cache.shell=Array.from({length:n},(_,i)=>{
      const b=(i+.5)*2/n-1,r=sqrt(1-b*b),a=2.399963229728653*i;
      return [cos(a)*r,b,sin(a)*r];
    });
  }
  const yaw=t*.34+u*.85,tilt=sin(.47*t)*.35+v*.7,cy=cos(yaw),sy=sin(yaw),cx=cos(tilt),sx=sin(tilt);
  const k=cache.lite?2:mini?1.58:1.19,ox=300+u*12,oy=180+v*6;
  glow(ox,oy,179,ink,.073);
  c.fillStyle=ink;
  for(const [a,b,d] of cache.shell){
    const X=a*cy+d*sy,Z=d*cy-a*sy,Y=b*cx-Z*sx,D=b*sx+Z*cx;
    const phase=sin(a*5.4+b*2.5+1.24*t)+.58*cos(d*7.5-a*2.2-1.36*t)+.36*sin(b*9.2-2.06*t);
    const wave=sin(phase*2.1+b*5.4-d*2.8+t);
    const rad=122+phase*8.8+wave*3.1+pulse*(21+12*wave),s=620/(620-D*rad);
    const px=ox+X*rad*s,py=oy+Y*rad*s;
    const sheen=exp(-3*abs(wave-.46)),lit=max(0,.47-.22*X-.32*Y+.35*D);
    const r=k*s*(.57+.59*lit+.4*sheen+.16*wave);
    c.globalAlpha=max(.13,Math.min(1,.29+.53*D+.27*lit+.37*sheen+.19*wave));
    if(mini)c.fillRect(px-r*.88,py-r*.88,r*1.76,r*1.76);else{c.beginPath();c.arc(px,py,r,0,T);c.fill()}
  }
  c.globalAlpha=1;
});

FX('surf','grains','Marea de puntos','#87baff','olas mar agua filas horizonte terreno relieve malla wave dots perspectiva','Crear una superficie ondulante cuya profundidad se distingue por el tamaño y la separación de los puntos.','Traza filas paralelas desde el horizonte hasta el primer plano.~Combina dos olas de distinta longitud y proyecta cada fila con perspectiva.~Desplaza la cresta más cercana al puntero y emite una onda al pulsar.','Una cabecera de datos oceánicos muestra la dirección de la corriente detrás del título.',({c,t,x,y,age,pulse,ink,mini,sin,cos,exp,sqrt,T,clamp,glow})=>{
  glow(298,169,293,ink,.075);
  const rows=mini?27:47,gap=mini?14:9;
  for(let j=0;j<rows;j++){
    const z=j/(rows-1),pers=1/(2.55-1.86*z),dx=gap*pers;
    const base=81+169*pers,shift=300+(x-300)*.28*(pers-.7);
    const roll=12*z-t*1.1;
    c.fillStyle=ink;
    for(let i=-Math.ceil(380/dx);i<=Math.ceil(380/dx);i++){
      const X=shift+i*dx;
      if(X<-5||X>605)continue;
      const a=i*gap*.013;
      const w=sin(a*.87+roll+.74*sin(roll*.64))+cos(a*.52-6*z+t*.75)*.72+.3*sin(a*1.9+3*z+t);
      const d=sqrt((X-x)**2+(base-y)**2);
      const h=w*32*sqrt(pers)+exp(-d*d/10500)*(42+32*pulse*cos(.067*d-10*age));
      const r=(.38+1.29*pers)*(mini?1.58:1.13)*(1+clamp(h/100,-.3,.45));
      c.globalAlpha=clamp(.14+.55*z+.32*h/45,.085,1);
      if(mini)c.fillRect(X-r,base-h-r,r*2,r*2);else{c.beginPath();c.arc(X,base-h,r,0,T);c.fill()}
    }
  }
  c.globalAlpha=1;
});

FX('swarm','grains','Enjambre','#ff8559','bandada insectos cometa fuerza física remolino estelas seguir cursor flock swarm','Mostrar cómo la inercia hace que una bandada se arremoline al seguir el puntero.','Distribuye las motas en un remolino y asigna una velocidad inicial a cada una.~Calcula la atracción hacia varios puntos que giran alrededor del puntero y amortigua la velocidad.~Al pulsar, aplica un impulso radial y deja que el grupo se reúna.','En un cartel interactivo, el enjambre acompaña el nombre del artista al mover el cursor.',({c,t,dt,x,y,hit,ink,mini,cache,sin,cos,exp,sqrt,min,max,rnd,T,glow})=>{
  const n=mini?435:1000;
  if(!cache.flock){
    cache.flock=Array.from({length:n},(_,i)=>{
      const q=rnd(i+80),a=5*q+i%3*T/3+.72*(rnd(i+3)-.5),r=15+185*q;
      return {x:300+r*cos(a),y:180+.66*r*sin(a),vx:-r*1.5*sin(a),vy:r*1.25*cos(a),q,b:i%3*T/3+.55*rnd(i+35)};
    });
    cache.h=hit;
  }
  const burst=hit!==cache.h;cache.h=hit;
  const step=min(.05,dt),ox=90+.7*x,oy=54+.7*y;
  glow(ox,oy,146,ink,.12);
  c.lineCap='round';
  for(let i=0;i<n;i++){
    const p=cache.flock[i],q=p.q,a=p.b+q*4.8+1.62*t+.28*sin(t*2.25+q*6.4);
    const r=18+167*q+sin(i*18.25+t*2.4)*18;
    const tx=ox+r*cos(a),ty=oy+r*.67*sin(a);
    if(burst){
      const dx=p.x-x,dy=p.y-y,m=(600+550*q)/max(4,sqrt(dx*dx+dy*dy));
      p.vx+=dx*m;p.vy+=dy*m;
    }
    const drag=exp(-(3.1+q)*step);
    p.vx=(p.vx+(tx-p.x)*step*12)*drag;
    p.vy=(p.vy+(ty-p.y)*step*12)*drag;
    p.x+=p.vx*step;p.y+=p.vy*step;
    c.strokeStyle=i%7===0?'#fff5dd':ink;
    c.globalAlpha=.24+.7*rnd(i+4);
    c.lineWidth=(.8+1.9*rnd(i+50))*(mini?1.23:1);
    const trail=.012+.032*rnd(i+58);
    c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*trail,p.y-p.vy*trail);c.stroke();
  }
  c.globalAlpha=1;
});

FX('orbitals','grains','Órbitas de cromo','#89afff','bolas planetas esferas satélites metálicas reflejos órbita átomo planetario 3d chrome orbital','Hacer que varias esferas reflectantes parezcan pasar por delante y por detrás de un núcleo.','Inclina tres elipses y asigna un ritmo distinto a cada grupo de satélites.~Separa los tramos delanteros y traseros para que el núcleo oculte las órbitas lejanas.~Pinta una línea de horizonte en cada esfera y mueve el reflejo con el puntero.','Un menú de colecciones muestra sus categorías como satélites de una pieza central.',({c,t,u,v,pulse,ink,sin,cos,PI,T,grad,glow,dot,ring})=>{
  const ox=300+12*u,oy=180+7*v;
  const ball=(x,y,r)=>{
    c.save();c.translate(x,y);c.scale(r,r);
    const shift=.13*u,tilt=.1*v;
    const sky=grad(0,-1,0,1,'#141a24',ink,'#e9f4ff','#59667f','#05080f','#434956','#f4f9ff');
    dot(0,0,1,sky);
    c.save();c.beginPath();c.arc(0,0,1,0,T);c.clip();
    const horizon=grad(0,-.1+tilt,0,1,'#03050c','#0e1117','#60697a',ink,'#f6fbff');
    c.fillStyle=horizon;c.beginPath();c.moveTo(-1.1,-.38);
    c.bezierCurveTo(-.63,.07+tilt,.5,-.38+tilt,1.1,.15);
    c.lineTo(1.1,1.1);c.lineTo(-1.1,1.1);c.fill();
    const bevel=c.createRadialGradient(-.14,-.07,.42,0,0,1);
    bevel.addColorStop(0,'#12182900');bevel.addColorStop(.72,'#10131d52');bevel.addColorStop(.94,'#101520c9');bevel.addColorStop(1,'#fff7');
    dot(0,0,1,bevel);
    c.translate(shift-.31,-.61+tilt);c.rotate(-.48);c.scale(.46,.084);
    dot(0,0,1,'#ffffffde');c.restore();
    ring(0,0,.99,'#eff7ffa6',.018);
    c.restore();
  };
  const tracks=[[-.47,219,.28],[.56,184,.36],[1.1,157,.4]],sat=[];
  glow(ox,oy,181,ink,.13);
  for(let i=0;i<3;i++){
    const [incl,r,e]=tracks[i],angle=incl+sin(t*.3+i)*.12+u*.17,A=r*(1+.12*pulse),B=A*(e+.08*v);
    c.save();c.translate(ox,oy);c.rotate(angle);
    c.beginPath();c.ellipse(0,0,A,B,0,PI,T);c.strokeStyle=ink+'64';c.lineWidth=1;c.stroke();c.restore();
    for(let j=0;j<3;j++){
      const a=i*2.27+j*T/3+t*(.53+i*.33)*(i===1?-1:1);
      const dx=A*cos(a),dy=B*sin(a);
      sat.push({x:ox+dx*cos(angle)-dy*sin(angle),y:oy+dx*sin(angle)+dy*cos(angle),r:(j===0?26-i*3:j===1?15:8)*(1+.23*sin(a)),z:sin(a)*A});
    }
  }
  sat.sort((a,b)=>a.z-b.z);
  sat.filter(b=>b.z<0).forEach(b=>ball(b.x,b.y,b.r));
  ball(ox,oy,65+4*sin(1.6*t)+pulse*8);
  for(let i=0;i<3;i++){
    const [incl,r,e]=tracks[i],A=r*(1+.12*pulse);
    c.save();c.translate(ox,oy);c.rotate(incl+sin(t*.3+i)*.12+u*.17);
    c.beginPath();c.ellipse(0,0,A,A*(e+.08*v),0,0,PI);c.strokeStyle='#f3f6ff92';c.lineWidth=1.15;c.stroke();c.restore();
  }
  sat.filter(b=>b.z>=0).forEach(b=>ball(b.x,b.y,b.r));
});

FX('network','grains','Red de nodos','#74efbf','constelaciones enlaces conexiones red líneas aristas neuronas malla plexus network particles','Destacar las relaciones entre puntos cercanos mediante enlaces que se iluminan al acercar el cursor.','Reparte los nodos y mueve cada uno en una trayectoria corta e independiente.~Conecta solo las parejas que estén a menos de un radio de distancia.~Aumenta el brillo de los nodos próximos al puntero y extiende el radio al pulsar.','En un mapa de proyectos, los nodos cercanos al cursor revelan colaboraciones entre equipos.',({c,t,x,y,pulse,ink,mini,sin,cos,sqrt,exp,max,rnd,dot,glow,line})=>{
  const n=mini?60:99,R=(mini?98:84)+pulse*36,pts=[];
  glow(x,y,173,ink,.11);
  for(let i=0;i<n;i++){
    let X=rnd(4*i)*608-4+31*sin(t*.57+8*rnd(4*i+3)),Y=rnd(4*i+1)*361+28*cos(t*.68+i*2.7);
    const dx=x-X,dy=y-Y,w=exp(-(dx*dx+dy*dy)/15800);
    X+=dx*(.3-pulse)*w;Y+=dy*(.3-pulse)*w;
    pts.push([X,Y,w,rnd(4*i+2)]);
  }
  for(let i=0;i<n;i++){
    const [X,Y,w,q]=pts[i];
    for(let j=0;j<i;j++){
      const [a,b,w2]=pts[j],d2=(X-a)**2+(Y-b)**2;
      if(d2>R*R)continue;
      const f=1-sqrt(d2)/R,energy=max(w,w2);
      c.globalAlpha=f*(.47+.49*energy);
      line(X,Y,a,b,ink,.78+.94*energy);
      if(q>.85&&f>.13){
        const k=(t*.51+q*i)%1;
        c.globalAlpha=sin(k*3.14159)*.9;
        dot(X+(a-X)*k,Y+(b-Y)*k,1.7,'#eafff4');
      }
    }
  }
  for(const [X,Y,w,q] of pts){
    c.globalAlpha=.56+.4*q;
    if(w>.38||q>.9)glow(X,Y,9+14*w,ink,.56);
    dot(X,Y,1.15+q*1.75+w*2.5,ink);
    if(w>.2||q>.72)dot(X,Y,.61+q*.5+w*1.7,'#faffff');
  }
  c.globalAlpha=1;
});

FX('spiral','grains','Galaxia espiral','#cc9bff','cosmos vía láctea nebulosa polvo estelar universo estrellas brazos galaxia spiral galaxy','Sugerir la escala de una galaxia con brazos de polvo y un centro luminoso.','Agrupa las estrellas en cuatro brazos y añade una dispersión mayor cerca del núcleo.~Gira cada estrella a una velocidad que disminuya suavemente con su distancia al centro.~Inclina el disco con el cursor y expande los brazos al pulsar.','En un recorrido de astronomía, el visitante inclina la galaxia para observar la distribución de las estrellas.',({c,t,u,v,pulse,ink,cache,mini,sin,cos,sqrt,pow,rnd,T,glow})=>{
  const n=mini?1320:3600;
  if(cache.dust?.length!==n){
    cache.dust=Array.from({length:n},(_,i)=>{
      const q=pow(rnd(i*5),1.32),s=rnd(i*5+1)+rnd(i*5+2)-1;
      const angle=i%4*T/4+sqrt(q)*7.5+s*(.29+.38*(1-q))+(i%6===0?3*s:0);
      return [q,angle,(rnd(i*5+3)-.5)*(30-20*q),rnd(i*5+4)];
    });
  }
  const ox=300+u*13,oy=180+v*8,tilt=.58+v*.21;
  c.save();c.translate(ox,oy);c.rotate(-.21+.29*u);
  c.globalCompositeOperation='lighter';
  c.save();c.scale(1,tilt);
  glow(0,0,239,ink,.16);glow(0,0,104,ink,.27);glow(0,0,52,'#ffb97b',.34);glow(0,0,18,'#fff6da',.79);
  c.restore();
  for(let i=0;i<n;i++){
    const [q,angle,d,b]=cache.dust[i];
    const a=angle+t*.23-.48*q*sin(t*.34)-pulse*q*.87,r=q*239*(1+.16*pulse);
    const X=cos(a)*r,Y=sin(a)*r*tilt+d;
    const size=(.53+1.5*b*b)*(mini?1.56:1.26);
    c.fillStyle=i%5===0?'#ffffff':i%3===0?'#ffbf89':ink;
    c.globalAlpha=(.16+.62*b+.17*sin(i*1.6+t*2.2))*(1-.47*q);
    c.fillRect(X,Y,size,size);
    if(b>.974&&i%2===1)glow(X,Y,6,ink,.37);
  }
  c.restore();
});

FX('bounce','grains','Rebote elástico','#ffb933','pelotas bolitas plataforma salto caída rebote gravedad física goma resorte jumping balls','Hacer que cada pelota acelere al caer, se comprima al tocar la base y vuelva a subir.','Ajusta la altura y el periodo de cada salto para mantener una gravedad común.~Calcula la altura con una parábola y estrecha la sombra durante el ascenso.~Incrementa la altura bajo el puntero y lanza las pelotas a la vez al pulsar.','Una pantalla de espera mantiene el ritmo con una hilera de pelotas que saltan a distintas alturas.',({c,t,x,y,pulse,ink,sin,sqrt,exp,abs,min,max,fract,mix,T,dot,rect,grad,rnd})=>{
  const floorY=298;
  rect(42,floorY,516,10,grad(0,floorY,0,floorY+10,'#e7e7e7','#7b7b7a','#3f3f3f'),5);
  rect(56,floorY+10,488,6,'#101010',3);
  for(let i=0;i<11;i++){
    const X=75+i*45,r=10+9.2*rnd(i+34);
    const lift=exp(-((X-x)**2)/10200)*(84-y*.15);
    const h=52+122*(.5+.5*sin(i*.75-.9))+lift,period=sqrt((h-lift)*8/860);
    const phase=fract(t/period+(.09*i+.37)*(1-pulse)),k=4*phase*(1-phase);
    const H=h*k,shrink=exp(-H/6)*.31,stretch=1+shrink-.067*abs(phase*2-1);
    const color=i%4===0?'#f3e8d8':ink;
    c.save();c.translate(X,floorY-2);c.scale(1-k*.54,.15);
    c.globalAlpha=.86-.66*k;dot(0,0,r*1.16,'#0c0c0c');c.restore();
    c.save();c.translate(X,floorY-H-r/stretch);c.scale(stretch,1/stretch);
    const g=c.createRadialGradient(-r*.37,-r*.52,0,0,0,r);
    g.addColorStop(0,'#fff9db');g.addColorStop(.31,color);g.addColorStop(1,color);
    dot(0,0,r,g);
    const sh=c.createRadialGradient(-r*.21,-r*.39,r*.35,0,0,r*1.13);
    sh.addColorStop(0,'#230a0800');sh.addColorStop(.85,'#200f0377');sh.addColorStop(1,color);
    dot(0,0,r,sh);c.restore();
  }
});

FX('snow','grains','Nieve en capas','#d2ecff','copos nieve invierno navidad nevada ventisca profundidad de campo bokeh snow','Recrear una nevada con cristales nítidos entre dos planos desenfocados.','Asigna a cada copo una profundidad que determine su tamaño y velocidad de caída.~Traza seis ramas simétricas en los copos del plano medio y difumina los más cercanos.~Usa el puntero para desviar los cristales y una pulsación para apartarlos.','Una campaña de invierno deja caer copos que se desvían al recorrer la página.',({c,t,x,y,u,pulse,ink,mini,sin,cos,exp,sqrt,T,fract,rnd,glow,dot,grad,rect})=>{
  rect(0,0,600,360,grad(0,0,0,360,'#11141a','#182232','#263242'));
  glow(456,352,280,ink,.11);
  const n=mini?203:332;
  for(let i=0;i<n;i++){
    const z=rnd(i*4+1),s=13+70*z*z;
    const X=688*fract(rnd(i*4+2)+.022*t*z+u*z*.078)-44+17*sin(t*z*1.2+i*3.5);
    const Y=418*fract(rnd(i*4+3)+s*t/418)-29;
    const dx=X-x,dy=Y-y,k=exp(-(dx*dx+dy*dy)/10300)*(.41+1.55*pulse);
    const px=X+dx*k,py=Y+dy*k;
    c.globalAlpha=.17+.72*z;
    if(z>.957){
      glow(px,py,9+11*rnd(i),ink,.48);
    }else if(z>.82){
      const r=5+10*rnd(i*4);
      c.save();c.translate(px,py);c.rotate(t*(.27+rnd(i)*.41)+i);
      c.lineWidth=.72+r*.052;c.strokeStyle=ink;c.beginPath();
      for(let j=0;j<6;j++){
        c.rotate(T/6);c.moveTo(0,0);c.lineTo(0,r);
        c.moveTo(-.25*r,.78*r);c.lineTo(0,.53*r);c.lineTo(.25*r,.78*r);
        c.moveTo(-.14*r,.43*r);c.lineTo(0,.29*r);c.lineTo(.14*r,.43*r);
      }
      c.stroke();c.restore();
    }else{
      dot(px,py,.57+z*z*3.5,ink);
    }
  }
  c.globalAlpha=1;
});

FX('fountain','grains','Fuente de chispas','#ff6245','fuego fuente surtidor chispas fogonazo destellos explosión gravedad emisor fountain sparks','Simular un surtidor de partículas incandescentes con trayectorias arqueadas y estelas cortas.','Lanza las chispas con una velocidad inicial distinta dentro de un abanico.~Calcula el descenso por gravedad y dibuja cada estela entre dos instantes consecutivos.~Orienta el abanico con el puntero y aumenta su apertura al pulsar.','Un contador de logros lanza una fuente de chispas al alcanzar la meta.',({c,t,u,v,pulse,ink,mini,sin,cos,fract,rnd,T,glow})=>{
  const n=mini?720:1180,ox=300+u*52,oy=313;
  c.save();c.globalCompositeOperation='lighter';
  glow(ox,oy-38,169,ink,.12);glow(ox,oy,54,ink,.53);
  for(let i=0;i<n;i++){
    const a=2*rnd(i*4)-1,q=rnd(i*4+1),seed=rnd(i*4+2);
    const h=(75+163*q+18*sin(i*43))*(1-.35*a*a)*(1-v*.15);
    const period=Math.sqrt(8*h/711),p=fract(seed+t/period);
    const spread=a*(179+146*q)*(1+pulse*.52)+u*89;
    const oxi=ox+(seed-.5)*11,curve=16*sin(i*41);
    const X=oxi+spread*p+curve*p*p,Y=oy-4*h*p*(1-p);
    const prev=Math.max(0,p-(.006+.028*rnd(4*i+3))*(1-.66*p));
    const tailX=oxi+spread*prev+curve*prev*prev,tailY=oy-4*h*prev*(1-prev);
    c.globalAlpha=(.41+.48*q)*(1-p*p);
    c.strokeStyle=i%7===0?'#fff0b6':i%5===0?'#ffb33c':ink;
    c.lineWidth=(mini?1.32:1)*(.6+1.7*seed);
    c.beginPath();c.moveTo(tailX,tailY);c.lineTo(X,Y);c.stroke();
    if(i%19===0)glow(X,Y,6,ink,.56);
  }
  glow(ox,oy,24,'#fff6b2',.73);c.restore();
});

FX('bloom','grains','Flor áurea','#ff94be','filotaxis girasol pétalos semilla naturaleza brote espiral áurea fibonacci phyllotaxis bloom','Construir una flor de espirales entrelazadas con una sola regla de distribución.','Gira cada semilla unos 137,5 grados respecto de la anterior y usa la raíz del índice como radio.~Estira las semillas exteriores hasta formar pétalos y deja que una onda recorra el disco.~Modifica la orientación de los pétalos con el cursor y abre la flor al pulsar.','Una identidad botánica utiliza la flor animada como sello en la portada de su catálogo.',({c,t,u,v,pulse,ink,mini,sin,cos,sqrt,T,glow})=>{
  const n=mini?450:810,k=mini?1.34:1,ox=300+u*12,oy=180+v*8;
  glow(ox,oy,164,ink,.12);
  for(let i=n;i>0;i--){
    const q=sqrt(i/n),a=i*2.399963229728653+t*.19+.65*u;
    const wave=sin(q*11-t*2.2+1.5*v);
    const r=q*(134+4*wave+13*pulse)+2.2*q*cos(8*a-t);
    const px=ox+cos(a)*r,py=oy+sin(a)*r;
    const rot=a+.5+.47*wave+.4*u-.3*v;
    const w=(1.95+q*1.33+.44*wave)*k,h=(2.37+q**4*10.2+q*2.5)*k;
    c.globalAlpha=.48+.39*q+.13*wave;
    c.fillStyle=i%13===0||q<.19?'#ffe3a1':ink;
    c.beginPath();c.ellipse(px,py,h,w,rot,0,T);c.fill();
    if(q>.38){
      c.globalAlpha=.41;c.fillStyle='#fff5e1';
      c.beginPath();c.ellipse(px+cos(rot)*h*.47,py+sin(rot)*h*.47,h*.46,w*.57,rot,0,T);c.fill();
    }
  }
  c.globalAlpha=1;
});
