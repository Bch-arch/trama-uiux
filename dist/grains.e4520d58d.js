FX("nucleus","grains","Esfera de partículas","#ffffff","núcleo esfera 3d puntos nube fibonacci globo partícula orb ruido giro sphere web efecto animacion canvas bolitas puntos particles pelotitas dot esfera ","Dar volumen a una esfera con puntos de luz que se mueven como una membrana.","Reparte los puntos con el ángulo áureo para evitar que se acumulen en los polos.~Modula el radio con ondas que viajan en distintas direcciones y gira las coordenadas con el puntero.~Proyecta cada punto según su profundidad y aumenta el radio al pulsar.","En la portada de un estudio sonoro, la esfera se expande al iniciar una pista.",({c,t,u,v,pulse,ink,cache,mini,sin,cos,sqrt,abs,exp,max,T,glow})=>{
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
FX("surf","grains","Marea de puntos","#87baff","olas mar agua filas horizonte terreno relieve malla wave dots perspectiva web efecto animacion canvas bolitas puntos particles pelotitas dot esfera ","Crear una superficie ondulante cuya profundidad se distingue por el tamaño y la separación de los puntos.","Traza filas paralelas desde el horizonte hasta el primer plano.~Combina dos olas de distinta longitud y proyecta cada fila con perspectiva.~Desplaza la cresta más cercana al puntero y emite una onda al pulsar.","Una cabecera de datos oceánicos muestra la dirección de la corriente detrás del título.",({c,t,x,y,age,pulse,ink,mini,sin,cos,exp,sqrt,T,clamp,glow})=>{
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
FX("network","grains","Red de nodos","#74efbf","constelaciones enlaces conexiones red líneas aristas neuronas malla plexus network particles web efecto animacion canvas bolitas puntos particles pelotitas dot esfera ","Destacar las relaciones entre puntos cercanos mediante enlaces que se iluminan al acercar el cursor.","Reparte los nodos y mueve cada uno en una trayectoria corta e independiente.~Conecta solo las parejas que estén a menos de un radio de distancia.~Aumenta el brillo de los nodos próximos al puntero y extiende el radio al pulsar.","En un mapa de proyectos, los nodos cercanos al cursor revelan colaboraciones entre equipos.",({c,t,x,y,pulse,ink,mini,sin,cos,sqrt,exp,max,rnd,dot,glow,line})=>{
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