FX("universo13","grains","El origen de Trama","#f4dfc5","apertura intro presentación cosmos galaxy galaxia galaxias estrellas espacio perspectiva universo datos fuentes partículas constelación mano web efecto animacion canvas bolitas puntos particles pelotitas dot esfera ","Conecta las referencias de un proyecto con una galaxia de puntos que termina formando el nombre de la marca.","Prepara un lienzo opaco a pantalla completa y sitúa el punto de luz sobre la mano.~Proyecta las estrellas en profundidad y dibuja las conexiones entre las seis fuentes. Mueve la cámara hacia el centro.~Reúne los nodos, anima cada letra y retira la capa cuando el título haya desaparecido.","La primera apertura de Trama mostraba cómo distintas fuentes de diseño se reúnen en una biblioteca.",function universoTrama({c,t,cache,ink='#f4dfc5',mini=false,u=0,v=0,W=600,H=360,nombre='Trama.',portada=false,quiet=false}){
 const {sin,cos,exp,pow,PI,max,min}=Math,T=PI*2;
 const clamp=x=>max(0,min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
 const q=quiet?3.03:portada?t:(t*.76+.15)%4.05;
 const at=(a,b)=>ease((q-a)/(b-a)),s=min(W,H),low=cache.lite||mini;
 const fondo='#030305';
 if(!cache.disk){
  let seed=190483;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const gaussian=()=>rnd()+rnd()+rnd()+rnd()-2;
  const disk=cache.disk=document.createElement('canvas'),n=disk.width=disk.height=low?690:1220;
  const pen=disk.getContext('2d');pen.translate(n/2,n/2);
  const R=n*.465;
  const nebula=pen.createRadialGradient(0,0,1,0,0,R);
  for(const [p,k] of [[0,'#fff4d9'],[.025,'#ffefccf2'],[.09,'#d7aa7477'],[.22,'#a0786961'],[.51,'#9790a830'],[.84,'#a4a0b40e'],[1,'#c5beef00']])nebula.addColorStop(p,k);
  pen.fillStyle=nebula;pen.fillRect(-R,-R,2*R,2*R);
  // Brazos espirales logarítmicos y polvo interestelar.
  for(let i=0;i<(low?14400:40900);i++){
   const r=pow(rnd(),1.29),arm=i%3;
   const a=arm*T/3+4.2*r+.52*Math.log(r+.03)+gaussian()*(i%6<3?.28:.86);
   const d=(r+.03*gaussian())*R,x=d*cos(a),y=d*sin(a);
   const b=(.19+rnd()*.81)*(1-r**3);
   if(i%26===0){
    const rad=R*(.02+.064*rnd()),h=pen.createRadialGradient(x,y,0,x,y,rad);
    h.addColorStop(0,r<.27?'#f1d3ac3d':'#bfb3d635');h.addColorStop(1,'#fff0');
    pen.globalAlpha=b;pen.fillStyle=h;pen.fillRect(x-rad,y-rad,rad*2,rad*2)
   }
   pen.fillStyle=arm===0?'#ffe8c7':i%2?'#efeafa':'#e5ecff';pen.globalAlpha=b*.88;
   const z=(.4+1.25*rnd()**3)*(n/980);
   pen.fillRect(x,y,z,z)
  }
  cache.sky=Array.from({length:low?380:970},()=>[rnd()-.5,rnd()-.5,.08+rnd()*.92,rnd()**3,rnd()*T]);
  cache.orbits=Array.from({length:low?175:510},(_,i)=>{
   const r=.04+.94*rnd()**.8;
   return [r,i%3*T/3+4.2*r+.52*Math.log(r+.03)+gaussian()*.26,.054*gaussian(),rnd(),rnd()*T]
  });
  cache.sources=['Awwwards','GSAP','Rive','Codrops','React Bits','Motion'];
 }
 const push=at(.49,1.5),rush=at(1.83,2.65),finish=at(3.18,3.59);
 const cx=W*.5+u*W*.042,cy=H*(.405+.085*push)+v*H*.042;
 const fade=1-at(2.05,2.73),aspect=W/H;
 const size=(s*(aspect<.78?.66:.67)+W*.105),m=low?.93:1;
 const radius=size*(.16+.86*push+1.86*rush);
 const tilt=.295+.12*push+.36*rush,rot=-.26+.08*sin(q*.8)+u*.1;
 c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.fillStyle=fondo;c.fillRect(0,0,W,H);c.translate(cx,cy);
 function glow(x,y,r,color,alpha=1,ry=1){
  if(alpha<.004||r<.1)return;
  c.save();c.globalAlpha=clamp(alpha);c.translate(x,y);c.scale(1,ry);const sky=c.createRadialGradient(0,0,0,0,0,r);
  sky.addColorStop(0,color);sky.addColorStop(.09,color+'99');sky.addColorStop(.35,color+'2b');sky.addColorStop(1,color+'00');
  c.fillStyle=sky;c.fillRect(-r,-r,2*r,2*r);c.restore()
 }
 function star(x,y,r,b){
  c.save();c.translate(x,y);c.globalAlpha=clamp(b);c.fillStyle='#fffde9';
  c.beginPath();c.moveTo(-r*2,0);c.quadraticCurveTo(0,0,0,-r*1.73);c.quadraticCurveTo(0,0,2*r,0);c.quadraticCurveTo(0,0,0,1.73*r);c.quadraticCurveTo(0,0,-r*2,0);c.fill();
  c.beginPath();c.arc(0,0,max(.68,r*.155),0,T);c.fill();c.restore()
 }
 c.globalCompositeOperation='lighter';
 const flight=at(1.73,2.34)*(1-at(2.34,2.8));
 const unit=min(1.55,max(.74,s/670));
 for(const [X,Y,depth,k,a] of cache.sky){
  const dis=1/(.33+depth*.92)+.06*q+(rush*2+push*.27)*(1.11-depth);
  const dx=(X+.022*sin(a+q*.27))*W*1.25*dis,dy=Y*H*1.47*dis;
  if(Math.abs(dx)>W*.6||Math.abs(dy)>H*.68)continue;
  const r=unit*(.45+1.13*k),light=(.28+k*.45+.17*sin(a+q*3))*(1-finish);
  c.globalAlpha=clamp(light);c.fillStyle=k>.85?ink:'#eeefff';
  if(flight>.04&&k>.24){c.beginPath();c.moveTo(dx,dy);c.lineTo(dx*(1+flight*.17*k),dy*(1+flight*.17*k));c.strokeStyle='#fff7e2';c.lineWidth=r*.66;c.stroke()}
  else if(k>.966)star(dx,dy,r*2.56,light);else c.fillRect(dx,dy,r,r)
 }
 if(fade>.001){
  c.save();c.rotate(rot);c.scale(1,tilt);c.rotate(-q*.234-.65*rush);
  c.globalAlpha=(.68+.26*push)*fade;c.drawImage(cache.disk,-radius,-radius,2*radius,2*radius);c.restore();
  c.save();c.rotate(rot);
  const depthAngle=Math.sqrt(1-tilt*tilt);
  for(const [r,angle,h,k,phase] of cache.orbits){
   const a=angle-q*.234-.65*rush,depth=r*sin(a)*depthAngle,zoom=1/(1-depth*.16);
   const x=radius*zoom*r*cos(a),y=radius*zoom*(r*sin(a)*tilt+h);
   const light=clamp((.56+.39*sin(phase+3*q))*(1.6-r)*fade);
   const z=unit*(.45+1.7*k)*zoom;c.fillStyle=k>.64?ink:'#eeedff';c.globalAlpha=light;
   if(k>.969)star(x,y,z*2,light);else c.fillRect(x,y,z,z)
  }
  c.restore();
  glow(0,0,radius*.57,'#dfb996',.42*fade,.64)
 }
 // Una mano a escala humana. El punto iluminado es el origen de la cámara.
 const move=at(.02,.83),away=at(.83,1.64);
 if(cache.image&&away<1){
  const h=min(H*1.09,W*1.57)*(.96+.09*move+.5*away);
  c.save();c.translate((1-move)*s*.054+away*s*.33,(1-move)*s*.172+away*H*.75);
  c.rotate(-.095*(1-move)+away*.26);c.globalAlpha=(.69+.31*move)*(1-away);
  c.drawImage(cache.image,-h*.232,-h*.129,h*2/3,h);c.restore()
 }
 const hot=at(.36,.84)*(1-at(.85,1.5)),core=at(1.91,2.34)*(1-at(2.34,2.68));
 glow(0,0,s*.26,'#ffe1ad',(.42+hot*.58)*fade);
 glow(0,0,s*.076,'#ffeed6',fade);
 glow(0,0,s*(.37+.55*core),'#e3c8b0',core*.76);
 glow(0,0,s*.66,'#ffeccc',.87*hot+core,.012);star(0,0,s*(.037+hot*.07),fade);
 // Los nombres son fuentes reales del catálogo. Sus líneas confluyen en la marca.
 const mobile=aspect<.92,aLabel=at(.76,1.22)*(1-at(1.99,2.43));
 if(aLabel>0){
  const spots=mobile?[[.21,.20],[.77,.26],[.17,.42],[.8,.57],[.26,.71],[.73,.78]]:[[.17,.28],[.4,.16],[.74,.19],[.83,.59],[.61,.8],[.22,.74]];
  const fs=mini?15:max(12,min(20,s*.022));
  const gather=at(1.88,2.45);
  const nodes=spots.map(([x,y],i)=>{
   const radius=(1-gather)*(.93+.07*at(.65+i*.052,1.4));
   return [(W*x-cx+s*.016*cos(q*1.6+i))*radius,(H*y-cy+s*.015*sin(q+i))*radius]
  });
  c.lineWidth=1*unit;c.strokeStyle='#e1d7c4';c.textAlign='center';c.textBaseline='middle';
  c.font='500 '+fs+'px Inter, system-ui, sans-serif';
  for(const [i,[x,y]] of nodes.entries()){
   const [bx,by]=nodes[(i+1)%nodes.length],p=at(.73+i*.055,1.35+i*.054);
   c.globalAlpha=aLabel*.34;c.beginPath();c.moveTo(x,y);c.lineTo(x+(bx-x)*p,y+(by-y)*p);c.stroke();
   c.globalAlpha=aLabel*.3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x*.39+y*.25,y*.48-x*.07,0,0);c.stroke();
   star(x,y,fs*.43,aLabel);glow(x,y,fs*1.45,'#ffdebb',aLabel*.64);
   c.fillStyle='#fff9ed';c.globalAlpha=aLabel*(1-gather);c.fillText(cache.sources[i],x,y+(y>0?1:-1)*fs*1.58)
  }
 }
 // Cada letra aterriza desde una trayectoria independiente.
 if(q>=2.24&&finish<1){
  c.globalCompositeOperation='source-over';c.translate(W*.5-cx,H*.5-cy);
  let f=min(W*(mobile?.197:.141),H*.25,224);
  const type=()=>{c.font='650 '+f+'px Inter,Arial,sans-serif';c.textBaseline='middle';c.textAlign='left';if('letterSpacing'in c)c.letterSpacing=-f*.071+'px'};
  type();f*=min(1,W*.74/max(1,c.measureText(nombre).width));type();
  const width=c.measureText(nombre).width,letters=Array.from(nombre);let prev='';
  for(const [i,letter] of letters.entries()){
   const p=at(2.245+i*.034,2.69+i*.034),z=1-p;
   const dx=c.measureText(prev).width-width/2;prev+=letter;
   c.save();c.translate(dx+z*(dx*.52),f*.056+z*s*.115*(i%2?-1:1)-finish*s*.052);
   c.globalAlpha=p*(1-finish);c.rotate(z*(i%2?.24:-.19));c.scale(.91+p*.09,.91+p*.09);
   c.fillStyle=letter==='.'?ink:'#fcfcfb';c.fillText(letter,0,0);c.restore()
  }
 }
 c.restore()
});webFx.universo13.draw.artURL=webFx.universo13.asset="origen13.webp";