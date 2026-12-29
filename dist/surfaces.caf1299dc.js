FX("silk","surfaces","Seda líquida","#e5e9f0","fondo seda metal plata satén ondas cintas tela reflejos liquid silk web efecto animacion canvas ","Sugiere la textura del satén con pliegues de luz que siguen al puntero.","Traza una curva amplia que cruce la pantalla en diagonal.~Abre sus extremos en un abanico de hilos y concentra el brillo donde se juntan.~Desplaza los puntos de control con el puntero y conserva el movimiento suave al soltarlo.","Una firma de joyería presenta su colección de plata sobre una cinta que ondula al mover el cursor.",({c,t,u,v,pulse,ink,mini,rect,grad,sin,cos,exp})=>{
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
FX("relief","surfaces","Relieve vivo","#d6ff77","fondo mapa topográfico terreno curvas de nivel montaña topografía ondas web efecto animacion canvas ","Muestra cómo cambia el relieve de un terreno al levantar una cumbre bajo el puntero.","Calcula una altura para cada punto de una malla.~Une los puntos que comparten altitud y destaca una curva de cada cinco.~Suma una elevación suave alrededor del cursor y actualiza las curvas vecinas.","Una tienda de senderismo transforma el fondo del catálogo en un mapa al explorar cada ruta.",({c,t,x,y,pulse,ink,mini,cache,rect,grad,glow,sin,cos,floor,min,max,exp})=>{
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
FX("moire","surfaces","Efecto moiré","#ffd4bd","fondo muaré moiré moire ilusión óptica interferencia círculos tramas op art web efecto animacion canvas ","Genera ondas de interferencia al cruzar dos tramas de líneas regulares.","Traza una serie de elipses concéntricas con una separación constante.~Superpón otra serie con el eje ligeramente girado.~Desplaza los centros en sentidos opuestos y suaviza el contraste si las líneas vibran.","Un festival de arte óptico anima su cartel digital al desplazar dos tramas con el cursor.",({c,t,u,v,ink,pulse,rect,grad,cos,sin,T})=>{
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
FX("northern","surfaces","Prisma de luz","#a2d5ff","fondo prisma refracción vidrio acanalado luz espectro arcoíris dispersión cristal web efecto animacion canvas ","Separa un haz de luz en franjas de color al cruzar una lámina de vidrio acanalado.","Dirige un haz blanco hacia el centro del cristal.~Desvía cada color en un ángulo distinto al salir de la lámina.~Alterna luces y sombras en las estrías y varía la incidencia con el puntero.","Una exposición de diseño y óptica usa el movimiento del cursor para abrir el espectro de su portada.",({c,t,u,v,pulse,ink,mini,rect,grad,glow,sin,cos,exp})=>{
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