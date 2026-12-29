'use strict';
FX('paseoAutor','labCanvas','Distrito de proyectos','#f06a35','portfolio 3D isométrico ciudad bloques furgoneta navegación proyectos mapa editorial','Recorre un distrito isométrico de proyectos en una furgoneta naranja y destaca un marcador al pulsar.','Construye calles claras y edificios como volúmenes con sombra propia.~Traza una ruta cerrada alrededor de las manzanas y orienta la furgoneta según su avance.~Usa el puntero para inclinar levemente la cámara y el pulso para elegir un proyecto.','Un portafolio de arquitectura convierte sus trabajos en un pequeño barrio que se recorre desde una vista aérea.',({c,t,x,y,u,v,hit,pulse,cache,rect,dot,line,clamp,sin,cos,sqrt,atan2,exp,smooth})=>{
 rect(0,0,600,360,'#f2f0e8');
 const camX=clamp(u,-1,1)*8,camY=clamp(v,-1,1)*6;
 c.save();c.translate(camX,camY);
 // Papel de plano y una retícula casi imperceptible.
 c.globalAlpha=.26;c.strokeStyle='#c9c5b9';c.lineWidth=1;
 for(let i=-5;i<12;i++){c.beginPath();c.moveTo(i*64,22);c.lineTo(i*64+205,360);c.stroke();c.beginPath();c.moveTo(0,i*43);c.lineTo(600,i*43);c.stroke()}c.globalAlpha=1;
 // Proyección isométrica local: cada manzana conserva ejes diagonales limpios.
 const iso=(a,b,z=0)=>[300+(a-b)*.91,178+(a+b)*.47-z];
 function poly(points,fill,stroke='#171719',lw=1){c.beginPath();points.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
 function block(a,b,w,d,h,front,side,roof,seed){
  const p0=iso(a,b),p1=iso(a+w,b),p2=iso(a+w,b+d),p3=iso(a,b+d),top=[iso(a,b,h),iso(a+w,b,h),iso(a+w,b+d,h),iso(a,b+d,h)];
  c.globalAlpha=.18;poly([[p0[0]+8,p0[1]+10],[p1[0]+8,p1[1]+10],[p2[0]+8,p2[1]+10],[p3[0]+8,p3[1]+10]],'#555148',null);c.globalAlpha=1;
  poly([p0,p1,top[1],top[0]],front);poly([p1,p2,top[2],top[1]],side);poly(top,roof);
  // Ventanas dibujadas sobre cada fachada, en módulos compactos.
  for(let k=0;k<Math.max(1,Math.floor(w/22));k++)for(let row=0;row<Math.max(1,Math.floor(h/19));row++){
   const q=(k+1)/(Math.floor(w/22)+1),r=(row+1)/(Math.floor(h/19)+1),aa=[p0[0]+(p1[0]-p0[0])*q,p0[1]+(p1[1]-p0[1])*q],bb=[top[0][0]+(top[1][0]-top[0][0])*q,top[0][1]+(top[1][1]-top[0][1])*q];
   const wx=aa[0]+(bb[0]-aa[0])*r,wy=aa[1]+(bb[1]-aa[1])*r;c.fillStyle=seed%2?'#d8d6cb':'#eee7d8';c.fillRect(wx-2,wy-3,5,6)
  }
  for(let k=0;k<Math.max(1,Math.floor(d/24));k++)for(let row=0;row<Math.max(1,Math.floor(h/19));row++){
   const q=(k+1)/(Math.floor(d/24)+1),r=(row+1)/(Math.floor(h/19)+1),aa=[p1[0]+(p2[0]-p1[0])*q,p1[1]+(p2[1]-p1[1])*q],bb=[top[1][0]+(top[2][0]-top[1][0])*q,top[1][1]+(top[2][1]-top[1][1])*q];
   c.fillStyle='#d5d0c2';c.fillRect(aa[0]+(bb[0]-aa[0])*r-2,aa[1]+(bb[1]-aa[1])*r-3,5,6)
  }
 }
 // Calle, aceras y cruces: el recorrido queda siempre en el vacío entre bloques.
 poly([iso(-170,-145),iso(170,-145),iso(170,145),iso(-170,145)],'#e7e4da','#ddd9ce',1);
 poly([iso(-138,-112,1),iso(138,-112,1),iso(138,112,1),iso(-138,112,1)],'#f7f5ee','#d8d4ca',1);
 // Líneas discontinuas de las calles que rodean el centro peatonal.
 c.strokeStyle='#c9c4b8';c.lineWidth=2;c.setLineDash([4,7]);c.beginPath();let p=iso(-151,-128,2);c.moveTo(p[0],p[1]);for(const q of [[151,-128],[151,128],[-151,128],[-151,-128]]){p=iso(q[0],q[1],2);c.lineTo(p[0],p[1])}c.closePath();c.stroke();c.setLineDash([]);
 // Edificios con alturas variadas, ordenados de atrás hacia delante.
 const buildings=[[-122,-91,42,34,47,'#d9d2c4','#c0b8aa','#eeeae0',0],[-64,-91,37,32,71,'#b9c9c3','#9fafaa','#e3e8dc',1],[42,-91,52,38,52,'#f0c8a9','#dca889','#f8deca',2],[111,-88,29,39,84,'#c2c8df','#a9afc8','#e7e8f0',3],[-122,46,39,41,65,'#d1ddb1','#b6c795','#edf0dc',4],[102,46,41,39,56,'#cfb7d7','#b79cbe','#eee1ed',5]];
  buildings.sort((A,B)=>A[0]+A[1]-B[0]-B[1]).forEach(a=>block(...a));
 // Pocket parks and tiny pines on the sidewalk edges.
 function tree(a,b,s=1){const [px,py]=iso(a,b,2);c.fillStyle='#82796b';c.fillRect(px-2,py-3,4,10);for(let k=0;k<3;k++){const z=k*8;c.beginPath();c.moveTo(px,py-23*s+z);c.lineTo(px-9*s+k*2,py-6*s+z);c.lineTo(px+9*s-k*2,py-6*s+z);c.closePath();c.fillStyle=['#567c62','#6b9670','#3e6952'][k];c.fill()}}
  for(const q of [[-145,-46],[-142,4],[-89,112],[-31,112],[78,111],[145,10],[145,-42],[-11,-117]])tree(q[0],q[1],.8);
 // Project labels pinned to their roof edges with a tidy typographic system.
 const projects=[{a:-101,b:-84,name:'01',title:'Casa Lumen',col:'#d96142'},{a:-44,b:-83,name:'02',title:'Pabellón',col:'#5c7f6e'},{a:63,b:-82,name:'03',title:'Archivo',col:'#8c6fa3'},{a:-101,b:56,name:'04',title:'Patio Sur',col:'#bc8745'},{a:121,b:57,name:'05',title:'Taller',col:'#507e9b'}];
 const active=(hit?((hit-1)%projects.length):Math.floor(t*.28)%projects.length);
 projects.forEach((m,i)=>{const [px,py]=iso(m.a,m.b,3);const sel=i===active,scale=sel?1+Math.min(.15,pulse*.09):1;c.globalAlpha=sel?1:.83;dot(px,py-10,sel?8*scale:5,m.col);c.globalAlpha=1;line(px,py-7,px,py-1,m.col,1.3);c.fillStyle='#242522';c.font='700 9px monospace';c.textAlign='left';c.fillText(m.name,px+9,py-14);c.font='11px Arial';c.fillStyle=sel?'#25251f':'#66645d';c.fillText(m.title,px+9,py-3);if(sel){c.strokeStyle=m.col;c.globalAlpha=.4+.25*sin(t*3);c.beginPath();c.arc(px,py-10,13+3*sin(t*2),0,6.283);c.stroke();c.globalAlpha=1}});
 // Ruta cerrada alrededor de las manzanas; el muestreo continuo evita cortes en las esquinas.
 const route=[[-151,-122],[0,-122],[151,-122],[151,0],[151,122],[0,122],[-151,122],[-151,0]],seg=t*12%8,idx=Math.floor(seg),f=seg-idx,A=route[idx],B=route[(idx+1)%8],e=f*f*(3-2*f),ra=[A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e],rb=[A[0]+(B[0]-A[0])*clamp(e+.025,0,1),A[1]+(B[1]-A[1])*clamp(e+.025,0,1)],car=iso(ra[0],ra[1],4),next=iso(rb[0],rb[1],4),heading=atan2(next[1]-car[1],next[0]-car[0]);
 // Furgoneta: sombra elíptica, volumen en tres planos, ventanas, faros y portaequipaje.
 c.save();c.translate(car[0],car[1]);c.rotate(heading);c.globalAlpha=.2;c.fillStyle='#222';c.beginPath();c.ellipse(3,8,21,10,0,0,6.283);c.fill();c.globalAlpha=1;
 c.fillStyle='#1b2223';c.beginPath();c.roundRect(-15,-7,31,16,4);c.fill();
 c.fillStyle='#ef6c39';c.beginPath();c.moveTo(-17,-10);c.lineTo(9,-10);c.lineTo(16,-3);c.lineTo(16,5);c.lineTo(-17,5);c.closePath();c.fill();
 c.fillStyle='#d5512e';c.beginPath();c.moveTo(9,-10);c.lineTo(16,-3);c.lineTo(16,5);c.lineTo(9,2);c.closePath();c.fill();
 c.fillStyle='#b8d0ca';c.beginPath();c.moveTo(3,-8);c.lineTo(8,-8);c.lineTo(13,-3);c.lineTo(3,-3);c.closePath();c.fill();
 c.fillStyle='#f8e9bd';c.fillRect(13,0,3,2);c.fillStyle='#313132';c.fillRect(-12,-1,12,4);c.fillStyle='#272523';c.beginPath();c.arc(-10,6,3,0,6.283);c.arc(10,6,3,0,6.283);c.fill();c.fillStyle='#c5bca9';c.beginPath();c.arc(-10,6,1.2,0,6.283);c.arc(10,6,1.2,0,6.283);c.fill();c.restore();
 c.restore();
 // Title card and route readout sit outside the world projection.
 c.fillStyle='#262621';c.font='700 14px Arial';c.textAlign='left';c.fillText('DISTRITO DE PROYECTOS',24,29);c.fillStyle='#858278';c.font='10px monospace';c.fillText('UN PASEO POR EL TRABAJO DEL ESTUDIO',24,47);
 const current=hit?((hit-1)%5):Math.floor(t*.28)%5,names=['CASA LUMEN','PABELLÓN','ARCHIVO','PATIO SUR','TALLER'];rect(414,286,162,48,'#fbfaf5',8);c.strokeStyle='#dedad0';c.lineWidth=1;c.beginPath();c.roundRect(414,286,162,48,8);c.stroke();c.fillStyle='#8a877c';c.font='9px monospace';c.textAlign='left';c.fillText('PROYECTO DESTACADO',426,300);c.fillStyle='#292925';c.font='700 13px Arial';c.fillText(names[current],426,320);dot(558,312,4,['#d96142','#5c7f6e','#8c6fa3','#bc8745','#507e9b'][current]);
 });
