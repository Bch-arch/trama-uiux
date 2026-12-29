FX("helix","space3","Doble hélice","#54efce","adn genética cadenas biotecnología espiral partículas moléculas hélice dna helix web efecto animacion canvas ","Dar profundidad a una doble hélice mediante el tamaño y el brillo de sus enlaces.","Distribuye dos cadenas de esferas desfasadas media vuelta alrededor del mismo eje.~Conecta los pares y proyecta cada esfera según su distancia a la cámara.~Ordena los elementos de atrás hacia delante y permite girar la molécula con el puntero.","Una exposición sobre el genoma usa esta hélice en la pantalla de bienvenida.",({c,t,u,v,pulse,ink,sin,cos,exp,T,rnd,rot,project,glow,dot,line})=>{
  const parts=[],X=300+u*28,Y=180+v*24,tilt=-.33+.16*v;
  glow(X,Y,332,ink,.12);
  for(let i=0;i<90;i++){
    const r=rnd(i+1);
    c.globalAlpha=r*.24;dot(600*rnd(i+89)+r*24*u,185+203*sin(rnd(i+300)*T+t*.067),r*r*3,ink);
  }
  c.globalAlpha=1;
  function bead(x,y,r,col){
    const g=c.createRadialGradient(x-r*.34,y-r*.46,r*.08,x,y,r);
    g.addColorStop(0,'#ffffff');g.addColorStop(.24,col);g.addColorStop(.66,col+'bb');
    g.addColorStop(.88,'#0a2432');g.addColorStop(1,col);
    dot(x,y,r,g);dot(x-r*.32,y-r*.48,r*.13,'#ffffff');
  }
  const prev=[];
  for(let j=-31;j<=31;j++){
    const a=j*.257+1.14*t+u*1.75-.24,h=78+v*13+pulse*22;
    const twins=[];
    for(let side=0;side<2;side++){
      const sign=1-2*side,b=side?'#cae0ff':ink;
      const A=rot(j*13,sign*h*sin(a),sign*h*cos(a),.04+.14*u,0,tilt);
      const [x,y,s]=project(A,X,Y,465);
      const p={x,y,z:A[2],s,b};twins.push(p);
      if(prev[side])parts.push({z:(p.z+prev[side].z)/2-1,p,q:prev[side],w:6,b});
      prev[side]=p;
      parts.push({z:p.z,p});
    }
    if(!(j%2)){
      const [p,q]=twins;
      for(let k=0;k<2;k++)parts.push({p:twins[k],q:{x:(p.x+q.x)/2,y:(p.y+q.y)/2},b:twins[k].b,w:3.1,z:twins[k].z*.5-3});
    }
  }
  parts.sort((a,b)=>a.z-b.z);
  for(const {p,q,z,b,w} of parts){
    if(p.x<-75||p.x>675)continue;
    c.globalAlpha=.29+.71/(1+exp(-.042*z));
    if(q)line(p.x,p.y,q.x,q.y,b,w*p.s);
    else {
      if(z>42)glow(p.x,p.y,26,p.b,.23);
      bead(p.x,p.y,p.s*8.1,p.b);
    }
  }
  c.globalAlpha=1;
});
FX("fold","space3","Cinta de Möbius","#ff532d","moebius möbius banda cinta torsión lazo infinito pliegue superficie geometría ribbon web efecto animacion canvas ","Seguir con la vista una única superficie que parece cambiar de cara al girar.","Dibuja un anillo y haz girar su sección media vuelta a lo largo del recorrido.~Proyecta los bordes de cada tramo y pinta primero los que quedan detrás.~Usa líneas continuas para mostrar la torsión y modifica su ángulo con el puntero.","La portada de un festival de arquitectura convierte su símbolo en una escultura continua.",({c,t,u,v,pulse,ink,mini,sin,cos,abs,min,max,T,rot,project,glow,mix})=>{
  const n=mini?91:192,bands=[],pitch=.97+v*.3+.11*sin(t*.56),turn=t*.47+.85*u;
  glow(300,190,246,ink,.11);
  for(let i=0;i<=n;i++){
    const a=i*T/n,b=a*.5+turn,w=59+12*pulse;
    const edge=k=>{
      const r=157+k*w*cos(b);
      const p=rot(r*cos(a),r*sin(a),w*k*sin(b),.17*sin(t*.38)+u*.29,pitch,-.3+.16*v);
      const [x,y]=project(p,300,179,740);return [x,y,p[2]];
    };
    const A=edge(-1),B=edge(1);
    bands.push({A,B,z:(A[2]+B[2])*.5,b,a});
  }
  const tint=parseInt(ink.slice(1),16),rgb=[tint>>16,tint>>8&255,tint&255];
  const faces=bands.slice(0,-1).map((e,i)=>({...e,f:bands[i+1]})).sort((a,b)=>a.z-b.z);
  for(const {A,B,z,b,a,f} of faces){
    const light=abs(cos(a*1.5+turn-1.64)),shine=light**12;
    const lum=.34+.51*light+.17*z/180;
    const color=(k,w)=>'rgb('+rgb.map((v,j)=>min(255,max(0,v*lum*k+(j===2?163:238)*w))|0).join(',')+')';
    const g=c.createLinearGradient(A[0],A[1],B[0],B[1]);
    const face=color(1,.37*shine),dark=color(.74,.22*shine);
    g.addColorStop(0,face);
    for(let j=1;j<9;j++){
      const p=j/9;
      g.addColorStop(p-.017,face);g.addColorStop(p,dark);g.addColorStop(p+.017,face);
    }
    g.addColorStop(1,face);
    const edge=(p,q)=>[p[0]+.24*(p[0]-q[0]),p[1]+.24*(p[1]-q[1])];
    c.beginPath();c.moveTo(...edge(A,f.A));c.lineTo(...edge(B,f.B));
    c.lineTo(...edge(f.B,B));c.lineTo(...edge(f.A,A));c.closePath();
    c.fillStyle=g;c.fill();
  }
});