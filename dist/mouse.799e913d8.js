FX("cobalt","mouse","Estela ASCII","#1045d8","cursor ratón ascii letras símbolos código puntos caracteres rastro azul cobalto web efecto animacion canvas ","Convertir el recorrido del puntero en una nube de caracteres que se dispersa al perder intensidad.","Guarda posiciones sucesivas del cursor y añade una ondulación lateral a las más antiguas.~Calcula la distancia desde cada celda de texto hasta el rastro y elige un signo según la cercanía.~Aclara los signos más densos y ensancha la nube al pulsar.","Una portada de programación dibuja con caracteres mientras el lector recorre la pantalla.",({c,t,dt,x,y,ink,pulse,pressed,cache,hit,rect,glow,rnd,mix,sin,cos,clamp,floor,exp,sqrt,max,mini})=>{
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
FX("ribbon","mouse","Cinta de luz","#8d67ff","estela neón aurora cursor ratón luz filamentos multicolor ondas cinta web efecto animacion canvas ","Dibujar una cinta luminosa que se retuerce y sigue cada cambio de dirección.","Une el puntero a una fila de puntos con distintos retardos.~Desplaza cada hilo con una onda que cambia de fase a lo largo de la cinta.~Superpón los colores con mezcla aditiva para iluminar los cruces.","En la entrada de un festival de música, el puntero deja una firma de luz.",({c,t,dt,x,y,ink,cache,hit,pulse,pressed,mini,sin,cos,exp,mix,rect,curve,glow,grad,dot,stars})=>{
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
FX("lensTrail","mouse","Lupa de producto","#ff633d","cursor ratón lente máscara revelar paisaje día noche montaña eclipse magnifier imagen macro zoom puntero","Amplía la trama de una prenda sin perder la posición del detalle bajo el puntero.","Calcula el centro de la lente con las coordenadas locales del puntero.~Recorta un círculo y aumenta la escala alrededor de ese mismo centro.~Marca la magnificación y permite mover la lupa con el dedo.","Una ficha de indumentaria permite examinar una costura en la tela.",({c,t,x,y,clamp,photo,rect,print,ring,note,grad,hit})=>{
  const a=clamp(x,86,514),b=clamp(y,88,270),s=hit%2?2.5:1.8;
  photo(2);rect(0,0,600,360,grad(0,180,0,360,'#00113b00','#021734a8'));note('ATELIER   /   NYLON RIPSTOP',25,28);print('Textura',24,301,79,'#fff','Georgia',400);
  c.save();c.beginPath();c.arc(a,b,81,0,Math.PI*2);c.clip();c.translate(a,b);c.scale(s,s);c.translate(-a,-b);photo(2);c.restore();ring(a,b,81,'#fff',1.8);ring(a,b,86,'#fff7',.9);rect(a-28,b+54,56,24,'#eaf1fd',12);print('× '+s.toFixed(1),a,b+66,15,'#102356','Arial',600,'center')
 });webFx.lensTrail.draw.artURL=webFx.lensTrail.asset="coleccion12.webp";
FX("cardWake","mouse","Abanico de sellos","#f5532c","cursor ratón abanico naipes estela tarjetas estampas cartel geometría web efecto animacion canvas ","Desplegar una baraja de impresos que gira con el movimiento del cursor.","Vincula cada tarjeta a la anterior con una pequeña demora.~Rota los sellos alrededor de su centro y alterna la tinta con el color del papel.~Dibuja del fondo al frente para mantener visible la tarjeta que encabeza el gesto.","En el catálogo de una imprenta, el cursor despliega una serie de tarjetas de muestra.",({c,t,dt,x,y,ink,pulse,cache,hit,rect,mix,exp,cos,sin,T,label,grain,line})=>{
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