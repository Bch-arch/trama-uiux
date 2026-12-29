FX('letterscape','letters','Forma líquida','#f4f4f5','tipografía cinética letras orgánicas ondulación fluida texto deformación ola portada','Hacer que una palabra se ondule como una superficie flexible sin perder su silueta.','Dibuja la palabra con poco espacio entre las letras en un lienzo auxiliar.~Recorre la imagen en tiras verticales y desplaza la base de cada tira con dos ondas.~Estira las tiras bajo el puntero y lanza una onda desde el punto de contacto al pulsar.','En la portada de una revista de diseño, la cabecera cambia de forma al pasar el dedo.',({c,t,x,y,hit,pulse,ink,cache,mini,sin,cos,abs,exp,rect,grad,grain})=>{
  rect(0,0,600,360,'#111113');
  const d=mini?1:2;
  if(cache.color!==ink){
    const sheet=document.createElement('canvas');
    sheet.width=600*d;sheet.height=360*d;
    const b=sheet.getContext('2d');
    b.scale(d,d);
    b.font='900 200px Arial, sans-serif';
    const letters=[...'Forma'],widths=letters.map(ch=>b.measureText(ch).width),gap=12;
    const w=widths.reduce((a,z)=>a+z,0)-gap*4;
    const h=b.measureText('F').actualBoundingBoxAscent||138;
    b.translate(300,180);b.transform(512/w,0,-.12,155/h,0,0);
    const sheen=b.createLinearGradient(-12,-h*.45,30,h*.65);
    [ink,'#ffffff',ink,ink+'c4'].forEach((col,i)=>sheen.addColorStop(i/3,col));
    b.fillStyle=sheen;
    let left=-w/2;
    letters.forEach((ch,i)=>{b.fillText(ch,left,h*.48);left+=widths[i]-gap});
    cache.sheet=sheet;cache.color=ink;
  }
  const step=mini?4:2,dir=hit%2?-1:1;
  for(let i=0;i<600;i+=step){
    const dx=i-x,k=exp(-dx*dx/12700),a=i*.014-t*1.95;
    const dy=17*sin(a)+8*cos(i*.025+t*1.37)+(y-180)*k*.23+30*pulse*sin(abs(dx)*.032-t*9)*dir;
    const s=1+.11*cos(a)+.17*k+.08*pulse;
    c.drawImage(cache.sheet,i*d,70*d,step*d,220*d,i,180-110*s+dy,step+.035,220*s);
  }
  c.translate(516+6*sin(t),100+10*cos(.8*t));
  c.rotate(.16*sin(t*1.3)+pulse*dir);
  c.fillStyle=ink;c.beginPath();c.moveTo(0,-25);
  for(let j=0;j<4;j++){c.quadraticCurveTo(1.7,-1.7,25,0);c.rotate(Math.PI/2)}
  c.fill();grain(1150);
});

FX('particleText','letters','Letras de luz','#f5f7ff','partículas letras puntos polvo dispersión luz texto luminoso constelación partículas de texto','Construir letras con motas de luz que se apartan del puntero y vuelven a encajar.','Usa la opacidad de un texto auxiliar como plantilla para repartir los puntos.~Guarda una posición de origen, una fase y un radio para cada mota.~Aleja las motas cercanas al cursor y dispersa el conjunto al pulsar antes de devolverlo a su sitio.','Una instalación de arte digital deja que el público atraviese el título con la mano.',({c,t,x,y,hit,pulse,ink,mini,cache,rnd,sin,cos,exp,hypot,rect,glow,T})=>{
  rect(0,0,600,360,'#0b0b0d');
  if(!cache.points){
    const field=document.createElement('canvas');
    field.width=600;field.height=360;
    const b=field.getContext('2d',{willReadFrequently:true});
    b.font='900 220px Arial, sans-serif';b.textAlign='center';
    const m=b.measureText('LUZ');
    b.translate(300,180);b.scale(452/m.width,162/(m.actualBoundingBoxAscent||151));
    b.fillText('LUZ',0,(m.actualBoundingBoxAscent||151)/2);
    const pixels=b.getImageData(0,0,600,360).data,points=[];
    const step=mini?5:3.5;
    for(let j=70;j<289;j+=step)for(let i=55;i<545;i+=step){
      const key=points.length+731;
      const a=i+step*(rnd(key*5)-.5),z=j+step*(rnd(key*5+1)-.5);
      if(pixels[((z|0)*600+(a|0))*4+3]>100)points.push([a,z,rnd(key*5+2)*T,rnd(key*5+3),rnd(key*5+4)]);
    }
    cache.points=points;
  }
  glow(x,y,118,ink,.08);
  c.fillStyle=ink;
  for(const [a,b,phi,r,q] of cache.points){
    const dx=a-x,dy=b-y,h=hypot(dx,dy)+.01;
    const repel=exp(-h*h/2600)*(24+23*r),wave=sin(t*2+phi);
    const free=1.3+q**25*(23+21*wave)+pulse*(42+136*r);
    const p=a+dx*repel/h+free*cos(phi+t*.68+hit),z=b+dy*repel/h+free*sin(phi+t*.68+hit);
    const size=(mini?1.45:1.16)*(.72+.76*r+.24*wave);
    c.globalAlpha=.48+.49*(.5+.5*wave);
    c.beginPath();c.arc(p,z,size,0,T);c.fill();
    if(r>.995&&wave>.24){c.fillRect(p-.45,z-6,.9,12);c.fillRect(p-6,z-.45,12,.9)}
  }
  c.globalAlpha=1;
});

FX('typeRing','letters','Anillo de letras','#e5e7eb','anillo circular texto 3d órbita rotación cilindro aro banda perspectiva','Envolver una frase alrededor de un cilindro invisible y poder inclinarlo con el puntero.','Reparte los caracteres a intervalos iguales en una circunferencia.~Proyecta sus posiciones en una elipse y orienta cada letra con la tangente local.~Pinta primero la cara lejana con menos luz e invierte el giro al pulsar.','Un sello giratorio anuncia el ciclo de un festival de danza en su página de entrada.',({c,t,u,v,hit,pulse,ink,sin,cos,T,abs,rect,glow})=>{
  rect(0,0,600,360,'#111112');
  const word='GIRA·'.repeat(4),phase=(hit%2?-1:1)*(t*.48+pulse*.9)+u*.85-.31;
  const tilt=.36+.13*v+.042*sin(t*.73),r=205+16*pulse,items=[];
  glow(300,180,210,ink,.065);
  c.translate(300,180);c.rotate(-.17+.18*u);
  for(let i=0;i<word.length;i++){
    const a=i*T/word.length+phase,s=sin(a),z=cos(a),k=1/(1-.12*z);
    items.push({s,z,k,ch:word[i]});
  }
  c.font='900 100px Arial, sans-serif';c.textAlign='center';
  items.sort((a,b)=>a.z-b.z);
  for(const {s,z,k,ch} of items){
    if(abs(z-.12)<.012)continue;
    const w=ch==='I'?27:ch==='·'?22:59;
    const sx=w/c.measureText(ch).width,lit=(z+1)*.5;
    c.save();c.translate(r*s*k,r*tilt*z*k);
    c.transform((z-.12)*k*k*sx,-tilt*s*k*k*sx,0,k*1.34,0,0);
    c.globalAlpha=.23+.77*lit*lit;c.fillStyle=ink;c.fillText(ch,0,34);c.restore();
  }
});

FX('typeEcho','letters','Eco tipográfico','#e1e2e6','eco contornos repetición extrusión estela trazo perspectiva letras profundidad','Dar profundidad a una palabra mediante una sucesión de contornos cada vez más pequeños.','Calcula la dirección de fuga a partir de la posición del puntero.~Apila copias del contorno de menor a mayor y separa sus centros a lo largo de una curva.~Rellena la cara frontal y expande la distancia entre capas al pulsar.','El nombre de un ciclo de conciertos deja una estela que responde al movimiento del público.',({c,t,u,v,hit,pulse,ink,sin,cos,rect,grad})=>{
  rect(0,0,600,360,'#0e0e10');
  c.font='900 180px Arial, sans-serif';c.textAlign='center';
  const w=390/c.measureText('ECO').width,tilt=hit%2?1:-1;
  const dx=91*sin(.93*t+.74)+85*u,dy=tilt*(89*cos(t*.98-.67)+49*v);
  for(let i=19;i>=0;i--){
    const f=i/19,k=1-f*.29,offset=f*(1+.38*pulse)-.32;
    c.save();c.translate(300+dx*offset+16*sin(f*3+t),180-dy*offset);
    c.transform(k*w,0,-.17*k,k*1.08,0,0);
    if(i){
      c.lineWidth=1.42;c.strokeStyle=ink;c.globalAlpha=.88-.64*f;c.strokeText('ECO',0,62);
    }else{
      c.fillStyle=grad(0,-66,12,71,'#ffffff',ink,ink,'#98999e');c.fillText('ECO',0,62);
    }
    c.restore();
  }
});

FX('typeBeat','letters','Ritmo variable','#e5e5e3','ritmo compás letras escala pulsación estirar variable anchura condensada','Variar el ancho de las letras al compás de una onda sin mover los márgenes de la palabra.','Asigna a cada letra una anchura inicial según su forma.~Amplía las letras que estén cerca del cursor y reparte el ancho disponible entre todas.~Ajusta las alturas con un segundo ritmo y cambia la dirección de la onda al tocar.','Una sala de música usa un título que marca el compás mientras se explora su cartel.',({c,t,x,v,hit,pulse,ink,sin,cos,exp,rect,grain})=>{
  rect(0,0,600,360,ink);
  c.fillStyle='#111113';c.font='900 200px Arial, sans-serif';
  const text='RITMO',beat=(hit%2?-1:1)*t*2.7,metrics=[],h=c.measureText('H').actualBoundingBoxAscent||138;
  let sum=0;
  for(let i=0;i<text.length;i++){
    const m=c.measureText(text[i]),a=i*1.38-beat,d=x-100-i*100;
    const w=(m.actualBoundingBoxRight+m.actualBoundingBoxLeft)*(.87+.32*cos(a)+.7*exp(-d*d/9500));
    metrics.push([m,w,a]);sum+=w;
  }
  let left=38;
  for(let i=0;i<text.length;i++){
    const [m,w,a]=metrics[i],slot=500*w/sum,height=175+52*sin(a+.52)+v*27+36*pulse*cos(i*1.6);
    c.save();c.translate(left,180+height/2+9*cos(a-.3));
    c.scale(slot/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft),height/h);
    c.fillText(text[i],m.actualBoundingBoxLeft,0);c.restore();left+=slot+6;
  }
  grain(1800);
});

FX('typeLoupe','letters','Lente de tinta','#e7e8eb','lente lupa zoom máscara negativo inversión tinta tipografía serif cursor','Descubrir una segunda versión de la palabra dentro de una lupa móvil.','Centra una palabra en cursiva y dibuja solo su contorno.~Recorta un círculo alrededor del cursor y rellénalo con el color de la tinta.~Amplía la palabra desde el centro del círculo y cambia entre relleno y contorno al pulsar.','El catálogo de una fundición tipográfica permite examinar los remates de sus letras.',({c,t,x,y,hit,pulse,ink,sin,T,rect,ring,line})=>{
  const bg='#111113',a=300+(x-300)*.83,b=180+(y-180)*.62,r=99+9*sin(t*1.6)+31*pulse;
  rect(0,0,600,360,bg);
  c.font='italic 230px Georgia, "Times New Roman", serif';c.textAlign='center';
  const m=c.measureText('Lente'),k=476/m.width,h=152/(m.actualBoundingBoxAscent||150);
  function word(col,outline){
    c.save();c.translate(298,180);c.scale(k,h);
    c.strokeStyle=col;c.fillStyle=col;c.lineWidth=1.6;
    const base=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    if(outline)c.strokeText('Lente',0,base);else c.fillText('Lente',0,base);
    c.restore();
  }
  word(ink,hit%2===0);
  c.save();c.beginPath();c.arc(a,b,r,0,T);c.clip();rect(0,0,600,360,ink);
  const z=1.37+.07*sin(t)+.45*pulse;
  c.translate(a,b);c.scale(z,z);c.translate(-a,-b);word(bg,hit%2===1);c.restore();
  ring(a,b,r+5,ink+'85',.8);
  for(const sign of [-1,1]){
    line(a+sign*(r+3),b,a+sign*(r+12),b,ink,1);
    line(a,b+sign*(r+3),a,b+sign*(r+12),ink,1);
  }
});

FX('typeFold','letters','Papel plegado','#f0efea','texto cinta pliegues papel acordeón marquesina infinita banda titular','Desplazar una frase continua sobre una tira de papel doblada en tres planos.','Divide la tira en tramos y alterna la inclinación de sus bordes.~Recorta cada plano y proyecta la misma línea de texto a ambos lados de los dobleces.~Oscurece las caras que se alejan y ajusta la profundidad del pliegue con el puntero.','La agenda de un museo anuncia la próxima exposición en una franja que se despliega.',({c,t,u,v,hit,pulse,ink,sin,fract,rect,grad,grain})=>{
  rect(0,0,600,360,'#0f0f10');
  const depth=52+v*22+sin(t*.84)*9+18*pulse,span=145+u*32;
  const points=[[-8,180+depth*.25],[300-span,180-depth],[300+span,180+depth],[608,180-depth*.25]];
  c.font='900 131px Arial, sans-serif';c.textAlign='left';
  const text='FLUJO · ',w=c.measureText(text).width;
  const shift=fract((t*(hit%2?-62:62)-96+u*106)/w)*w;
  for(let j=0;j<3;j++){
    const [a,b]=points[j],[z,q]=points[j+1],width=z-a;
    c.save();c.transform(1,(q-b)/width,0,1,a,b);
    c.beginPath();c.rect(0,-70,width+.35,140);c.clip();
    rect(0,-70,width+1,140,ink);
    c.fillStyle='#151517';
    for(let p=-shift-a;p<width;p+=w)c.fillText(text,p,45);
    const shadow=j===0?['#00000015','#00000088']:j===1?['#0000001a','#ffffff10','#00000005']:['#00000096','#00000023'];
    rect(0,-70,width+1,140,grad(0,0,width,0,...shadow));
    c.restore();
  }
  grain(1500);
});

FX('typeSlice','letters','Corte óptico','#e7e8ec','corte óptico fragmentos barrido franjas reflejo brillo escáner texto distorsión','Cruzar un titular con una banda de refracción que desplaza y refleja pequeños cortes de las letras.','Compón un titular alto y estrecho en un lienzo transparente.~Recorre la imagen por filas y calcula la distancia de cada una a una banda inclinada.~Desplaza y refleja las filas de la banda según el cursor y amplía el corte al pulsar.','Una cabecera de fotografía experimental simula el paso de una lámina de vidrio por el título.',({c,t,u,v,hit,pulse,ink,cache,mini,sin,cos,exp,abs,rect,grad})=>{
  rect(0,0,600,360,'#101011');
  const d=mini?1:2;
  if(cache.tint!==ink){
    const s=document.createElement('canvas');s.width=600*d;s.height=360*d;
    const b=s.getContext('2d');b.scale(d,d);b.translate(300,180);
    b.rotate(.12);b.fillStyle=ink;b.textAlign='center';b.font='900 185px Arial, sans-serif';
    const m=b.measureText('CORTE'),h=m.actualBoundingBoxAscent||127;
    b.scale(502/m.width,183/h);b.fillText('CORTE',0,h*.49);
    cache.type=s;cache.tint=ink;
  }
  c.translate(300,180);c.rotate(-.12);c.translate(-300,-180);
  const mid=180+v*61+42*sin(t*1.45),radius=22+9*cos(t*1.2)+24*pulse;
  const strength=(hit%2?-1:1)*(22+15*u+23*pulse);
  for(let j=24;j<336;j++){
    const a=(j-mid)/radius,f=abs(a)<1,source=f?mid-a*radius:j;
    const dx=f?strength*(1-.8*a):-.36*strength*exp(-((abs(a)-1)**2)*3);
    c.drawImage(cache.type,0,source*d,600*d,d,dx,j,600,1.06);
  }
  rect(-32,mid-radius,664,radius*2,grad(0,mid-radius,0,mid+radius,'#ffffff9a','#ffffff20','#00000058','#ffffff38'));
  rect(-32,mid-radius,664,1,ink);rect(-32,mid+radius,664,.75,ink+'97');
});
