FX("sala16","wipe","Sala de control de Trama","#ffd5a0","apertura intro entrada seguridad cámaras cctv monitores pared pantallas cine puerta doble profundidad parallax zoom transición vídeo web efecto animacion canvas ","Abre la puerta de la sala, pasa junto al operador y entra en la galería por el monitor central.","Separa la puerta, los monitores y la persona en tres planos. En el HTML, cambia el valor de marca.~Mueve los planos cercanos más rápido. Recorta cada ejemplo en su monitor y escalona los cambios.~Acerca la cámara al monitor 08. Separa el título en dos, revela la página y retira el lienzo.","En la entrada de Trama, quince monitores muestran ejemplos del propio catálogo. El monitor central se convierte en la puerta de la galería.",function camaraTrama({c,t,cache,W=600,H=360,mini=false,u=0,v=0,ink='#ffd5a0',nombre='Trama.',entrada=false}){
 const {min,max,abs,exp,sin,cos,PI,floor}=Math;
 const cl=x=>max(0,min(1,x)),mix=(a,b,s)=>a+(b-a)*s,sm=x=>(x=cl(x),x*x*(3-2*x)),ease=(a,b,x=t)=>sm((x-a)/(b-a));
 const loop=6.15;
 if(!entrada)t=(t%loop+loop)%loop;
 const I=cache.image,compact=mini||cache.lite;
 const asp=W/H,vertical=1-sm((asp-.54)/.7);
 const unit=max(W/1672,H/(941+460*vertical)),S=W/unit,R=H/unit;
 const height=I&&(I.naturalHeight||I.height),hd=height===3344;
 const ax=I?(I.naturalWidth||I.width)/1672:1,ay=I?height/(hd?3344:3002):1;
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const band=(x,y,w,h,stops,v=false)=>{
  const g=c.createLinearGradient(x,y,x+(v?0:w),y+(v?h:0));
  stops.forEach(([p,col])=>g.addColorStop(p,col));box(x,y,w,h,g)
 };
 function patch(x,y,w,h,X,Y,A,B){
  if(!I||w<=0||h<=0||A<=0||B<=0)return;
  c.drawImage(I,x*ax,y*ay,w*ax,h*ay,X,Y,A,B)
 }
 function halo(x,y,rx,ry,col,op=1){
  if(op<=.001||rx<.2||ry<.2)return;
  c.save();c.translate(x,y);c.scale(rx,ry);
  let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);
  g.addColorStop(1,col.slice(0,7)+'00');c.globalAlpha*=cl(op);box(-1,-1,2,2,g);c.restore();
 }
 function quad(a,b,d,e,col){
  c.fillStyle=col;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...d);c.lineTo(...e);c.closePath();c.fill()
 }
 function crop(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
 function grain(j){return ((Math.imul((j+39)^15485863,1103515245)+12345)>>>0)/4294967296}
 function badge(x,y,r,col){
  c.save();c.translate(x,y);c.scale(r/40,r/40);c.translate(-20,-20);
  c.beginPath();c.moveTo(2,20);c.lineTo(12,4);c.lineTo(22,4);c.lineTo(7,29);c.quadraticCurveTo(1,25,2,20);
  c.moveTo(9,31);c.lineTo(25,4);c.bezierCurveTo(29,4,32,5.6,33.4,8.2);c.lineTo(17.1,36);c.quadraticCurveTo(12,36,9,31);
  c.moveTo(20,36);c.lineTo(35,11);c.bezierCurveTo(38,14.2,39.2,18.6,38.1,21);c.lineTo(29,36);c.closePath();
  c.fillStyle=col;c.fill();c.restore()
 }
 // El punto de fuga queda dentro del monitor 08. La cámara pasa a la
 // derecha de la silla y después se alinea con el vidrio.
 const approach=ease(.41,2.01),track=ease(1.05,3.5),rise=ease(2.08,3.8);
 const k=cl((t-2.8)/1.78),push=k*k*k*(k*(6*k-15)+10);
 const settle=1-ease(3.64,4.48),shift=entrada?0:u*33,tilt=entrada?0:v*12;
 const scale0=.411+.059*min(t,3.9)+.325*approach+.102*ease(1.12,2.92);
 const endZoom=max(S/260,R/155)*1.046;
 const zoom=exp(mix(Math.log(scale0),Math.log(endZoom),push));
 const F=980,D=F/zoom,near=z=>F/max(1,D-z);
 const eyeX=(-21+24*approach+100*rise+shift)*settle;
 const eyeY=(20-73*rise+tilt)*settle;
 const centreX=(12*sin(t*1.65)-7+shift*.24)*settle,centreY=(-69-32*vertical-9*sin(2.4*t)+tilt*.15)*settle;
 function plane(dx,dy,z){
  const k=near(z);return [centreX+dx*k+eyeX*(zoom-k),centreY+dy*k+eyeY*(zoom-k)]
 }
 const opened=ease(.32,1.095),logoOn=ease(2.42,2.91);
 const titleScale=ease(3.55,4.58),flap=ease(5.04,5.65);
 const shade=1-ease(3.1,4.14);
 function vignette(power){
  if(cache.vignetteCSS||power<=0)return;
  c.save();c.scale(S*.71,R*.71);const g=c.createRadialGradient(0,0,.26,0,0,1.04);
  g.addColorStop(0,'#00000000');g.addColorStop(.59,'#00000032');g.addColorStop(1,'#000106e6');
  c.globalAlpha*=power;box(-1,-1,2,2,g);c.restore()
 }
 // Dintel, dos paneles sobre guías y rebaje interior del vano.
 function doorway(){
  const den=D-1394;
  if(den<=1)return;
  const sc=F/den*(1-.16*vertical);
  if(sc*380*opened>S*.56+48&&sc*326>R*.56)return;
  const x=(W*.5)/unit,y=(H*.5)/unit;
  const sx=10-22*ease(0,1.15),sy=-6-17*ease(.2,1.12);
  c.save();c.translate(sx,sy);c.scale(sc,sc);c.translate(-836.5,-464);
  // Extensiones con metal y reflejo de suelo para encuadres estrechos.
  const left=836.5-(x+90)/sc,top=464-(y+90)/sc,bottom=464+(y+90)/sc;
  const width=2*(x+90)/sc;
  if(top<0){
   box(left,top,width,-top+1,'#07080a');
   patch(0,0,1672,7,0,top,1672,-top+1);
   band(left,top,width,-top+1,[[0,'#000'],[.62,'#000000ae'],[1,'#00000000']],true)
  }
  if(bottom>941){
   box(left,940,width,bottom-939,'#020305');
   halo(836,941,245,95,'#835f35',.12)
  }
  if(left<0){box(left,top,1-left,bottom-top,'#030303');box(1671,top,1-left,bottom-top,'#030303')}
  const x0=452,x1=1220,y0=119,y1=806,mid=836.5,gap=opened*384;
  // La imagen de la fachada solo cubre fuera del hueco.
  patch(0,0,1672,y0,0,0,1672,y0+.35);
  patch(0,y1,1672,941-y1,0,y1-.2,1672,941.2-y1);
  if(bottom>941)band(left,865,width,110,[[0,'#02030500'],[.68,'#020305fe'],[1,'#020305']],true);
  patch(0,y0,x0,y1-y0,0,y0-.3,x0+.2,y1-y0+.65);
  patch(x1,y0,1672-x1,y1-y0,x1-.3,y0-.3,1672.3-x1,y1-y0+.6);
  c.save();crop(x0-.1,y0-.1,x1-x0+.2,y1-y0+.2);
  for(const sign of [-1,1]){
   const edge=mid+gap*sign;
   c.save();c.translate(gap*sign,0);const side=sign<0?x0:mid;
   patch(side,y0,sign<0?mid-x0+.25:x1-mid,y1-y0,side,y0,sign<0?mid-x0+.28:x1-mid,y1-y0);
   c.save();crop(side,160,384.6,500);
   badge(mid,441,119,'#040506a8');badge(mid,439,119,'#e6dbc6a3');
   c.restore();c.restore();
   if(gap>0){
    const thick=min(12,gap)*sign;
    band(edge-thick,y0,thick,687,[[0,'#090a0c'],[.33,'#443f34'],[.73,'#17191a'],[1,'#aaa190']],false);
    box(edge,y0,sign*1.3,687,'#fff3d4c2')
   }
  }
  c.restore();
  // Reflejo de las pantallas sobre el hormigón y luz de la cerradura.
  if(gap>0){
   halo(mid,813,gap+45,127,'#90b5d3',.24*opened);
   for(const a of [-1,1])halo(mid+a*gap,817,19,83,'#efc685',.23)
  }
  const unlock=ease(.15,.34);
  halo(836,102,460,181,'#fbdcb4',.075+.04*unlock);
  halo(1365,439,46,32,'#ff9e32',.25+.65*unlock);
  halo(mid,441,130,503,'#ffeacf',.08*(1-opened));
  if(unlock){c.globalAlpha=unlock;box(1355,437,21,4,'#fff8e4');c.globalAlpha=1}
  for(let i=0;i<(compact?28:65);i++){
   const px=423+grain(i*41)*823+sin(i+t)*9,py=52+grain(i*227)*265+t*16;
   c.globalAlpha=.05+.24*grain(i*i)*(.5+.5*cos(i+t*3.15));box(px,py,1.15,1.2,'#ffe3bf')
  }
  c.restore()
 }
 // La bóveda y el corredor son geometría proyectada, con aristas que pasan
 // por delante de la pared. Los focos conservan su posición en el espacio.
 function corridor(){
  const limit=min(1490,D-28);
  const lo=-385,hi=554,side=835;
  const P=(a,b,z)=>plane(a,b,min(z,limit));
  box(-S/2,-R/2,S,R,'#020306');
  for(const sg of [-1,1]){
   const edge=sg*side;
   quad(P(edge,lo,0),P(edge,hi,0),P(edge,hi,limit),P(edge,lo,limit),'#080a0e');
   for(let i=1;i<14;i++){
    const z=i*109;
    if(z>=limit)break;
    const p=P(edge,lo,z),q=P(edge,hi,z);
    if(abs(p[0])>S*.55+30)break;
    const w=near(z)* (i%4===0?39:12);
    box(p[0],p[1],sg*w,q[1]-p[1],'#030406');
    box(p[0],p[1],sg*1.8*near(z),q[1]-p[1],'#272930');
    if(i%4===0){
     const h=P(edge,lo+90,z),f=near(z);box(h[0],h[1],sg*4*f,260*f,'#dcc6a984');
     halo(h[0],h[1]+131*f,39*f,240*f,'#ffc789',.11)
    }
   }
  }
  // Lamas del techo y líneas de fuga de la superficie de trabajo.
  const spacing=compact?66:33;
  for(let x=-825;x<=825;x+=spacing){
   quad(P(x,lo,-4),P(x+spacing-8,lo,-4),P(x+spacing-8,lo,limit),P(x,lo,limit),'#0e1115');
   quad(P(x,lo,-4),P(x+1.5,lo,-4),P(x+1.5,lo,limit),P(x,lo,limit),'#20242b')
  }
  for(let i=1;i<5;i++){
   const z=325*i;
   if(z>=limit)break;
   const [lx,ly]=P(0,lo,z),p=near(z);
   if(ly<-R/2-30)break;
   const w=p*(i%2?166:220);
   box(lx-w-12*p,ly-10*p,w*2+24*p,24*p,'#060709');
   box(lx-w,ly,w*2,5*p,'#c3c5bc');
   halo(lx,ly,w*1.5,55*p,'#c8dceb',.14)
  }
  const [x,y]=plane(0,555,0);
  band(-S/2,y-9,S,900,[[0,'#07080a'],[.38,'#10131a'],[1,'#020305']],true);
  for(let j=-3;j<=3;j++){
   const a=j*240;
   quad(P(a,hi,0),P(a+3,hi,0),P(a+3,hi,limit),P(a,hi,limit),'#060608')
  }
  halo(x,y+90*zoom,740*zoom,120*zoom,'#4a6482',.11);
 }
 // Los canales utilizan fotogramas de quince ejemplos del catálogo. La
 // alternancia es independiente de su reproducción en la galería.
 const channels=[0,3,1,2,4,5,6,12,8,13,10,9,14,11,7];
 // El canal central se ve de cerca. Proyecta las fotos del carrusel
 // sobre caras contiguas y compone sus títulos en la propia pantalla.
 function cylinder(x,y,w,h){
  c.save();crop(x,y,w,h);c.translate(x,y);c.scale(w/600,h/360);
  box(0,0,600,360,'#111315');
  const spin=ease(1.17,2.21),angle=PI/3;
  const m=c.getTransform(),snap=v=>(Math.round(v*m.a+m.e)-m.e)/m.a;
  for(let j=-1;j<3;j++){
   const a=angle*(j-spin),ca=cos(a),sa=sin(a);
   if(ca<.309)continue;
   const X=320*sa,Z=320*ca-320;
   const n=(j+3)%3;
   // En una cara frontal basta una sola muestra de la fotografía original.
   const pieces=abs(sa)<.012?1:Math.max(8,Math.round((mini?14:34)*ca));
   let r=640/(640-Z-177*sa),left=300+(X-177*ca)*r;
   for(let i=1;i<=pieces;i++){
    const pos=354*i/pieces-177;
    const rr=640/(640-Z+pos*sa),right=300+(X+pos*ca)*rr;
    const dh=112*(r+rr),a0=snap(left),a1=snap(right);
    if(right>0&&left<600&&a1>a0)
     patch(n*512+4+504*(i-1)/pieces,3014,504/pieces,316,a0,183-dh*.5,a1-a0,dh);
    r=rr;left=right
   }
  }
  c.textAlign='left';c.textBaseline='middle';c.fillStyle='#f7f7f5';
  c.font='600 23px Inter, Arial, sans-serif';c.fillText('Archivo visual',22,31);
  c.textAlign='right';c.font='500 15px monospace';c.fillText('ESTUDIO   /   06',576,31);
  c.textAlign='center';c.font='500 16px monospace';
  for(let k=0;k<6;k++){
   c.fillStyle=k===Math.round(spin)?'#d1f59c':'#a7a8aa';
   c.fillText('0'+(k+1),175+k*50,332)
  }
  c.restore()
 }
 function campaign(x,y,w,h){
  c.save();crop(x,y,w,h);c.translate(x,y);c.scale(w/600,h/360);
  const scroll=ease(1.73,2.71)*600;
  for(let k=0;k<2;k++)patch(1337,2603+k*200,334,198,k*600-scroll,0,601,360);
  c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle='#f2f4ff';
  c.font='600 23px Inter, Arial, sans-serif';c.fillText('AZUL®',21,38);
  c.textAlign='right';c.font='500 15px monospace';c.fillText('SPORT  /  STUDIO',579,36);
  c.textAlign='left';c.font='700 99px Inter, Arial, sans-serif';c.fillStyle='#eff66f';
  c.fillText('Element.',17,331);c.restore()
 }
 function feed(i,x,y,w,h){
  const n=channels[i],sx=n%5*200+1,sy=1883+floor(n/5)*120;
  if(hd&&(n===12||n===1)){
   if(n===12)cylinder(x,y,w,h);else campaign(x,y,w,h);
   return
  }
  const time=n===12?t-.72:n===6?t-1.24:n===1?t-1.62:n===8?t-1.97:t-.89-((i*7+1)%13)*.121;
  const p=ease(.06,n===12?1.6:1.14,time),z=1+.031*(1+sin(t*1.89+n*.8));
  const ox=(w*z-w)*(.5+.42*sin(n+t)),oy=(h*z-h)*(.5+.4*cos(n+t*.7));
  const pic=j=>patch(sx,sy+j*360,198,118,x-ox,y-oy,w*z,h*z);
  // Ocho canales tienen cuatro estados intermedios capturados en la propia galería.
  const strip=[6,1,9,12,8,2,4,5].indexOf(n);
  function sample(k){
   if(k===0||k===5){pic(k===0?0:1);return}
   const j=strip*4+k-1;
   patch(j%8*166+1,2603+floor(j/8)*100,164,98,x-ox,y-oy,w*z,h*z)
  }
  c.save();crop(x,y,w,h);c.globalAlpha=.91;
  if(p>=1)pic(1);
  else if(p<=0)pic(0);
  else if(strip!==-1){
   const frame=p*5,j=floor(frame);
   sample(j);c.globalAlpha=sm(frame-j)*.93;sample(j+1)
  }else{
   pic(0);c.globalAlpha=p*.94;pic(1)
  }
  c.globalAlpha=1;
  band(x,y,w,h,[[0,'#060a1378'],[.19,'#17253c14'],[.74,'#0b142005'],[1,'#02071259']],true);
  c.restore()
 }
 function monitor(i,x,y,w,h){
  if(abs(centreX+(x+w/2-844)*zoom)>S/2+w*zoom/2+2||abs(centreY+(y+h/2-386.5)*zoom)>R/2+h*zoom/2+2)return;
  const central=i===7;
  if(!central||logoOn<1)feed(i,x,y,w,h);
  if(central&&logoOn>0){
   c.save();c.globalAlpha=logoOn;
   const y0=y+h/2;
   box(x,y,w,h,'#060709');
   const glow=sin(PI*logoOn);
   halo(x+w/2,y0,139,65,ink,glow*.29);
   c.globalAlpha=glow*.8;box(x+(1-glow)*w/2,y0-1,w*glow,2,'#fff1cd');
   c.restore();
  }
  const reflection=central?shade:1;
  if(reflection>0&&(!compact||central)){
   c.save();c.globalAlpha=reflection;
   band(x,y,w,h,[[0,'#aacaff15'],[.46,'#caebff06'],[1,'#aacaff02']],true);
   if(!compact||central){
    const scan=(t*93+27*i)%225-33;
    if(scan>=0&&scan<h)box(x,y+scan,w,.85,'#e0eaff11')
   }
   c.strokeStyle='#030812b5';c.lineWidth=2;c.strokeRect(x,y,w,h);
   c.restore()
  }
 }
 function studio(){
  c.save();c.translate(centreX,centreY);c.scale(zoom,zoom);c.translate(-844,-386.5);
  // En los acercamientos se muestrea solamente la parte visible de la pared.
  const x0=max(0,843-(S*.5+centreX)/zoom),x1=min(1672,845+(S*.5-centreX)/zoom);
  const y0=max(0,385-(R*.5+centreY)/zoom),y1=min(941,388+(R*.5-centreY)/zoom);
  patch(x0,941+y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);
  const cols=[[100,293],[414,275],[709,269],[998,276],[1295,281]];
  for(let r=0;r<3;r++)for(let j=0;j<5;j++)monitor(r*5+j,cols[j][0],[119,306,493][r],cols[j][1],[161,161,157][r]);
  if(shade>0&&zoom<2.3){
   patch(106,1575,121,30,106,634,121,30);patch(1447,1575,125,30,1447,634,125,30);
   halo(838,43,485,151,'#d8dff1',.095);
   halo(575,682,249,78,'#e9a56a',.095+.024*sin(4*t));
   halo(997,698,343,110,'#93bfff',.075+.027*cos(3*t));
   for(let j=0;j<9;j+=compact?2:1){
    const x=682+j*31.8,y=765;
    const a=sin(j*.716+floor(12*t)*7.53);
    if(a>.03){box(x,y,8,2,'#f4ac51d9');halo(x+4,y,17,8,'#ffb155',a*.26)}
   }
  }
  c.restore()
 }
 function operator(){
  if(D<448)return;
  const k=near(440),w=k*(302+vertical*17);
  const nod=sin(t*2.4)*1.9;
  let [x,y]=plane(-48-22*track+nod,25+3*cos(2.2*t),440);
  if(x+w/2<-S/2||y>R/2)return;
  c.save();c.translate(x,y);
  // La parte inferior del respaldo se pierde en la sombra del primer plano.

  c.rotate(.0048*sin(t*2.6));patch(1008,1888,664,664,-w/2,0,w,w);c.restore();
  if(y+w<R/2+113){
   band(-S/2,y+w*.77,S,w*.25,[[0,'#01020400'],[.88,'#010204'],[1,'#010204']],true);
   box(-S/2,y+w*.995,S,max(0,R/2-y-w*.995+1),'#010204');
   const [fx,fy]=plane(0,555,0);
   const step=max(0,R/2-fy);
   if(step>0){
    band(-S/2,fy-7,S,step+14,[[0,'#03040700'],[.21,'#020304'],[.78,'#050609'],[1,'#010203']],true);
    for(let side of [1,-1]){
     halo(fx+side*415*zoom,fy+step*.35,163*zoom,step*.8,'#798cac',.07);
     halo(fx+side*428*zoom,fy+step*.18,33*zoom,step*.58,'#e7ac72',.06)
    }
   }
  }
 }
 function lettering(){
  if(t<2.59)return;
  const letters=Array.from(nombre.trim()||'Trama.');
  c.save();c.textBaseline='alphabetic';c.textAlign='left';c.font='700 100px Inter, Arial, sans-serif';
  const widths=cache.marca===nombre&&cache.anchos||letters.map(l=>c.measureText(l).width);
  if(t>3.32){cache.marca=nombre;cache.anchos=widths}
  const tracking=5.7;
  const width=widths.reduce((a,b)=>a+b)-tracking*(letters.length-1);
  const goal=min(S*.63,R*.79);
  const size=mix(min(149*zoom,goal*.91),goal,titleScale);
  const z=min(size/width,mix(.72*zoom,min(S*.3,R*.27)/100,titleScale));
  c.translate(centreX,centreY);c.scale(z,z);
  let x=-(width*.5);
  for(let j=0;j<letters.length;j++){
   const f=ease(2.61+.28*j/letters.length,3.04+.28*j/letters.length);
   c.globalAlpha=f;c.fillStyle=letters[j]==='.'?ink:'#f3f1ee';
   c.fillText(letters[j],x,36+19*(1-f));x+=widths[j]-tracking;
  }
  c.restore()
 }
 const black='#060709';
 function split(){
  const offset=flap*(S*.5+42);
  if(entrada)c.clearRect(-S/2-2,-R/2-2,S+4,R+4);
  else{
   box(-S/2-1,-R/2-1,S+2,R+2,'#121316');
   for(let i=0;i<9;i++)feed(i,(i%3-1.5)*S/3+6,(floor(i/3)-1.5)*R/3+6,S/3-12,R/3-12)
  }
  for(const side of [-1,1]){
   c.save();c.translate(side*offset,0);
   const left=side<0?-S*.5-1:0;
   crop(left,-R/2-1,S*.5+1,R+2);
   box(left,-R/2-1,S*.5+1,R+2,black);lettering();
   halo(0,0,93,R*.86,ink,.13*(1-flap));
   box(0,-R/2,side*2.2,R,'#ffe4bb');c.restore();
  }
  if(!entrada){
   c.globalAlpha=ease(5.68,6.12);box(-S/2,-R/2,S,R,'#030405');c.globalAlpha=1
  }
 }
 c.save();c.translate(W/2,H/2);c.scale(unit,unit);
 if(!I){
  box(-S/2,-R/2,S,R,black);badge(0,0,92,ink)
 }else if(flap>0)split();
 else{
  if(t<4.58&&(134*zoom-abs(centreX)<S/2+1||79*zoom-abs(centreY)<R/2+1||shade)){
   if(opened>0&&(zoom*380+abs(centreY)<R/2+15||zoom*827<S/2+20||zoom*550+centreY<R/2+1))corridor();
   else box(-S/2,-R/2,S,R,black);
   if(t>.32){
    // No rasterizar la pared que todavía ocultan las hojas de la puerta.
    if(opened<1&&D>1395){
     const sc=F/(D-1394)*(1-.16*vertical),gap=384*opened*sc+1;
     const sx=10-22*ease(0,1.15),sy=-6-17*ease(.2,1.12);
     c.save();crop(sx-gap,sy-345*sc-1,gap*2,687*sc+2);
     studio();operator();c.restore()
    }else{studio();operator()}
   }
   doorway();vignette(shade*.89)
  }else box(-S/2-1,-R/2-1,S+2,R+2,black);
  lettering();
  if(t>4.81){
   const q=ease(4.81,5.05);
   halo(0,0,55,R*.78,ink,.12*q);
   c.globalAlpha=q;box(-1,-R/2*q,2,R*q,'#ffe6be')
  }
 }
 c.restore()
});webFx.sala16.draw.artURL=webFx.sala16.asset=(document.getElementById("tramaSala")?.getAttribute("href")||"archivo16.webp");