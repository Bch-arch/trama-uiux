FX("astroRings","astroFx","Gigante anillado","#edc39a","universo astronomía planetas cosmos espacio estrellas Gigante anillado web efecto animacion canvas ","Muestra la profundidad de un planeta con anillos que pasan delante y detrás de la esfera.","Dibuja la mitad lejana de las bandas y reserva una división oscura.~Recorta las nubes dentro del planeta y aplícales una sombra radial.~Pinta después el frente del anillo e inclina la vista con el puntero.","Un planetario abre su exposición con un modelo estilizado de Saturno.",({c,t,u,v,pulse,mini,ink,PI,T,sin,cos,rnd,rect,grad,dot,glow,stars,ring})=>{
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
FX("astroHole","astroFx","Agujero negro","#edc39a","universo astronomía planetas cosmos espacio estrellas Agujero negro web efecto animacion canvas ","Sugiere la curvatura de la luz con un arco que rodea una región oscura.","Usa una aureola como iluminación de fondo.~Superpón curvas de luz con una caída exponencial.~Deja pasar el disco comprimido frente al núcleo.","El índice de una historia espacial presenta un capítulo sobre lentes gravitatorias.",({c,t,u,v,ink,pulse,rect,cos,sin,T,PI,rnd,glow,dot,ring,grad,stars,curve,exp})=>{
 rect(0,0,600,360,'#050507');stars(84,'#fdf2e7',.002);c.translate(300+28*u,180+17*v);c.rotate(-.16+u*.16);
 const r=83+5*sin(.7*t)+pulse*12;glow(0,0,236,ink,.42);c.globalCompositeOperation='lighter';
 for(let i=0;i<37;i++){let p=i/37,R=r+4+95*p*p;c.globalAlpha=(1-p)*(.095+.28*rnd(i));curve(51,s=>{const x=(s-.5)*700;return [x,(-R+v*12)*exp(-(x*x)/(R*R*1.25))+7*sin(x*.01+t*.8+i)]},ink,1+2*rnd(i+35))}
 c.globalAlpha=1;c.globalCompositeOperation='source-over';dot(0,0,r,'#010103');ring(0,0,r+.3,'#ffe3c2',1.2);c.globalCompositeOperation='lighter';
 for(let j=0;j<46;j++){let k=j/46,ph=t*(.25+rnd(j)*.8)+j*116;c.save();c.translate(0,4+20*v);c.scale(1,.065+.066*k+v*.035);c.globalAlpha=(1-k*.66)*(.16+.28*sin(j)**2);ring(0,0,125+j*5.2,j%6===0?'#fff1b9':ink,1+4*rnd(j+2),ph,ph+PI*1.81);c.restore()}
 glow(-122,0,85,ink,.36);glow(93,3,60,ink,.24);rect(-298,-1,596,2,grad(-298,0,298,0,ink+'00','#ffe8b5','#fff',ink,ink+'00'))
});
FX("astroOrbit","astroFx","Reloj orbital","#edc39a","universo astronomía planetas cosmos espacio estrellas Reloj orbital web efecto animacion canvas ","Compara varios ciclos en un mismo plano inclinado.","Proyecta las órbitas sobre elipses.~Ordena los cuerpos por profundidad en cada fotograma.~Inclina las órbitas conservando el origen.","Un museo compara periodos de planetas imaginarios.",({c,t,u,v,pulse,ink,PI,T,cos,sin,stars,dot,rect,grad,glow,ring,curve})=>{
 rect(0,0,600,360,'#09090b');stars(73,'#fffbf0',.001);c.translate(300,180);c.rotate(-.26+.21*u);let d=.49+.18*v;
 for(let i=0;i<5;i++){const R=63+47*i;curve(96,p=>[R*cos(T*p),R*sin(T*p)*d],'#e7e3d642',1.25)}
 const objs=[{q:0,fn:()=>{glow(0,0,142,ink,.53);glow(0,0,65,ink);dot(0,0,29+2*cos(3*t)+8*pulse,grad(0,-27,0,27,'#fff7d6','#fff6e3',ink))}}];
 for(let i=0;i<5;i++){const a=(2.14*t+u*1.2)/(1+i*.9)+i*2.65,R=63+47*i,x=cos(a)*R,y=sin(a)*R*d,col=['#b9c3ce',ink,'#8fcaff','#c7b4ff','#cfc3a0'][i],r=[6,10,13,8,18][i];objs.push({q:y,fn:()=>{dot(x,y,r,grad(x-cos(a)*r,y-sin(a)*r,x+cos(a)*r,y+sin(a)*r,'#ffffff',col,'#15161d'));if(i===4){let p=t*2.2;curve(40,k=>[x+35*cos(T*k),y+21*sin(T*k)],'#eee5');dot(x+35*cos(p),y+21*sin(p),4,'#fff2cd')}}})}
 objs.sort((a,b)=>a.q-b.q).forEach(z=>z.fn())
});