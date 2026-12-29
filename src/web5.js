FX('cobalt','mouse','Estela ASCII','#1045d8','cursor ratón ascii letras símbolos código puntos caracteres rastro azul cobalto','Convertir el recorrido del puntero en una nube de caracteres que se dispersa al perder intensidad.','Guarda posiciones sucesivas del cursor y añade una ondulación lateral a las más antiguas.~Calcula la distancia desde cada celda de texto hasta el rastro y elige un signo según la cercanía.~Aclara los signos más densos y ensancha la nube al pulsar.','Una portada de programación dibuja con caracteres mientras el lector recorre la pantalla.',({c,t,dt,x,y,ink,pulse,pressed,cache,hit,rect,glow,rnd,mix,sin,cos,clamp,floor,exp,sqrt,max,mini})=>{
  rect(0,0,600,360,ink);
  const n=mini?20:34,chars='·.:;~+*x#%@@',s=mini?10:8;
  if(cache.hit!==hit){
    cache.hit=hit;cache.path=Array.from({length:n+1},(_,i)=>[x-i*10,y+45*sin(i*.19)]);
  }
  const path=cache.path;
  path[0]=[x,y];
  const field=[];
  for(let i=0;i<=n;i++){
    let q=i/n,a=path[i];
    if(i){const k=1-exp(-dt*23);a[0]=mix(a[0],path[i-1][0],k);a[1]=mix(a[1],path[i-1][1],k)}
    const px=a[0]+(34*sin(8*q-t*2)-110)*q,py=a[1]+(78*sin(9*q+t*2.4)+28*cos(q*14-t))*sqrt(q);
    const r=(70+21*sin(12*q-3*t)+pulse*64+pressed*15)*(1-.58*q);
    field.push([px,py,1/(r*r),q]);
  }
  glow(x,y,118,'#83ecff',.3);
  c.textAlign='center';c.textBaseline='middle';c.font='bold '+(s+3)+'px monospace';
  const bright=(parseInt(ink.slice(1,3),16)*.3+parseInt(ink.slice(3,5),16)*.6+parseInt(ink.slice(5),16)*.1)>161;
  for(let j=0;j<36;j++)for(let i=0;i<600/s;i++){
    const a=s*(i+.5),b=j*10+5,id=i+j*91;
    let d=5,q=0;
    for(let k=0;k<=n;k++){
      const p=field[k],dx=a-p[0],dy=b-p[1],dist=(dx*dx+dy*dy)*p[2];
      if(dist<d){d=dist;q=p[3]}
    }
    const jitter=rnd(id+floor(t*6+rnd(id))*91),flow=sin(a*.055+b*.08-5*t+4*q);
    const v=1.26-sqrt(d)*.77-q*.42+(jitter-.5)*.46+flow*.11;
    if(v<=0&&rnd(id)>.17)continue;
    c.globalAlpha=clamp(.12+max(0,v)*1.4+(v<=0?jitter*.16:0));
    c.fillStyle=bright?'#10203b':v>.48?'#ffffff':'#a7efff';
    c.fillText(chars[floor(clamp(v)*11)],a,b);
  }
  c.globalAlpha=1;
  c.translate(x,y);c.beginPath();c.moveTo(-6,-12);c.lineTo(12,4);c.lineTo(3,5);c.lineTo(-2,13);c.closePath();c.lineWidth=3;c.strokeStyle='#102352';c.stroke();c.fillStyle='#fff';c.fill();
});

FX('ribbon','mouse','Cinta de luz','#8d67ff','estela neón aurora cursor ratón luz filamentos multicolor ondas cinta','Dibujar una cinta luminosa que se retuerce y sigue cada cambio de dirección.','Une el puntero a una fila de puntos con distintos retardos.~Desplaza cada hilo con una onda que cambia de fase a lo largo de la cinta.~Superpón los colores con mezcla aditiva para iluminar los cruces.','En la entrada de un festival de música, el puntero deja una firma de luz.',({c,t,dt,x,y,ink,cache,hit,pulse,pressed,mini,sin,cos,exp,mix,rect,curve,glow,grad,dot,stars})=>{
  rect(0,0,600,360,'#070614');stars(92,'#c7befd',.008);
  glow(x,y,230,ink,.17);
  const n=90;
  if(cache.hit!==hit){cache.hit=hit;cache.p=Array.from({length:n+1},(_,i)=>[x-i*3.5,y])}
  let p=cache.p,k=1-exp(-dt*46);
  p[0]=[x,y];
  const pts=p.map((a,i)=>{
    if(i){a[0]=mix(a[0],p[i-1][0],k);a[1]=mix(a[1],p[i-1][1],k)}
    const q=i/n,w=sin(q*2.7),b=q*9-2.6*t;
    return [a[0]+w*72*sin(6*q-2*t)-q*85,a[1]+w*91*cos(b*.78),w*(54+pressed*21+42*pulse)*cos(b),w*56*sin(b*1.14)];
  });
  c.globalCompositeOperation='lighter';
  const count=mini?30:50;
  for(let j=0;j<=count;j++){
    const h=j/count*2-1;
    const path=(q,i)=>[pts[i][0]+h*pts[i][2],pts[i][1]+h*pts[i][3]+q*12*sin(5*h+t*3+q*9)];
    const g=grad(x,y,pts[n][0],pts[n][1],'#fff8dc',h<-.5?'#37dcff':h>.55?'#ff4371':ink,ink+'00');
    c.globalAlpha=.16+.26*h*h;curve(n,path,g,j%9===0?1.6:.9);
    if(j%5===0){c.globalAlpha=.065;curve(n,path,g,13)}
  }
  c.globalAlpha=1;glow(x,y,44,ink,.75);glow(x,y,16,'#ffdbce',.8);dot(x,y,3.7,'#ffffff');
});

FX('lensTrail','mouse','Ventana nocturna','#ff633d','cursor ratón lente máscara revelar paisaje día noche montaña eclipse','Descubrir una versión nocturna de un paisaje dentro de una lente móvil.','Dibuja el cielo, el sol y varias crestas con ondas de distinta frecuencia.~Recorta un círculo en la posición del puntero y repite el paisaje con una paleta nocturna.~Amplía la escena interior desde el centro de la lente y aumenta su radio al pulsar.','Una guía de montaña permite explorar la misma silueta al amanecer y al anochecer.',({c,t,x,y,ink,pulse,pressed,rect,dot,ring,line,curve,grad,grain,sin,cos,rnd,T})=>{
  const r=92+29*pulse+pressed*15;
  function vista(noche){
    rect(-30,-30,660,420,noche?grad(0,14,0,275,'#081237','#343270','#b67785'):grad(0,0,0,280,'#ffebc4','#ffd1a6',ink));
    if(noche)for(let i=0;i<125;i++)dot(rnd(i)*600,rnd(i+222)*219,.4+rnd(i+60),'#ffffffbe');
    const a=328+19*cos(.45*t),b=123+9*sin(.6*t);
    dot(a,b,58,noche?'#fff5cc':ink);
    if(noche)dot(a+15,b-14,52,'#282759');
    else for(let i=0;i<10;i++)line(a-62,b+8+i*5,a+62,b+8+i*5,'#ffdbaf',.65+i*.22);
    const colors=noche?['#464682','#292f68','#171d45','#0c1232','#060c23']:['#e99770','#c46b53','#95434a','#5b2940','#281d33'];
    for(let j=0;j<5;j++){
      c.beginPath();c.moveTo(-20,380);
      for(let a=-20;a<=620;a+=2){
        const h=158+j*39+35*sin(a*.012+j*4+t*.14)+16*cos(a*.026+j*7)+5*sin(a*.088+j)+2*cos(a*.28+j);
        c.lineTo(a,h);
      }
      c.lineTo(620,380);c.closePath();c.fillStyle=colors[j];c.fill();
    }
  }
  vista(false);grain(2600);
  c.save();c.beginPath();c.arc(x,y,r,0,T);c.clip();c.translate(x,y);c.scale(1.21,1.21);c.translate(-x,-y);vista(true);grain();c.restore();
  ring(x,y,r,'#fff7de',2);ring(x,y,r+5,'#fff7de99',.8);
  for(let i=0;i<4;i++){const a=i*T/4+t*.24;line(x+(r+4)*cos(a),y+(r+4)*sin(a),x+(r+11)*cos(a),y+(r+11)*sin(a),'#fff7de',1.5)}
});

FX('vortex','mouse','Vórtice orbital','#ff7639','cursor ratón agujero negro galaxia polvo estrellas órbitas espiral gravedad','Atraer cientos de motas hacia un núcleo que se desplaza con el puntero.','Distribuye las partículas en cuatro brazos con pequeñas variaciones de radio y ángulo.~Aumenta la velocidad angular cerca del centro y aplana las órbitas para simular perspectiva.~Traza un arco corto por mota y enciende el borde del núcleo al pulsar.','En un observatorio virtual, el visitante desplaza el centro de una galaxia.',({c,t,x,y,ink,mini,pulse,pressed,rect,stars,glow,dot,ring,rnd,fract,cos,sin,log,T})=>{
  rect(0,0,600,360,'#09080d');stars(150,'#ffe4d2',.008);
  glow(x,y,235,ink,.2);
  c.translate(x,y);c.rotate(-.39+sin(t*.57)*.2);c.scale(1,.61+.08*cos(t*.6));
  c.globalCompositeOperation='lighter';
  const core=39+pressed*11+pulse*28;
  for(let i=0;i<(mini?495:1110);i++){
    const q=fract(rnd(i+2206)-t*.058),r=core+q*q*306;
    const a=i%4*T/4+log(r)*3.1+t*.86+1.9*(rnd(i+121)-.5)*(rnd(i+289)+.22)+3*core/r;
    c.globalAlpha=(1-q*.93)*(.22+.77*rnd(i+89));
    ring(0,0,r,i%6===0?'#fff6cf':i%5===0?'#ffb682':ink,.45+1.7*rnd(i+666),a,a+.014+rnd(i+71)*.1*core/r);
  }
  c.globalAlpha=1;glow(0,0,core*2.6,ink,.8);ring(0,0,core+1,'#ffdea1',3);
  c.globalCompositeOperation='source-over';dot(0,0,core,'#08070d');ring(0,0,core,'#fffce6',1.3);
});

FX('cardWake','mouse','Abanico de sellos','#f5532c','cursor ratón abanico naipes estela tarjetas estampas cartel geometría','Desplegar una baraja de impresos que gira con el movimiento del cursor.','Vincula cada tarjeta a la anterior con una pequeña demora.~Rota los sellos alrededor de su centro y alterna la tinta con el color del papel.~Dibuja del fondo al frente para mantener visible la tarjeta que encabeza el gesto.','En el catálogo de una imprenta, el cursor despliega una serie de tarjetas de muestra.',({c,t,dt,x,y,ink,pulse,cache,hit,rect,mix,exp,cos,sin,T,label,grain,line})=>{
  rect(0,0,600,360,'#d9d6cf');
  for(let i=0;i<600;i+=24)for(let j=0;j<360;j+=24)rect(i+11,j+11,1.3,1.3,'#a19f98');
  const n=13;
  if(cache.hit!==hit){cache.hit=hit;cache.p=Array.from({length:n},(_,i)=>[x-i*14,y])}
  const p=cache.p,k=1-exp(-dt*12);p[0]=[x,y];
  for(let j=1;j<n;j++){p[j][0]=mix(p[j][0],p[j-1][0],k);p[j][1]=mix(p[j][1],p[j-1][1],k)}
  for(let j=n-1;j>=0;j--){
    const q=j/(n-1),a=q*3.6+t*.86,paper=[ink,'#f9f3dc','#181818'][j%3],print=['#151517',ink,'#fff8e7'][j%3];
    c.save();c.translate(p[j][0]+q*99*cos(a),p[j][1]+q*69*sin(a));c.rotate(.19*sin(t)-q*(1.38+pulse));
    rect(-54,-72,116,154,'#11111131',6);rect(-58,-77,116,154,paper,6);
    label('Nº '+String(j+1).padStart(2,'0'),-46,-62,10,print,'monospace',700,'left');label('✳',42,-62,14,print);
    line(-46,54,46,54,print,1);label('E D I C I Ó N',0,63,9,print,'Arial',700);
    c.rotate(t*.35+j*.2);
    for(let i=0;i<18;i++){c.rotate(T/18);rect(-3,-45,6,33,print,2)}
    c.restore();
  }
  grain();
});

FX('compassField','mouse','Campo magnético','#c6ff36','cursor ratón agujas brújula flechas imán campo vectorial rejilla magnética','Orientar una retícula de agujas hacia un imán que sigue al puntero.','Coloca una aguja en cada punto de una cuadrícula regular.~Obtén el ángulo hasta el puntero y añade un giro que decae con la distancia.~Al pulsar, propaga un anillo que eleva y gira las agujas a su paso.','En la portada de una brújula digital, todas las agujas señalan el punto de contacto.',({c,t,x,y,ink,pulse,age,pressed,rect,dot,ring,glow,sin,exp,atan2,hypot,abs,T})=>{
  rect(0,0,600,360,'#101918');glow(x,y,208,ink,.14);
  for(let j=0;j<15;j++)for(let i=0;i<25;i++){
    const a=i*24+12,b=j*24+12,d=hypot(x-a,y-b),w=exp(-d/138),wave=exp(-abs(d-age*281)/34);
    const turn=atan2(y-b,x-a)+w*(1.7+.6*sin(t*2-d*.026)+pressed)+wave*3;
    c.save();c.translate(a,b);c.rotate(turn);c.scale(.69+w*.63+wave*.32,.67+w*1.15);
    c.globalAlpha=.28+.72*w+wave*.3>1?1:.28+.72*w+wave*.3;
    c.fillStyle=ink;c.beginPath();c.moveTo(12,0);c.lineTo(-3,-4);c.lineTo(-1,0);c.lineTo(-3,4);c.closePath();c.fill();
    c.fillStyle='#e9f7df';c.beginPath();c.moveTo(-12,0);c.lineTo(-3,-4);c.lineTo(-1,0);c.lineTo(-3,4);c.closePath();c.fill();
    c.restore();
  }
  dot(x,y,19,'#101918');ring(x,y,17,ink,1.5);dot(x,y,8+pulse*5,ink);
});
