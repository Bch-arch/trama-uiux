FX('silk','surfaces','Seda líquida','#e5e9f0','fondo seda metal plata satén ondas cintas tela reflejos liquid silk','Sugiere la textura del satén con pliegues de luz que siguen al puntero.','Traza una curva amplia que cruce la pantalla en diagonal.~Abre sus extremos en un abanico de hilos y concentra el brillo donde se juntan.~Desplaza los puntos de control con el puntero y conserva el movimiento suave al soltarlo.','Una firma de joyería presenta su colección de plata sobre una cinta que ondula al mover el cursor.',({c,t,u,v,pulse,ink,mini,rect,grad,sin,cos,exp})=>{
  rect(0,0,600,360,'#030305');
  const a=sin(t*.64+u*.8), b=cos(t*.49+v*.65), d=sin(t*.77-v*.9);
  const n=mini?38:98;
  c.globalCompositeOperation=mini?'lighter':'screen';
  c.lineWidth=mini?5.6:2.42;
  for(let k=0;k<3;k++){
    c.strokeStyle=k===0?grad(0,0,600,0,'#aaaab3','#373940','#797c84','#bbbbc1'):k===1?grad(0,0,600,0,'#606167','#b9b9c2','#71737c','#e3e5eb'):grad(0,0,600,0,'#a0a1aa','#ffffff',ink,'#e0e3ea','#ffffff');
    for(let i=0;i<=n;i++){
      const p=i/n, s=p-.5,fold=sin(p*5.6+.8*a);
      const shine=exp(-((p-.22-.05*b)**2)*105)+.45*exp(-((p-.8)**2)*205);
      c.globalAlpha=(.029+.33*shine+.14*p**9)*(1+.18*sin(i*11.5))*(k===2 ? 1.46 : k===1 ? .55 : .78);
      c.beginPath();
      if(k===0){
        const X=300+90*p+58*a,Y=100+95*s+35*d;
        c.moveTo(-25,20+228*p);
        c.bezierCurveTo(150,248+145*s,X-118,Y+85+88*s,X,Y);
        c.bezierCurveTo(X+118,Y-85-88*s,490,130+95*p,640,-35+170*s);
      }else if(k===1){
        const X=315-120*s+43*d,Y=219+58*s+31*b+32*fold;
        c.moveTo(-25,115+169*p-24*d);
        c.bezierCurveTo(180,356-208*p,X-95,Y-78-104*s,X,Y);
        c.bezierCurveTo(X+95,Y+78+104*s,415,475-265*p-115*fold,650,145+185*s-25*a);
      }else{
        const X=295+135*s+26*fold+46*a+33*u,Y=167+78*s-48*fold+31*d+27*v;
        const slope=83-178*s+32*b+45*pulse;
        c.moveTo(-38,332+263*s-33*b);
        c.bezierCurveTo(94,180-230*s-33*a+110*fold,X-105,Y+slope,X,Y);
        c.bezierCurveTo(X+105,Y-slope,465,-86+464*p+55*a-106*fold,638,56+186*s-60*d);
      }
      c.stroke();
    }
  }
});

FX('polar','surfaces','Aurora boreal','#69ffad','fondo cielo aurora boreal luces del norte cortina estrellas verde turquesa','Recrea una aurora con haces de distinta longitud que se pliegan bajo el puntero.','Elige un cielo azul oscuro y distribuye estrellas a varias alturas.~Sigue una curva ondulada con franjas que pasen de verde a violeta.~Cambia la altura y la inclinación de las franjas según el movimiento del puntero.','En la portada de una guía de Islandia, el visitante mueve la aurora sobre el horizonte.',({c,t,u,v,pulse,ink,mini,rect,grad,glow,sin,cos,stars,rnd})=>{
  rect(0,0,600,360,grad(0,0,0,360,'#020613','#031524','#103952','#34536a'));
  stars(mini?110:250,'#dbf7ff');
  c.globalCompositeOperation='lighter';
  glow(160,124,253,'#126464',.5);
  glow(420,145,275,'#343984',.48);
  const step=mini?6:3;
  for(let k=0;k<2;k++){
    for(let i=-100;i<705;i+=step){
      const a=i*.011+t*.39+u*.8+2.6*k;
      const f=sin(a*1.8+cos(a*.86)*2.7+.81*t);
      const X=i+24*f+19*sin(a*1.3+t*.25);
      const Y=123+72*k+45*sin(a)+32*f+21*sin(a*2.4-t*.42)+v*31-.11*(i-300);
      const h=147+66*cos(a+f)+38*rnd(i+300)+pulse*94;
      const w=16+44*u+19*sin(a+2.5);
      const g=c.createLinearGradient(X,Y+33,X+w,Y-h);
      g.addColorStop(0,'#4bd8d500');
      g.addColorStop(.21,k ? ink : '#a686fc');
      g.addColorStop(.31,k ? '#16e58a' : '#775af8');
      g.addColorStop(.58,k ? '#34cfcf65' : '#736efa65');
      g.addColorStop(1,'#b16dff00');
      c.globalAlpha=(1.2+.4*cos(a*3.4+t))*(.087+.042*sin(a+1.8)+.035*rnd(i+214))*(k ? 1 : .63);
      c.strokeStyle=g;
      c.lineWidth=step*4.6;
      c.beginPath();
      c.moveTo(X,Y+33);
      c.lineTo(X+w,Y-h);
      c.stroke();
    }
  }
  c.globalAlpha=1;
  c.globalCompositeOperation='source-over';
  for(let k=0;k<3;k++){
    c.fillStyle=['#172939','#0a1926','#040a12'][k];
    c.beginPath();
    c.moveTo(0,360);
    for(let i=0;i<=600;i+=3){
      const z=i-9*k*u+136*k;
      c.lineTo(i,284+k*26+15*sin(z*.012)+12*cos(z*.026)+5*sin(z*.061)+4*rnd(i));
    }
    c.lineTo(600,360);
    c.fill();
  }
});

FX('eclipse','surfaces','Eclipse solar','#ff803b','fondo espacial corona sol eclipse fuego halo destello órbita','Dirige la mirada hacia un disco oscuro rodeado por una corona de luz.','Concentra un degradado cálido en el borde de un círculo.~Cubre el centro con un disco ligeramente descentrado.~Haz que el punto más luminoso recorra la corona al mover el puntero.','Un planetario anuncia la próxima sesión de astronomía con un eclipse que se ilumina al tocarlo.',({c,t,u,v,pulse,ink,mini,rect,dot,ring,line,glow,grad,stars,sin,cos,rnd,T})=>{
  const X=300+u*24,Y=180+v*14,R=97+3*sin(t*.5)+pulse*8;
  const angle=t*.42-.96+u*1.7+v*1.1,dx=cos(angle),dy=sin(angle);
  rect(0,0,600,360,'#050407');
  stars(mini?105:220,'#ffceae');
  c.globalCompositeOperation='lighter';
  glow(X,Y,265,ink,.24);
  glow(X+83*dx,Y+83*dy,205,'#f04a15',.4);
  const halo=c.createRadialGradient(X,Y,R-2,X,Y,R+92);
  for(const [p,color] of [[0,'#ffefc0'],[.038,'#ffab5c'],[.11,'#fc5411ad'],[.32,'#ec410b47'],[1,'#ee250000']]) halo.addColorStop(p,color);
  dot(X,Y,R+92,halo);
  const n=mini?210:480;
  for(let i=0;i<n;i++){
    const a=T*i/n,r=rnd(i),p=sin(a*19+t)*.5+.5,q=.5+.5*sin(a*9-t*.75);
    const size=R+3+(18+50*p+58*q)*r**4;
    c.globalAlpha=(.015+.13*rnd(i+74))*(1.1-.68*r);
    line(X+R*cos(a),Y+R*sin(a),X+size*cos(a+.013*q),Y+size*sin(a+.013*q),ink,1+3*r);
  }
  c.globalAlpha=1;
  ring(X,Y,R,'#ffc473',3);
  ring(X,Y,R+1,'#fffce3',1.3,angle-.7,angle+.7);
  c.globalCompositeOperation='source-over';
  dot(X-dx*2.1,Y-dy*2.1,R,grad(X-88*dx,Y-88*dy,X+97*dx,Y+97*dy,'#030205','#080608','#1a0b09'));
  ring(X-dx*2.1,Y-dy*2.1,R,'#ffb048ad',.85);
  c.globalCompositeOperation='lighter';
  const A=X+R*dx,B=Y+R*dy;
  glow(A,B,88+48*pulse,'#ff5417',.74);
  glow(A,B,37,'#ffcb6a',.97);
  glow(A,B,11,'#fff7de',1);
  c.translate(A,B);
  c.scale(1,.023);
  glow(0,0,147,'#ffba69',.86);
});

FX('relief','surfaces','Relieve vivo','#d6ff77','fondo mapa topográfico terreno curvas de nivel montaña topografía ondas','Muestra cómo cambia el relieve de un terreno al levantar una cumbre bajo el puntero.','Calcula una altura para cada punto de una malla.~Une los puntos que comparten altitud y destaca una curva de cada cinco.~Suma una elevación suave alrededor del cursor y actualiza las curvas vecinas.','Una tienda de senderismo transforma el fondo del catálogo en un mapa al explorar cada ruta.',({c,t,x,y,pulse,ink,mini,cache,rect,grad,glow,sin,cos,floor,min,max,exp})=>{
  rect(0,0,600,360,grad(0,0,530,360,'#0b1c1a','#122d28','#051310'));
  glow(x,y,150,ink,.12);
  const h=mini?12:6,N=600/h+1,M=360/h+1;
  if(cache.heights?.length!==M*N) cache.heights=new Float32Array(M*N);
  const z=cache.heights;
  for(let j=0;j<M;j++){
    for(let i=0;i<N;i++){
      const X=i*h,Y=j*h,d=(X-x)**2+(Y-y)**2;
      const a=X*.019+.8*sin(Y*.02+t*.23), b=Y*.026+.56*cos(X*.018+t*.27);
      z[j*N+i]=4.6*sin(a+.19*t)+3.2*cos(b-.21*t)+2.15*sin(.7*a+b)+.68*cos(a*2.3-b*1.48+.43*t)+(14+9*pulse)*exp(-d/5650);
    }
  }
  c.lineCap='round';
  for(let bold=0;bold<2;bold++){
    c.beginPath();
    for(let j=0;j<M-1;j++){
      for(let i=0;i<N-1;i++){
        const n=j*N+i,A=z[n],B=z[n+1],C=z[n+N+1],D=z[n+N],X=i*h,Y=j*h;
        const hi=max(A,B,C,D);
        for(let m=floor(min(A,B,C,D))+1;m<=hi;m++){
          if((m%5===0)!==!!bold) continue;
          let first=true;
          function point(a,b){
            if(first) c.moveTo(a,b);
            else c.lineTo(a,b);
            first=!first;
          }
          if((A<m)!==(B<m)) point(X+h*(m-A)/(B-A),Y);
          if((B<m)!==(C<m)) point(X+h,Y+h*(m-B)/(C-B));
          if((C<m)!==(D<m)) point(X+h*(m-D)/(C-D),Y+h);
          if((D<m)!==(A<m)) point(X,Y+h*(m-A)/(D-A));
        }
      }
    }
    c.strokeStyle=bold?ink:grad(0,40,600,295,'#65b396','#c8f689','#63be99');
    c.globalAlpha=bold ? .91 : .65;
    c.lineWidth=bold ? 1.47 : .83;
    c.stroke();
  }
  c.globalAlpha=1;
  for(let i=30;i<600;i+=90) for(let j=34;j<360;j+=90){
    rect(i-3.5,j-.5,7,1,'#f7ffcb7d');
    rect(i-.5,j-3.5,1,7,'#f7ffcb7d');
  }
});

FX('moire','surfaces','Efecto moiré','#ffd4bd','fondo muaré moiré moire ilusión óptica interferencia círculos tramas op art','Genera ondas de interferencia al cruzar dos tramas de líneas regulares.','Traza una serie de elipses concéntricas con una separación constante.~Superpón otra serie con el eje ligeramente girado.~Desplaza los centros en sentidos opuestos y suaviza el contraste si las líneas vibran.','Un festival de arte óptico anima su cartel digital al desplazar dos tramas con el cursor.',({c,t,u,v,ink,pulse,rect,grad,cos,sin,T})=>{
  rect(0,0,600,360,grad(0,0,540,360,'#1d081b','#5a0d30','#1b0819'));
  for(let k=0;k<2;k++){
    const turn=-.48+.14*sin(t*.31)+k*(.11+u*.12+.08*cos(t*.43));
    const X=300+(k?1:-1)*(13+7*cos(t*.36)+13*u),Y=180+(k?1:-1)*(3+14*v+10*sin(t*.38));
    c.beginPath();
    for(let i=1;i<=65;i++){
      const r=i*(8.6+.13*k+.6*pulse);
      c.moveTo(X+r*1.23*cos(turn),Y+r*1.23*sin(turn));
      c.ellipse(X,Y,r*1.23,r*.92,turn,0,T);
    }
    c.strokeStyle=k ? grad(0,0,600,320,'#f47387',ink,'#fe7c64') : grad(60,300,520,70,'#fc8869','#ffd499','#ff5466');
    c.lineWidth=3.95;
    c.globalAlpha=.91;
    c.stroke();
  }
});

FX('gridfall','surfaces','Retícula gravitatoria','#81eaff','fondo retícula malla red rejilla cuadrícula gravedad distorsión cursor deformación imán','Simula el peso del cursor sobre una malla elástica iluminada.','Dibuja una retícula y divide cada segmento en tramos cortos.~Acerca los tramos al cursor según la distancia al centro de atracción.~Desplaza los nudos hacia abajo y añade una onda al pulsar.','En la web de un estudio de tecnología, la malla se hunde al pasar el cursor por la portada.',({c,t,x,y,ink,pulse,mini,rect,glow,dot,grad,sin,cos,exp,sqrt})=>{
  rect(0,0,600,360,grad(40,25,520,370,'#040723','#0c1142','#060724'));
  const X=x,Y=y-75-26*pulse,r=107+7*sin(.8*t)+23*pulse;
  const color=c.createRadialGradient(X,y-7,4,X,y-27,350);
  color.addColorStop(0,'#f6ffff');
  color.addColorStop(.19,ink);
  color.addColorStop(.46,'#4c66fa');
  color.addColorStop(1,'#31347d');
  glow(X,y-10,185,'#293ef3',.45);
  const warp=(a,b)=>{
    const dx=a-X,dy=b-Y,d2=dx*dx+dy*dy;
    const h=exp(-d2/(r*r));
    const f=h*(.65+.045*sin(t*2)+pulse*.34*cos(.09*sqrt(d2)-pulse*10));
    return [a-dx*f+5*sin(.015*b+.6*t),b-dy*f+h*(90+26*pulse)+6*cos(.018*a-t*.57)];
  };
  c.beginPath();
  const step=mini?8:4;
  for(let i=-60;i<=660;i+=20){
    c.moveTo(...warp(i,-180));
    for(let j=-180+step;j<=400;j+=step) c.lineTo(...warp(i,j));
  }
  for(let j=-180;j<=400;j+=20){
    c.moveTo(...warp(-60,j));
    for(let i=-60+step;i<=660;i+=step) c.lineTo(...warp(i,j));
  }
  c.strokeStyle=color;
  c.lineWidth=1.05;
  c.stroke();
  c.globalCompositeOperation='lighter';
  for(let i=0;i<=600;i+=40) for(let j=0;j<=360;j+=40){
    const [a,b]=warp(i,j);
    dot(a,b,1.1+.45*sin(t+i+j),color);
  }
  glow(X,y,60,ink,.47);
  glow(X,y,23,'#d9faff',.67);
});

FX('northern','surfaces','Prisma de luz','#a2d5ff','fondo prisma refracción vidrio acanalado luz espectro arcoíris dispersión cristal','Separa un haz de luz en franjas de color al cruzar una lámina de vidrio acanalado.','Dirige un haz blanco hacia el centro del cristal.~Desvía cada color en un ángulo distinto al salir de la lámina.~Alterna luces y sombras en las estrías y varía la incidencia con el puntero.','Una exposición de diseño y óptica usa el movimiento del cursor para abrir el espectro de su portada.',({c,t,u,v,pulse,ink,mini,rect,grad,glow,sin,cos,exp})=>{
  rect(0,0,600,360,'#04060c');
  const bend=.08+.27*sin(t*.57)+v*.6,shift=32*u+26*cos(t*.45);
  c.translate(295+shift,178+v*24);
  c.rotate(-.22+.1*sin(t*.42)+.19*u);
  c.globalCompositeOperation='lighter';
  glow(0,0,235,'#193e83',.45);
  const n=mini?104:181;
  for(let i=0;i<=n;i++){
    const p=i/n,s=p-.5;
    const start=97*bend+s*56;
    const end=-(182+95*pulse)*bend+s*(471+132*pulse);
    c.beginPath();
    c.moveTo(-520,175*bend+s*100);
    c.bezierCurveTo(-250,start-24*s,-162,start,-78,start);
    c.strokeStyle=grad(-405,0,-78,0,'#375783','#b6d8ff');
    c.lineWidth=mini?7:4;
    c.globalAlpha=.011+.053*exp(-s*s*28)+.007*sin(p*97+t);
    c.stroke();
    c.beginPath();
    c.moveTo(-78,start);
    c.lineTo(75,-9*bend+83*s);
    c.bezierCurveTo(224,-80*bend+s*184,291,end*.83,530,end);
    const hue='hsl('+p*295+',100%,53%)';
    c.strokeStyle=grad(-80,0,386,0,'#0c1018',hue,hue,hue,'#000000');
    c.globalAlpha=(.081+.027*exp(-s*s*28)+.025*sin(p*97+t))*(1.14-.75*(2*s)**6);
    c.stroke();
  }
  c.globalAlpha=1;
  glow(-70,100*bend,121,ink,.57);
  c.globalCompositeOperation='source-over';
  for(let i=-5;i<5;i++){
    const a=i*17;
    const light=grad(a,0,a+17,0,'#00041098','#0c0c1f3a','#ffffff08','#cffaff33','#07172248','#020716b8');
    rect(a,-340,17,680,light);
    const h=53+15*sin(i*.77+t*.5);
    c.globalCompositeOperation='lighter';
    c.save();
    c.translate(a+10,34*bend-14*bend*i);
    c.scale(.14,1);
    glow(0,0,h*1.6,'#c6e7ff',.29);
    c.restore();
    c.globalCompositeOperation='source-over';
  }
});

FX('dunes','surfaces','Dunas al ocaso','#ff9867','fondo desierto dunas puesta de sol ocaso arena atardecer paisaje paralaje parallax','Da profundidad al paisaje al desplazar las dunas cercanas más rápido que el horizonte.','Pinta un cielo en degradado y sitúa el sol justo sobre la línea del horizonte.~Superpón varias dunas y oscurece las que están más cerca.~Asigna a cada plano un desplazamiento proporcional a su cercanía al observador.','En una guía del desierto de Atacama, el paisaje se desplaza en varios planos al recorrer la portada.',({c,t,u,v,ink,pulse,mini,rect,dot,grad,glow,stars,sin,cos,rnd,fract})=>{
  rect(0,0,600,360,grad(0,0,0,238,'#171431','#593050','#bf5266',ink,'#ffd691'));
  stars(mini?37:85,'#fbd6b7');
  const sunX=379-9*u,sunY=162+8*sin(t*.24)-6*v;
  c.globalCompositeOperation='lighter';
  glow(sunX,sunY,188+60*pulse,'#fc8538',.49);
  glow(sunX,sunY,89,'#ffbf57',.46);
  c.globalCompositeOperation='source-over';
  dot(sunX,sunY,57,grad(0,sunY-56,0,sunY+55,'#ffffce','#ffedb4','#ffab6d'));
  for(let i=0;i<10;i++){
    const x=740*fract(rnd(i)+t*.004)-85,y=116+rnd(i+23)*80;
    rect(x-105,y,210,1+3*rnd(i+54),grad(x-105,y,x+105,y,'#ffa49000','#ffad8c44','#ffa49000'));
  }
  const palette=[['#f69768','#db6466'],['#db6955','#ab3b52'],['#b54645','#661c39'],['#843046','#320e26'],['#44142d','#140b1e'],['#200e23','#080818']];
  for(let k=0;k<6;k++){
    const p=k/5,base=190+142*p-27*p*v;
    const shift=51*u*p+14*p*sin(t*.31)+34*sin(k*13.9);
    const ridge=x=>{
      const a=(x+shift)*(.022-.011*p)+2.7*k;
      return base+(7+31*p)*(sin(a)+.23*sin(2*a+1.1)+.13*cos(a*3.1))+(4+9*p)*sin(.007*x+2*k);
    };
    c.save();
    c.beginPath();
    c.moveTo(-8,390);
    for(let i=-8;i<=610;i+=4)c.lineTo(i,ridge(i));
    c.lineTo(610,390);
    c.closePath();
    c.fillStyle=grad(0,base-28-17*p,0,base+64,...palette[k]);
    c.fill();
    c.clip();
    const edgeX=301+193*cos(3*k+1.35)-shift;
    c.fillStyle=grad(edgeX-160,0,edgeX+130,0,'#19092600','#230a354a','#12051800');
    c.fillRect(-10,100,620,300);
    if(k>0){
      c.beginPath();
      for(let j=0;j<14;j++){
        for(let i=-8;i<=616;i+=8){
          const h=ridge(i+j*3)+j*(1.8+j*.13);
          if(i===-8)c.moveTo(i,h);
          else c.lineTo(i,h);
        }
      }
      c.strokeStyle='#ffb47515';
      c.lineWidth=.6;
      c.stroke();
    }
    c.restore();
  }
  for(let i=0;i<(mini?35:84);i++){
    const z=fract(rnd(i)+t*(.022+.043*rnd(i+15)));
    const h=221+135*rnd(i+57)+5*sin(9*z+t*.5+i);
    rect(630*z-15,h,1+3*rnd(i+12),.8,'#ffc78053');
  }
});
