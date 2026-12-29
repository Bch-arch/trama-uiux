'use strict';
FX('zorroGuia','labCanvas','Marca de estudio en movimiento','#f47738','marca animal geometría estudio cursor identidad visual','Construye una marca geométrica inspirada en un zorro: planos precisos y respuesta sutil al cursor.','Dibuja el emblema con polígonos equilibrados y tres tintas.~Desplaza el eje de luz con el cursor para revelar otro plano.~Expande brevemente los contornos al pulsar y conserva el símbolo abstracto.','Una identidad de estudio animal acompaña la navegación con un emblema sobrio.',({c,t,x,y,ink,pulse,rect,ring,clamp,sin})=>{
 rect(0,0,600,360,'#f2efe8');c.fillStyle='#171a1c';c.font='11px monospace';c.textAlign='left';c.fillText('TRAMA / IDENTIDAD 04',28,31);c.textAlign='right';c.fillText('ESTUDIO DE CAMPO',572,31);
 const cx=300+clamp((x-300)*.025,-9,9),cy=166+clamp((y-180)*.025,-7,7),s=1+pulse*.06;c.save();c.translate(cx,cy);c.scale(s,s);
 const poly=(p,col)=>{c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fillStyle=col;c.fill()};
 poly([[-93,57],[-67,-77],[-6,-111],[-10,25]],'#20282b');poly([[93,57],[67,-77],[6,-111],[10,25]],'#39474a');poly([[-62,48],[-8,-89],[0,83]],'#e8663c');poly([[62,48],[8,-89],[0,83]],'#ff9a57');poly([[-48,56],[0,24],[48,56],[0,91]],'#171a1c');
 const lx=clamp((x-cx)/90,-1,1);c.globalAlpha=.2;c.save();c.beginPath();c.moveTo(-95,-100);c.lineTo(-62,-100);c.lineTo(95,100);c.lineTo(62,100);c.closePath();c.clip();c.translate(lx*38,0);c.fillStyle='#fff4db';c.fillRect(-18,-130,36,270);c.restore();c.globalAlpha=1;c.restore();
 c.strokeStyle='#171a1c';c.beginPath();c.moveTo(42,269);c.lineTo(558,269);c.stroke();c.fillStyle='#171a1c';c.textAlign='left';c.font='500 27px Arial';c.fillText('NÓR',42,307);c.textAlign='right';c.font='11px monospace';c.fillText('ANIMAL FORM / 2025',558,305);c.globalAlpha=.35+.15*sin(t*1.3);ring(300,166,126,'#f4773848',1);c.globalAlpha=1;
});

FX('reguladorGoma','labCanvas','Volumen con retorno elástico','#92e7ce','slider volumen elástico canvas audio ui control arrastre spring elastic overshoot','Diseña un control de volumen profesional con respuesta elástica al arrastre y retorno amortiguado.','Dibuja la tarjeta oscura, las escalas y los iconos de altavoz.~Convierte la posición del puntero en valor y guarda desplazamiento e inercia en cache.~Permite sobrepasar los límites al tirar y devuelve el mando con un resorte amortiguado.','Un mezclador de audio ofrece un control de volumen que se siente directo y preciso.',({c,t,dt,x,y,pressed,ink,cache,rect,dot,line,ring,clamp,sin,cos,exp,smooth})=>{
 rect(0,0,600,360,'#11161b');
 // Fondo con sutiles líneas de instrumento.
 for(let i=0;i<18;i++){c.globalAlpha=.07;c.fillStyle='#c8e3df';c.fillRect(0,22+i*18,600,1)}c.globalAlpha=1;
 const bx=72,by=77,bw=456,bh=206;rect(bx,by,bw,bh,'#202a31',22);rect(bx+1,by+1,bw-2,bh-2,'#202a31',21);
 c.fillStyle='#dce9e6';c.font='600 14px Arial';c.textAlign='left';c.fillText('SALIDA PRINCIPAL',bx+25,by+29);c.fillStyle='#8e9c9b';c.font='11px monospace';c.fillText('MASTER / 01',bx+25,by+49);
 const left=bx+67,right=bx+bw-54,trackY=by+118,span=right-left;
 const demo=pressed?0:Math.max(0,1-(cache.rest||0));
 cache.rest=pressed?5:Math.max(0,(cache.rest||0)-dt);
 const anchor=.67+demo*(.29*sin(t*2.1)-.1*cos(t*4.2));
 let value=cache.val??anchor,velocity=cache.vel??0,target=value;
 if(pressed){target=clamp((x-left)/span,-.18,1.18);const raw=(x-left)/span;cache.over=clamp(raw,-.18,1.18)-clamp(raw);value+= (target-value)*clamp(dt*18,.12,.85);velocity=clamp((value-(cache.val??value))/Math.max(dt,.001),-3,3)}
 else{const pull=(anchor-value)*78;velocity=(velocity+pull*dt)*exp(-dt*7.8);value+=velocity*dt; if(Math.abs(value-anchor)<.0015&&Math.abs(velocity)<.012){value=anchor;velocity=0}cache.over=(cache.over||0)*exp(-dt*5)}
 cache.val=value;cache.vel=velocity;
 // Ticks and halo.
 for(let i=0;i<=20;i++){const px=left+span*i/20,major=i%5===0;c.globalAlpha=major?.72:.3;line(px,trackY-13,px,trackY-(major?4:8),major?'#c7d5d0':'#8a9993',1)}c.globalAlpha=1;
 rect(left,trackY-3,span,6,'#101518',3);const shown=clamp(value,0,1),filled=span*shown;
 const gradient=c.createLinearGradient(left,trackY,right,trackY);gradient.addColorStop(0,'#5dc7bb');gradient.addColorStop(.72,ink);gradient.addColorStop(1,'#f5d38c');rect(left,trackY-3,filled,6,gradient,3);
 // Glossy knob and elastic tail beyond the normal range.
 const knobX=left+span*value,knobY=trackY+cache.over*8;
 c.globalAlpha=.18;dot(knobX,knobY,27,ink);c.globalAlpha=1;rect(knobX-12,knobY-18,24,36,'#d7e5df',11);rect(knobX-9,knobY-15,18,30,'#eff6f1',9);rect(knobX-7,knobY-13,5,11,'#ffffffa8',3);
 c.fillStyle='#dce9e6';c.font='500 32px Arial';c.textAlign='right';c.fillText(Math.round(shown*100)+'%',bx+bw-24,by+42);
 // Vector speaker icons with a low amplitude visualizer.
 const sy=by+117;c.fillStyle='#9eadab';c.beginPath();c.moveTo(bx+24,sy-7);c.lineTo(bx+33,sy-7);c.lineTo(bx+44,sy-16);c.lineTo(bx+44,sy+16);c.lineTo(bx+33,sy+7);c.lineTo(bx+24,sy+7);c.closePath();c.fill();
 c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.arc(bx+43,sy,18,-.85,.85);c.stroke();c.beginPath();c.arc(bx+43,sy,27,-.83,.83);c.stroke();
 c.strokeStyle='#9eadab';c.lineWidth=1.4;c.beginPath();c.arc(bx+bw-26,sy,6,-.9,.9);c.stroke();c.beginPath();c.arc(bx+bw-26,sy,12,-.9,.9);c.stroke();
 // Small meter pulses only while active, but animation runs from the first frame.
 for(let i=0;i<12;i++){const hh=4+shown*(6+16*Math.abs(sin(t*3.1+i*.58)));rect(bx+144+i*12,by+171-hh/2,5,hh,i/12<shown?ink:'#63716f',2)}
 c.fillStyle='#8c9996';c.font='10px monospace';c.textAlign='left';c.fillText('−∞',left-11,by+157);c.textAlign='right';c.fillText('0 dB',right+13,by+157);
 c.fillStyle='#9ba9a6';c.font='11px monospace';c.textAlign='left';c.fillText('DRAG TO SET LEVEL',bx+25,by+bh-17);c.textAlign='right';c.fillText('STEREO  ·  48 kHz',bx+bw-25,by+bh-17);
 });

FX('alasEnjambre','labCanvas','Herbario cinético','#bd72ff','botánica abstracta campo de formas orgánicas composición editorial','Reorganiza formas botánicas entre una roseta radial y una lámina abierta, con respuesta leve al cursor.','Distribuye módulos lanceolados alrededor de un eje.~Interpola entre la roseta y una retícula conservando la escala.~Desvía las formas cercanas al puntero y reduce el detalle en modo lite.','Una apertura para una exposición de botánica contemporánea, construida como estudio de formas y color.',({c,t,x,y,cache,rect,line,ring,sin,cos,sqrt,rnd})=>{
 rect(0,0,600,360,'#101016');c.fillStyle='#f1eadf';c.font='10px monospace';c.textAlign='left';c.fillText('HERBARIO / FORMA 07',27,29);c.textAlign='right';c.fillText('ESTUDIO DE CRECIMIENTO',573,29);
 const phase=.5+.5*sin(t*.63),cx=300,cy=177,count=cache.lite?52:86,cols=['#b1d18b','#e6a879','#b08cc9','#d7c5a5','#78a899'];c.globalAlpha=.22;ring(cx,cy,102,'#c9b5e9',1);ring(cx,cy,142,'#c9b5e933',1);c.globalAlpha=1;
 for(let i=0;i<count;i++){const a=i*2.399963+t*.035,q=sqrt(rnd(i+17)),rad=25+q*122,rx=cx+cos(a)*rad,ry=cy+sin(a)*rad*.67,gx=80+(i%11)*44,gy=93+Math.floor(i/11)*28;let px=rx+(gx-rx)*phase,py=ry+(gy-ry)*phase;const dx=px-x,dy=py-y,d=Math.sqrt(dx*dx+dy*dy),push=d<65?(1-d/65)*13:0;px+=d?dx/d*push:0;py+=d?dy/d*push:0;const len=12+q*19,w=3+q*5,ang=a+phase*.7;c.save();c.translate(px,py);c.rotate(ang);c.globalAlpha=.7+.2*sin(t+i);c.beginPath();c.moveTo(-len/2,0);c.quadraticCurveTo(-len*.08,-w,len/2,-w*.14);c.quadraticCurveTo(len*.12,w*.8,-len/2,0);c.fillStyle=cols[i%cols.length];c.fill();c.strokeStyle='#f3e5ca88';c.lineWidth=.7;c.beginPath();c.moveTo(-len*.38,0);c.lineTo(len*.36,-w*.05);c.stroke();c.restore()}
 c.globalAlpha=1;c.strokeStyle='#e5d9c4';c.beginPath();c.moveTo(27,319);c.lineTo(573,319);c.stroke();c.fillStyle='#e5d9c4';c.textAlign='left';c.font='10px monospace';c.fillText(phase>.5?'PLATE 07 / INDEXED':'PLATE 07 / RADIAL',27,340);c.textAlign='right';c.fillText('BOTANICAL STUDIES',573,340);
});
