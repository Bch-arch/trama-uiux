FX('knot','space3','Nudo de cromo','#adabff','trébol metal líquido tubo toroidal reflejos mercurio cromo nudo trefoil knot chrome giro','Revelar los cruces de una curva cerrada con los reflejos móviles de un metal pulido.','Traza el nudo con dos ondas de frecuencia distinta y una tercera que eleva cada cruce.~Gira la curva según el puntero y calcula la normal a cada tramo proyectado.~Dibuja el tubo desde el fondo, desplaza los reflejos con la curvatura y ensánchalo al pulsar.','La portada de un estudio de diseño industrial permite girar su emblema metálico con el puntero.',({c,t,u,v,pulse,ink,mini,sin,cos,abs,hypot,min,max,T,rot,glow})=>{
  const n=mini?84:188,points=[],rim=[],order=[];
  const tint=parseInt(ink.slice(1),16),baseColor=[tint>>16,(tint>>8)&255,tint&255];
  const a=.19*sin(t*.55-.56)+.18*u,b=.17*cos(t*.43+1.68)+.19*v,d=t*.26-.29+.2*u;
  let left=3,right=-3,top=3,base=-3;
  for(let i=0;i<n;i++){
    const q=T*i/n;
    let [X,Y,Z]=rot(sin(q)+2*sin(2*q),cos(q)-2*cos(2*q),1.13*sin(3*q),a,b,d);
    const s=1/(1-.044*Z);
    X*=s;Y*=s;
    points.push([X,Y,Z,s]);order.push(i);
    left=min(left,X);right=max(right,X);top=min(top,Y);base=max(base,Y);
  }
  const k=min(58,318/(base-top+1.25)),ox=300-(left+right)*k*.5,oy=180-(top+base)*k*.5;
  glow(300,184,218,ink,.115);
  for(let i=0;i<n;i++){
    const A=points[(i+n-1)%n],B=points[(i+1)%n],[x,y,z,s]=points[i];
    const dx=B[0]-A[0],dy=B[1]-A[1],l=max(.00001,hypot(dx,dy)),r=(.54+.1*pulse)*k*s;
    const X=ox+x*k,Y=oy+y*k,L=dy*r/l,H=-dx*r/l;
    rim.push([X+L,Y+H,X-L,Y-H,dx/l,dy/l,(B[2]-A[2])/l,z]);
  }
  order.sort((i,j)=>points[i][2]-points[j][2]);
  for(const i of order){
    const [x,y,X,Y,dx,dy,dz,z]=rim[i],[p,q,P,Q]=rim[(i+1)%n];
    const h=min(.36,max(-.36,dx*.16+dy*.08+.065*dz));
    const shade=c.createLinearGradient((x+p)*.5,(y+q)*.5,(X+P)*.5,(Y+Q)*.5);
    const edge=.5+h;
    const light=min(1.14,.82+z*.21-.13*dy),flash=max(0,.38*dx-.15*dy)**2;
    const band=(f,col)=>{
      const val=parseInt(col.slice(1),16);
      const channel=(v,k)=>min(255,light*(v+k*flash)|0);
      const rgb='rgb('+channel(val>>16,baseColor[0])+','+channel(val>>8&255,baseColor[1])+','+channel(val&255,baseColor[2])+')';
      shade.addColorStop(f<.5?f*2*edge:1-(1-f)*2*(1-edge),rgb);
    };
    band(0,'#eeeeff');band(.016,ink);band(.056,'#50486d');band(.105,'#14141e');
    band(.145,'#2a2847');band(.149,'#9998dc');band(.19,'#fafbff');
    band(.28,'#c6cbe3');band(.412,'#666687');band(.44,'#f7f8ff');
    band(.49,'#ffffff');band(.506,'#3d3954');band(.532,'#0d0c16');
    band(.62,'#161526');band(.71,ink);band(.775,'#46447b');
    band(.867,'#161525');band(.909,'#88869d');band(.954,'#ffffff');
    band(.979,'#66657f');band(1,ink);
    c.beginPath();
    const extend=(a,b)=>a+.19*(a-b);
    c.moveTo(extend(x,p),extend(y,q));c.lineTo(extend(X,P),extend(Y,Q));
    c.lineTo(extend(P,X),extend(Q,Y));c.lineTo(extend(p,x),extend(q,y));c.closePath();
    c.fillStyle=shade;c.fill();
  }
});

FX('helix','space3','Doble hélice','#54efce','adn genética cadenas biotecnología espiral partículas moléculas hélice dna helix','Dar profundidad a una doble hélice mediante el tamaño y el brillo de sus enlaces.','Distribuye dos cadenas de esferas desfasadas media vuelta alrededor del mismo eje.~Conecta los pares y proyecta cada esfera según su distancia a la cámara.~Ordena los elementos de atrás hacia delante y permite girar la molécula con el puntero.','Una exposición sobre el genoma usa esta hélice en la pantalla de bienvenida.',({c,t,u,v,pulse,ink,sin,cos,exp,T,rnd,rot,project,glow,dot,line})=>{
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

FX('fold','space3','Cinta de Möbius','#ff532d','moebius möbius banda cinta torsión lazo infinito pliegue superficie geometría ribbon','Seguir con la vista una única superficie que parece cambiar de cara al girar.','Dibuja un anillo y haz girar su sección media vuelta a lo largo del recorrido.~Proyecta los bordes de cada tramo y pinta primero los que quedan detrás.~Usa líneas continuas para mostrar la torsión y modifica su ángulo con el puntero.','La portada de un festival de arquitectura convierte su símbolo en una escultura continua.',({c,t,u,v,pulse,ink,mini,sin,cos,abs,min,max,T,rot,project,glow,mix})=>{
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

FX('voxel','space3','Ciudad isométrica','#c2fd63','vóxeles cubos bloques metrópolis arquitectura edificios ciudad mapa isometría voxel skyline','Mostrar el relieve de una ciudad que crece por barrios al pasar el puntero.','Proyecta una cuadrícula en dos ejes diagonales para situar las manzanas.~Combina la altura de cada torre con una onda y la distancia al puntero.~Dibuja las fachadas, las ventanas y el tejado desde el fondo hasta el primer plano.','En un mapa de consumo eléctrico, los edificios de la zona seleccionada se elevan y se iluminan.',({c,t,x,y,u,v,pulse,age,ink,mini,sin,cos,exp,abs,hypot,max,rnd,glow,line,dot,grad})=>{
  const sx=17.4,sy=8.3+v*.81,dy=219+v*6;
  glow(302,182,230,ink,.065);
  function plan(i,j){
    return [300+(i-j)*sx+u*(i+j)*1.24,dy+(i+j)*sy];
  }
  for(let i=-12;i<=12;i++){
    line(...plan(i,-12),...plan(i,12),'#bccfea16',.8);
    line(...plan(-12,i),...plan(12,i),'#bccfea16',.8);
  }
  const quad=(p,q,r,s,col)=>{
    c.beginPath();c.moveTo(...p);c.lineTo(...q);c.lineTo(...r);c.lineTo(...s);c.closePath();
    c.fillStyle=col;c.fill();
  };
  for(let k=-12;k<=12;k++)for(let i=-6;i<=6;i++){
    const j=k-i;
    if(abs(j)>6)continue;
    const id=(i+7)*16+j+7,[a,b]=plan(i,j),d=hypot(a-x,b-y-35);
    const focus=exp(-d*d/6200),delta=42*focus+27*pulse*cos(.04*d-age*10);
    const f=rnd(id*7+33),p=rnd(id+9),r=exp(-.033*(i*i+j*j));
    const h=max(6,9+delta+11*p+(.29+.71*r)*(24+103*f*f*f+17*sin(t*1.52+i*.62+j*.54)));
    const lit=p>.84||focus>.65,off=b-h,w=sx*.86,z=sy*.86;
    const A=[a,off-z],R=[a+w,off],B=[a,off+z],L=[a-w,off];
    const D=[a,b+z];
    quad(L,B,D,[a-w,b],grad(a,off,a,b,lit?ink:'#8a8e9a',lit?'#3c5531':'#252733'));
    quad(B,R,[a+w,b],D,grad(a,off,a,b,lit?'#668740':'#454a5b','#14151d'));
    quad(L,A,R,B,lit?ink:p>.27?'#e1e4eb':'#a2a7ba');
    if(h>30){
      if(f>.67&&p>.43){
        const antenna=8+12*p;
        line(a,off-antenna,a,off,'#dadfe9',1.2);
        dot(a,off-antenna,1.55,ink);
      }
      const gap=mini?7:5.35;
      for(let row=5;row<h-4;row+=gap){
        const bright=sin(id*24+row*13+t)>.74;
        if(p>.53){
          line(a+2,off+z+row-1,a+w-2,off+row+1,bright?ink:'#17182385',1.75);
        }else{
          line(a-w+2,off+row+1,a-2,off+z+row-1,bright?'#ffffffcf':'#181a296b',1.8);
        }
      }
    }
    if(lit)line(...B,...R,'#ffffff9f',.9);
  }
});

FX('geode','space3','Cristal facetado','#fc69c7','gema diamante prisma cristal cuarzo refracción iridiscencia poliedro geoda facetado crystal','Mostrar el cambio de color que produce cada cara de un cristal al girar ante una luz.','Une varios anillos de vértices con triángulos y cierra la figura con dos puntas.~Calcula la orientación de cada faceta con los lados del triángulo.~Mezcla el color de la piedra con la luz según esa orientación y permite inclinarla con el puntero.','Una joyería presenta una talla nueva con una gema que responde al movimiento del dedo.',({c,t,u,v,pulse,ink,sin,cos,hypot,min,max,abs,T,rnd,glow,dot,rot,project,grad})=>{
  const ox=300+u*22,oy=174+v*12+sin(t*1.4)*6;
  glow(ox,oy,207,ink,.23);glow(ox+66,oy-42,135,'#548bff',.17);
  const N=7,polys=[],angle=t*.42+u*1.34;
  const point=(X,Y,Z)=>rot(X,Y,Z,angle,-.17+.38*v+.2*sin(t*.7),.24+.18*cos(.63*t)+u*.12);
  const tier=(h,r,a)=>Array.from({length:N},(_,i)=>{
    const q=T*(i+a)/N,w=r*(1+.12*rnd(i+1)+.15*pulse);
    return point(cos(q)*w,h+sin(5*i+a)*11,sin(q)*w);
  });
  const north=point(0,-143,0),south=point(0,153,0);
  const top=tier(-63,75,.14),mid=tier(3,96,.5),bot=tier(69,63,-.03);
  const tri=(a,b,d)=>polys.push([a,b,d,(a[2]+b[2]+d[2])/3]);
  for(let i=0;i<N;i++){
    const j=(i+1)%N;
    tri(north,top[j],top[i]);tri(south,bot[i],bot[j]);
    for(const [m,n] of [[top,mid],[mid,bot]]){
      tri(m[i],m[j],n[i]);tri(n[i],m[j],n[j]);
    }
  }
  const sparkle=(x,y,s)=>{
    glow(x,y,s*3,ink,.25);
    c.beginPath();
    c.moveTo(x,y-s);c.quadraticCurveTo(x,y,x+s*.64,y);c.quadraticCurveTo(x,y,x,y+s);
    c.quadraticCurveTo(x,y,x-s*.64,y);c.quadraticCurveTo(x,y,x,y-s);c.fillStyle='#fff7fc';c.fill();
  };
  for(let i=0;i<40;i++){
    const a=i*4.22+.07*t,w=138+88*rnd(i*8);
    const x=ox+w*cos(a),y=oy+w*.7*sin(a);
    if(i%6)dot(x,y,.68+rnd(i*31),ink+'80');else sparkle(x,y,4.5+3.5*sin(i+t*2));
  }
  polys.sort((a,b)=>a[3]-b[3]);
  const flares=[];
  for(const [a,b,d,z] of polys){
    const p=project(a,ox,oy),q=project(b,ox,oy),r=project(d,ox,oy);
    const A=b.map((v,i)=>v-a[i]),B=d.map((v,i)=>v-a[i]);
    const X=A[1]*B[2]-A[2]*B[1],Y=A[2]*B[0]-A[0]*B[2],Z=A[0]*B[1]-A[1]*B[0],len=hypot(X,Y,Z);
    const l=abs((.44*X-.54*Y+.72*Z)/len),f=abs((-.8*X-.52*Y+.22*Z)/len);
    const g=grad(p[0],p[1],(q[0]+r[0])/2,(q[1]+r[1])/2,
      f>.79?'#fff1db':l>.65?'#bbceff':'#653bca',f>l?ink:'#3a229b',l>.83?'#ffe4f9':f>.42?'#4e60fa':ink);
    c.beginPath();c.moveTo(...p.slice(0,2));c.lineTo(...q.slice(0,2));c.lineTo(...r.slice(0,2));c.closePath();
    c.fillStyle=g;c.fill();
    c.fillStyle='rgba(18,0,43,'+max(0,.61-.53*l-.3*f)+')';c.fill();
    c.fillStyle='rgba(255,254,235,'+min(.88,.88*l**13)+')';c.fill();
    c.strokeStyle='#feecff66';c.lineWidth=1.04;c.stroke();
    if(l>.88&&z>0)flares.push([q[0],q[1],(l-.88)*136]);
  }
  for(const p of flares)sparkle(...p);
  sparkle(...project(north,ox,oy).slice(0,2),12+4*sin(t*2));
});

FX('portal','space3','Túnel de luz','#578aff','túnel portal vórtice viaje espacial agujero de gusano perspectiva velocidad neón malla warp tunnel','Crear la sensación de avanzar por un túnel luminoso que se curva al mover el puntero.','Proyecta anillos de radio creciente alrededor de un punto de fuga móvil.~Une los mismos puntos de cada anillo para formar la malla curva.~Desplaza las luces hacia la cámara y acelera el recorrido al pulsar.','Un juego de carreras utiliza el túnel como transición hacia el circuito elegido.',({c,t,u,v,pulse,ink,mini,sin,cos,exp,T,fract,rnd,clamp,glow,line,ring,rect})=>{
  rect(0,0,600,360,'#040712');
  const phase=.19*t-.19*pulse,dx=77*sin(.77*t+.83)+u*90,dy=50*cos(.92*t)+v*68;
  const path=f=>{
    const r=12*exp(3.84*f),m=exp(-r/122);
    return [300+dx*m+sin(r*.008+t*.72)*r*.36,180+dy*m+cos(r*.009-t*.55)*r*.21,r];
  };
  const pt=(f,a)=>{
    const [x,y,r]=path(f),b=a+1.26*f+.22*sin(t*.5+3*f)+u*.46;
    return [x+cos(b)*r,y+sin(b)*r];
  };
  const [x,y]=path(0);
  glow(x,y,319,ink,.36);glow(x,y,96,ink,.68);
  c.globalCompositeOperation='lighter';
  const N=mini?18:32;
  for(let j=0;j<N;j++){
    const a=T*j/N;
    c.beginPath();
    for(let i=0;i<=72;i++){
      const p=pt(i/72,a);
      if(i)c.lineTo(...p);else c.moveTo(...p);
    }
    c.lineWidth=j%3?1:1.45;c.strokeStyle=ink+(j%3?'5e':'9e');c.stroke();
  }
  for(let i=0;i<36;i++){
    const f=fract(i/36+phase),[a,b,r]=path(f),bright=i%6===0;
    c.globalAlpha=clamp(f*8)*clamp((1-f)*10);
    if(bright){
      ring(a,b,r,ink+'18',r*.1);
      ring(a,b,r,ink+'66',r*.028);
    }
    ring(a,b,r,bright?'#b9dcff':ink+'99',.32+r*(bright?.012:.0055));
  }
  for(let i=0;i<118;i++){
    const f=fract(rnd(i)+phase*(1.25+1.9*rnd(i+78))),a=T*rnd(i*8+12);
    c.globalAlpha=clamp((f-.14)*1.65);
    line(...pt(f,a),...pt(f-.007-f*.05*rnd(i+567),a),i%4?ink:'#a5eaff',.5+2.1*f*f);
  }
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  glow(x,y,18,'#03040e',.92);
});

FX('gyro','space3','Giroscopio','#f6b748','órbita aros armilar orbital esfera mecánica brújula círculos anillos giroscopio gyro','Hacer visible la inclinación de varios ejes de giro alrededor de un núcleo común.','Construye tres aros concéntricos y asigna a cada uno un eje de rotación distinto.~Ordena sus segmentos por profundidad para que pasen delante y detrás del núcleo.~Inclina el conjunto con el puntero y dibuja pequeñas marcas en los aros.','El panel de un satélite representa con estos aros los cambios de orientación de la nave.',({c,t,u,v,pulse,ink,mini,sin,cos,T,rot,project,glow,line,ring,dot,grad})=>{
  const ox=300+18*u,oy=180+12*v,arcs=[],n=mini?108:162;
  glow(ox,oy,202,ink,.128);
  for(let j=0;j<72;j++){
    const a=j*T/72+.035*t,K=j%6?162:168;
    line(ox+cos(a)*159,oy+sin(a)*159,ox+cos(a)*K,oy+sin(a)*K,ink+(j%6?'55':'bb'),1);
  }
  ring(ox,oy,153,ink+'24');
  for(let i=0;i<3;i++){
    const rad=139-29*i+6*pulse,yaw=.88*sin(t*.57+i*2.37)+u*.69,
      tilt=.94*cos(t*.64+i*1.94)+v*.55,roll=t*(i===1?-.5:.32)+i*1.25;
    let prev;
    for(let j=0;j<=n;j++){
      const q=T*j/n+t*.56,A=rot(rad*cos(q),rad*sin(q),0,yaw,tilt,roll);
      const [x,y,k]=project(A,ox,oy,730),p={x,y,k,z:A[2]};
      if(j)arcs.push({p,q:prev,z:(prev.z+p.z)/2,i,j});
      prev=p;
    }
  }
  arcs.push({z:0,core:true});arcs.sort((a,b)=>a.z-b.z);
  c.lineCap='butt';
  const metal=grad(ox-130,oy+56,ox+120,oy-75,'#79471c',ink,'#ffefd3',ink,'#905728',ink,'#fff4ce');
  for(const {p,q,z,i,j,core} of arcs){
    if(core){
      const r=39+8*pulse;
      glow(ox,oy,86,ink,.32);
      const g=c.createRadialGradient(ox-r*.34,oy-r*.54,r*.07,ox,oy,r);
      g.addColorStop(0,'#fffdf5');g.addColorStop(.21,'#ffedbf');g.addColorStop(.42,ink);
      g.addColorStop(.82,'#612807');g.addColorStop(.95,'#ae611b');g.addColorStop(1,'#fff4cf');
      dot(ox,oy,r,g);continue;
    }
    const w=(i===0?10:8)*p.k,dx=p.x-q.x,dy=p.y-q.y,l=Math.hypot(dx,dy)||1;
    const nx=dy/l,ny=-dx/l;
    const band=(offset,width,col)=>{
      const x=p.x+nx*offset*w,y=p.y+ny*offset*w;
      line(x+dx*.17,y+dy*.17,x-dx*1.17,y-dy*1.17,col,width*w);
    };
    band(0,1.07,z<0?'#8e5628':metal);
    band(-.34,.19,z<0?'#d6a061':'#fff2cd');
    band(.23,.22,z<0?'#553117':'#9f5b21');
    if(j%(n/6)===0){
      const w=6*p.k;
      dot(p.x,p.y,w*1.13,'#412718');dot(p.x,p.y,w,ink);
      dot(p.x-.8,p.y-1.6,w*.5,'#ffefd2');dot(p.x,p.y,w*.35,'#6e4125');
    }
  }
});

FX('archive','space3','Archivo de carteles','#485dff','galería carrusel póster editorial carteles archivo portafolio carátulas colección tarjetas perspectiva coverflow slider','Explorar una colección de carteles sin perder de vista las obras contiguas.','Distribuye los carteles a intervalos iguales y recicla los que salen de la escena.~Reduce el ancho, la altura y la luz de cada pieza en función de su distancia al centro.~Ajusta la posición con el puntero y vuelve a la primera obra al pulsar.','Un estudio gráfico presenta los carteles de su última temporada en un carrusel de proyectos.',({c,t,u,v,pulse,ink,sin,abs,exp,T,fract,clamp,rect,line,label,dot,glow})=>{
  const travel=(t-.78)*.31+1.25*u*(1-pulse),cards=[];
  const titles=['Forma','Luz','Onda','Pulso','Eco','Plano','Ritmo'];
  const colors=[ink,'#efe3c8','#ffa9ca','#bdec56','#794cf4','#82ded7','#ff502b'];
  const paint=(i)=>{
    const bg=colors[i],fg=i===0||i===4?'#fcf7ea':'#171719';
    rect(-90,-125,180,250,bg);
    c.save();c.translate(-78,-92);c.font='800 49px Arial';
    c.scale(155/c.measureText(titles[i]).width,1);
    label(titles[i],0,0,49,fg,'Arial',800,'left');c.restore();
    line(-78,-62,78,-62,fg,1.3);
    label('SERIE  0'+(i+1),-78,-51,8,fg,'Arial',700,'left');
    label('GALERÍA',78,-51,8,fg,'Arial',700,'right');
    c.save();c.translate(0,32);
    if(i===0||i===3){
      for(let j=0;j<32;j++){
        c.rotate(T/32);
        rect(-4.5,-72,9,50,fg,4.5);
      }
      dot(0,0,11,fg);
    }else if(i===1||i===5){
      for(let j=0;j<5;j++){
        dot(0,24-j*14,49,fg);
        if(j<4)dot(0,16-j*14,49,bg);
      }
    }else if(i===6||i===4){
      for(let j=0;j<18;j++){
        c.beginPath();c.ellipse(0,0,72,24,j*T/36,0,T);c.lineWidth=2.5;c.strokeStyle=fg;c.stroke();
      }
    }else{
      for(let j=0;j<7;j++)rect(-64+19*j,-41+26*sin(1.12*j),13,87,fg,6.5);
    }
    c.restore();line(-77,111,77,111,fg,1.3);
  };
  glow(300,183,267,ink,.155);
  for(let i=0;i<7;i++){
    const d=7*(fract((i-travel)/7+.5)-.5);
    cards.push({d,i});
  }
  cards.sort((a,b)=>abs(b.d)-abs(a.d));
  for(const {d,i} of cards){
    const a=abs(d),f=1-exp(-1.36*a),k=1-.102*a,sgn=d<0?-1:1;
    const x=300+sgn*(125*f+67*a),y=180+v*(9-5*a);
    c.save();c.translate(x,y);
    c.transform(k*(1-.42*f),.235*sgn*f+v*.043,0,k,0,0);
    c.globalAlpha=clamp((3.5-a)*1.8);
    rect(-94,-128,188,256,'#11111191');
    paint(i);
    rect(-90,-125,180,250,'rgba(7,8,12,'+(.14*a)+')');
    c.restore();
  }
});
