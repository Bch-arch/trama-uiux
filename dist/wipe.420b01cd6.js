FX("wipeFan","wipe","Abanico de láminas","#ff522e","abanico barrido radial tarjetas paneles cortina angular capas fan wipe web efecto animacion canvas ","Pasar de un cartel a otro con una serie de láminas que giran sobre el mismo eje.","Sitúa el eje de giro debajo de la pantalla y desplázalo con el puntero.~Recorta cada lámina con un arco y retrasa un poco el inicio de su giro.~Usa la última lámina como máscara del nuevo cartel y frena al completar el barrido.","El programa de un festival alterna entre la sección de danza y la de música.",({c,t,u,v,pulse,ink,PI,T,sin,cos,smooth,floor,rect,line,label,grad})=>{
  const cycle=3.15,side=floor(t/cycle)%2,time=t%cycle;
  const dark='#171519',paper='#f7eedc',cx=300+u*88,cy=393+v*27;
  const poster=b=>{
    const fg=b?paper:dark;
    rect(0,0,600,360,b?dark:paper);
    line(26,49,574,49,fg,1);
    label('FESTIVAL   /   MOVIMIENTO',26,30,12,fg,'Arial',700,'left');
    label(b?'02  —  MÚSICA':'01  —  DANZA',574,30,12,fg,'Arial',700,'right');
    c.save();c.translate(b?132:462,181+v*9);
    c.rotate((b?-1:1)*t*.23+.22*u+pulse*.8);
    for(let i=0;i<(b?12:8);i++){
      c.rotate(T/(b?12:8));
      rect(-18,14,36,99,ink,b?0:18);
    }
    c.restore();
    c.save();c.translate(b?404:180,190);c.scale(.84,1.2);
    label(b?'Pulso':'Gesto',0,0,124,fg,'Arial',900);
    c.restore();
    label('TEATRO CENTRAL',26,327,12,fg,'Arial',700,'left');
    label(b?'22 JUN':'21 JUN',574,327,15,fg,'Arial',700,'right');
  };
  poster(side);
  const sheets=[ink,'#ffb687','#fff4d5','#9485ff',ink,null];
  for(let i=0;i<sheets.length;i++){
    const p=smooth((time-i*.103)/1.08);
    if(!p)break;
    const a=PI*(1+p),dx=cos(a),dy=sin(a);
    c.save();
    c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,850,PI,a);c.closePath();
    c.shadowColor='#12092360';c.shadowBlur=17;
    c.fillStyle=sheets[i]||dark;c.fill();c.shadowBlur=0;c.clip();
    if(i===5)poster(1-side);
    else{
      const w=88+25*pulse;
      rect(0,0,600,360,grad(cx,cy,cx+w*dy,cy-w*dx,'#ffffff5a','#ffffff00','#13001822'));
      line(cx,cy,cx+dx*800,cy+dy*800,'#ffffff80',1);
    }
    c.restore();
  }
});
FX("wipePixel","wipe","Mosaico de campaña","#ff4228","transición bloques cuadrícula moda identidad campaña póster rojo web efecto animacion canvas ","Convierte una foto de moda en una retícula tipográfica siguiendo una ola de teselas.","Prepara dos composiciones del mismo tamaño en lienzos auxiliares.~Asigna un retardo a cada bloque según su distancia a la esquina y una variación de semilla fija.~Revela la nueva portada bajo cada recorte y conserva unos instantes la imagen completa antes de invertir el efecto.","Una revista de moda transita de la campaña al índice de la colección.",({c,t,u,v,ink,cache,rect,label,grad,line,fract,smooth,sin,cos,PI,rnd})=>{
   const im=cache.image;if(!im)return;const w=im.width/3,h=im.height/3,q=fract(t/7.4),a=q<.5?smooth((q-.14)*3.2):1-smooth((q-.63)*3.2);
   rect(0,0,600,360,'#100909');c.drawImage(im,w*2+5,h*2+5,w-10,h-10,-22+u*11,-31+v*6,646,430);
   c.save();c.letterSpacing='-7px';label('Éclat',19,201,117,'#ffece2','Georgia',400,'left');c.restore();
   label('IMÁGENES EN TRÁNSITO',29,275,12,'white','monospace',500,'left');label('REVUE　/　15',29,31,13,'white','Arial',700,'left');label('I — II',568,326,13,'white','monospace',500,'right');
   if(a>0){
    c.beginPath();for(let i=0;i<135;i++){let x=i%15,y=(i-x)/15,r=smooth((a-.44*(x+y)/22-.21*rnd(i))/.35)*41;if(r>0)c.rect(x*40,y*40,r,r)}
    c.save();c.clip();rect(0,0,600,360,ink);label('ÉCLAT®',23,33,23,'#151214','Arial',800,'left');label('INDEX   /   COLLECTION',574,32,13,'#151214','monospace',500,'right');
    c.save();c.letterSpacing='-9px';label('Nocturne',15,193,129,'#151214','Arial',600,'left');c.restore();line(22,291,579,291,'#151214');label('AUTOMNE   —   HIVER',23,323,15,'#151214','Arial',600,'left');label('15 LOOKS     ↗',577,323,15,'#151214','Arial',600,'right');c.restore()
   }
 });webFx.wipePixel.draw.artURL=webFx.wipePixel.asset="revista11.webp";
FX("wipeInk","wipe","Mancha de tinta","#e98faa","tinta acuarela mancha salpicadura máscara pintura flor gota orgánica ink blot web efecto animacion canvas ","Descubrir una imagen bajo una mancha con un borde irregular y pequeñas gotas de tinta.","Coloca el centro de la mancha en el punto de contacto.~Suma ondas a su radio para formar tentáculos y dispersa pequeñas gotas por delante del borde.~Dibuja un halo de pigmento y usa el interior de la mancha como máscara de la siguiente lámina.","Un herbario ilustrado enlaza las fichas de dos especies con una mancha de acuarela.",({c,t,x,y,u,v,pulse,ink,T,sin,cos,hypot,floor,smooth,rnd,rect,dot,line,label,grad,grain,cache,hit})=>{
  const b=floor(t/3.42)%2,time=t%3.42,p=smooth(time/1.78);
  if(cache.hit!==hit||cache.side!==b){
    cache.hit=hit;cache.side=b;cache.x=pulse>.8?x:b?429:171;cache.y=pulse>.8?y:b?212:148;
  }
  const sheet=n=>{
    const paper=n?'#172925':'#f7efde',text=n?'#fff5df':'#223b2d';
    rect(0,0,600,360,paper);
    const cx=n?165:432,cy=184;
    c.save();c.translate(cx,cy);c.rotate(.05*sin(t)+.085*u+v*.04);
    for(let j=0;j<(n?2:3);j++){
      const count=n?12:7,rad=139-29*j;
      c.save();c.rotate(j*.37+t*.038);
      for(let i=0;i<count;i++){
        c.rotate(T/count);
        const h=rad*(.9+.13*rnd(i+155*j)),w=(n?.34:.58)*h;
        c.beginPath();c.moveTo(0,0);
        c.bezierCurveTo(-w,-h*.6,-w*.86,-h*.96,0,-h);
        c.bezierCurveTo(w*.82,-h*1.07,w,-h*.56,0,0);
        c.fillStyle=n?grad(0,0,0,-h,'#b14734','#ffa654','#ffdf95'):grad(0,0,0,-h,'#691f48',ink,'#fff0f1');c.fill();
        for(let k=-3;k<=3;k++){
          c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(k*w*.21,-h*.68,k*w*.09,-h*.94);
          c.strokeStyle='#56201a38';c.lineWidth=.72;c.stroke();
        }
      }
      c.restore();
    }
    dot(0,0,27,'#402b1c');
    for(let i=1;i<220;i++){
      const r=i**.5*1.91,a=i*2.39996;
      dot(cos(a)*r,sin(a)*r,1.48,rnd(i)>.55?'#fed75e':n?ink:'#bb7a2c');
    }
    c.restore();
    const left=n?320:36;
    label('HERBARIO   /   LÁMINA 0'+(n?2:1),left,56,12,text,'Arial',700,'left');
    line(left,81,left+236,81,text,.8);
    label(n?'Dalia':'Peonía',left,171,72,text,'Georgia',400,'left');
    label(n?'Otoño':'Primavera',left,226,21,text,'Georgia',400,'left');
    label('COLECCIÓN BOTÁNICA',left,307,11,text,'Arial',700,'left');
  };
  if(p===1){sheet(1-b);grain(1400);return}
  sheet(b);
  const X=cache.x,Y=cache.y,R=hypot(300+Math.abs(X-300),180+Math.abs(Y-180));
  const radius=a=>p*R*1.34*(1+.088*sin(5*a-t*2)+.052*cos(11*a+t)+.045*sin(17*a+u)+.022*cos(37*a+v)+.017*sin(91*a+2*t));
  if(p>0){
    const path=new Path2D();
    for(let i=0;i<=400;i++){
      const a=i*T/400,r=radius(a);
      path.lineTo(X+r*cos(a),Y+r*sin(a));
    }
    path.closePath();
    for(let i=1;i<=105;i++){
      const a=T*rnd(i),d=radius(a)*(1+.4*rnd(i+310)),r=(1+8*rnd(i+701)**3)*sin(p*T*.5)*(1+pulse);
      const dx=X+d*cos(a),dy=Y+d*sin(a);
      path.moveTo(dx+r,dy);path.arc(dx,dy,r,0,T);
    }
    c.strokeStyle=ink+'45';c.lineWidth=14;c.stroke(path);
    c.strokeStyle=ink;c.lineWidth=3.5;c.stroke(path);
    c.save();c.clip(path);sheet(1-b);c.restore();
  }
  grain(1400);
});