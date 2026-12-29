FX('wipeFan','wipe','Abanico de láminas','#ff522e','abanico barrido radial tarjetas paneles cortina angular capas fan wipe','Pasar de un cartel a otro con una serie de láminas que giran sobre el mismo eje.','Sitúa el eje de giro debajo de la pantalla y desplázalo con el puntero.~Recorta cada lámina con un arco y retrasa un poco el inicio de su giro.~Usa la última lámina como máscara del nuevo cartel y frena al completar el barrido.','El programa de un festival alterna entre la sección de danza y la de música.',({c,t,u,v,pulse,ink,PI,T,sin,cos,smooth,floor,rect,line,label,grad})=>{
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

FX('wipeTide','wipe','Cortina de agua','#3bd8e7','ola fluida líquidos ondas cortina marea máscara transición mar liquid wave','Cubrir la página con varias olas de distinta profundidad hasta descubrir la siguiente escena.','Combina dos ondas para trazar el borde de la cortina de agua.~Desplaza las crestas con el puntero y separa las capas por unas décimas de segundo.~Recorta el paisaje entrante con la última ola y deja que el horizonte se estabilice.','Una guía costera cambia entre sus rutas al amanecer y al anochecer.',({c,t,u,v,pulse,ink,sin,cos,PI,T,smooth,floor,rect,dot,line,label,grad,glow,rnd,grain})=>{
  const side=floor(t/3.6)%2,time=t%3.6;
  const coast=night=>{
    const sun=night?'#fff8da':'#fff2bb',cx=night?132:468,cy=159+v*13+sin(t)*5;
    rect(0,0,600,231,night?grad(0,0,0,231,'#0d1646','#3450a6',ink):grad(0,0,0,231,'#fc754d','#ffaca0','#ffe6ad'));
    if(night)for(let i=1;i<=86;i++)dot(rnd(i)*600,rnd(200+i)*159,.35+rnd(i+400)*.75,'#ffffffbb');
    glow(cx,cy,147,sun,.44);
    dot(cx,cy,night?54:84,sun);
    for(let i=0;i<3;i++){
      c.beginPath();c.moveTo(0,235);
      for(let x=0;x<=600;x+=4){
        const d=night?x:600-x;
        const z=(19+58*(d/600)**2+9*sin(d*.04+i*3)+16*cos(i*3+d*.017+u*.25))*(1-i*.22);
        c.lineTo(x,212-z+9*i);
      }
      c.lineTo(600,235);c.closePath();c.fillStyle=(night?['#415296','#283d75','#142659']:['#ed877d','#cb686d','#833e58'])[i];c.fill();
    }
    rect(0,222,600,139,grad(0,222,0,360,night?ink:'#f69d83',night?'#152764':'#914361',night?'#0b1034':'#451d47'));
    for(let i=0;i<120;i++){
      const y=222+rnd(i+201)*135,x=cx+(rnd(i+983)-.5)*(365-y)*.93+8*sin(t*1.6+3*i);
      line(x,y,x+5+17*rnd(i+613),y,'#ffface77',.7+rnd(i));
    }
    const x=night?564:36,align=night?'right':'left';
    label('RUTAS DEL LITORAL',x,41,12,'#ffffff','Arial',700,align);
    label(night?'Ocaso':'Alba',x,106,83,'#ffffff','Georgia',400,align);
    label(night?'02   /   CABO NORTE':'01   /   PLAYA SUR',x,321,13,'#ffffff','Arial',700,align);
  };
  coast(side);
  const water=['#fffbee',ink,'#1560b5','#112543',null];
  for(let i=0;i<5;i++){
    const p=smooth((time-.083*i)/1.29);
    if(!p)break;
    const h=439-518*p,amp=sin(p*PI)*(1+.34*pulse);
    c.save();c.beginPath();c.moveTo(-2,362);
    for(let x=-2;x<=604;x+=4){
      const a=x*.012-t*3+.38*i+1.9*u;
      c.lineTo(x,h+amp*(39*sin(a)+16*sin(a*1.81+.64*i)+10*cos(a*.47+v*2)));
    }
    c.lineTo(604,362);c.closePath();c.clip();
    if(i===4)coast(1-side);
    else rect(0,0,600,360,grad(0,h-50,0,h+80,water[i],water[i],water[i+1]||ink));
    c.restore();
  }
  grain(820);
});

FX('wipeIris','wipe','Iris mecánico','#a390ff','obturador diafragma círculo abertura cámara objetivo iris shutter apertura','Cerrar un diafragma de nueve hojas y cambiar de escena en el instante en que se oculta el centro.','Dibuja las hojas entre dos polígonos concéntricos con ángulos distintos.~Reduce el radio interior mientras giran las hojas y mueve el centro con el cursor.~Cambia el fondo cuando la abertura llega a cero y abre el diafragma sobre la nueva imagen.','Un atlas astronómico pasa de una ilustración de Saturno a otra de Júpiter.',({c,t,u,v,pulse,ink,T,sin,cos,abs,smooth,floor,rect,line,label,grad,glow,stars,grain})=>{
  const time=t%3.8,phase=time/1.14,planet=(floor(t/3.8)+(phase>=1?1:0))%2;
  const x=300+u*33,y=180+v*20,r=planet?118:91;
  rect(0,0,600,360,'#0b0b14');
  stars(210,'#fffbef',.004);
  glow(x,y,233,planet?'#ff7633':ink,.25);
  c.save();c.translate(x,y);c.rotate(planet?.16+u*.1:-.36+.13*u);
  const orbit=a=>{
    for(let i=0;i<40;i++){
      if(i>24&&i<31)continue;
      c.beginPath();c.ellipse(0,0,137+i*1.64,24+i*.46,0,a,a+T/2);
      c.strokeStyle=i%4===0?'#11101f88':i%3===0?'#fffbeaaf':ink;
      c.lineWidth=1.72;c.stroke();
    }
  };
  if(!planet)orbit(T/2);
  c.save();c.beginPath();c.arc(0,0,r,0,T);c.clip();
  rect(-r,-r,2*r,2*r,grad(0,-r,0,r,...(planet?['#9a4935','#eb9e67','#f7dfbc','#b65c35','#ffb979']:['#fff1db',ink,'#69619a',ink])));
  for(let i=-r;i<r;i+=2){
    c.beginPath();
    const amp=planet?2.4:.64;
    for(let j=-r;j<=r;j+=3)c.lineTo(j,i+5*(1-j*j/r/r)+amp*sin(.09*j+i*.05+t*.6)+.45*sin(.34*j+i));
    c.strokeStyle=cos(i*.71)>.16?'#fff4d74d':'#180c3530';c.lineWidth=1.4+sin(i*.41);c.stroke();
  }
  if(planet){
    c.beginPath();c.ellipse(35+24*sin(t*.6),32,23,10,-.09,0,T);
    c.fillStyle='#ae371d';c.fill();c.strokeStyle='#ffdbad';c.lineWidth=3;c.stroke();
  }
  const shade=c.createRadialGradient(-r*.58,-r*.52,0,-r*.45,-r*.46,1.54*r);
  shade.addColorStop(0,'#fff5cf99');shade.addColorStop(.35,'#fff5cf00');
  shade.addColorStop(.84,'#090621bb');shade.addColorStop(1,'#050416');
  rect(-r,-r,2*r,2*r,shade);c.restore();
  if(!planet)orbit(0);
  c.restore();
  label('ATLAS   /   SISTEMA SOLAR',26,28,12,'#ffffff','Arial',600,'left');
  label(planet?'05':'06',574,28,14,ink,'monospace',700,'right');
  label(planet?'Júpiter':'Saturno',26,321,32,'#ffffff','Georgia',400,'left');
  const k=1-smooth(abs(phase-1)),rad=(1-k)*465;
  if(rad<457){
    c.save();c.translate(x,y);c.rotate(k*1.25+.18*u+.25*pulse);
    const da=T/9,bend=.93,outer=930;
    for(let i=0;i<9;i++){
      c.rotate(da);
      c.beginPath();c.moveTo(rad,0);c.lineTo(outer*cos(bend),outer*sin(bend));
      c.lineTo(outer*cos(bend+da),outer*sin(bend+da));c.lineTo(rad*cos(da),rad*sin(da));c.closePath();
      c.fillStyle=grad(rad,0,rad-127,94,'#131320','#38384c',ink,'#49455e','#1e1d30');
      c.fill();c.lineWidth=1.4;c.strokeStyle='#11111c';c.stroke();
      line(rad,0,rad*cos(da),rad*sin(da),'#e2daff',1.4);
      line(rad+2,2,outer*cos(bend)+2,outer*sin(bend)+2,'#ffffff50',.9);
    }
    c.restore();
  }
  grain(650);
});

FX('wipePixel','wipe','Mosaico de campaña','#ff4228','transición bloques cuadrícula moda identidad campaña póster rojo','Convierte una foto de moda en una retícula tipográfica siguiendo una ola de teselas.','Prepara dos composiciones del mismo tamaño en lienzos auxiliares.~Asigna un retardo a cada bloque según su distancia a la esquina y una variación de semilla fija.~Revela la nueva portada bajo cada recorte y conserva unos instantes la imagen completa antes de invertir el efecto.','Una revista de moda transita de la campaña al índice de la colección.',({c,t,u,v,ink,cache,rect,label,grad,line,fract,smooth,sin,cos,PI,rnd})=>{
   const im=cache.image;if(!im)return;const w=im.width/3,h=im.height/3,q=fract(t/7.4),a=q<.5?smooth((q-.14)*3.2):1-smooth((q-.63)*3.2);
   rect(0,0,600,360,'#100909');c.drawImage(im,w*2+5,h*2+5,w-10,h-10,-22+u*11,-31+v*6,646,430);
   c.save();c.letterSpacing='-7px';label('Éclat',19,201,117,'#ffece2','Georgia',400,'left');c.restore();
   label('IMÁGENES EN TRÁNSITO',29,275,12,'white','monospace',500,'left');label('REVUE　/　15',29,31,13,'white','Arial',700,'left');label('I — II',568,326,13,'white','monospace',500,'right');
   if(a>0){
    c.beginPath();for(let i=0;i<135;i++){let x=i%15,y=(i-x)/15,r=smooth((a-.44*(x+y)/22-.21*rnd(i))/.35)*41;if(r>0)c.rect(x*40,y*40,r,r)}
    c.save();c.clip();rect(0,0,600,360,ink);label('ÉCLAT®',23,33,23,'#151214','Arial',800,'left');label('INDEX   /   COLLECTION',574,32,13,'#151214','monospace',500,'right');
    c.save();c.letterSpacing='-9px';label('Nocturne',15,193,129,'#151214','Arial',600,'left');c.restore();line(22,291,579,291,'#151214');label('AUTOMNE   —   HIVER',23,323,15,'#151214','Arial',600,'left');label('15 LOOKS     ↗',577,323,15,'#151214','Arial',600,'right');c.restore()
   }
 });

FX('wipePage','wipe','Vuelta de página','#e75834','hoja papel libro pliegue esquina revista catálogo doblar pasar página page curl flip','Levantar una esquina de papel para descubrir la siguiente portada con el reverso y su sombra visibles.','Traza un pliegue oblicuo que viaje desde la esquina derecha al extremo opuesto.~Conserva la zona anterior al pliegue y refleja la otra parte sobre su eje.~Oscurece el borde levantado y desplaza una banda de luz por el reverso del papel.','Una revista de arquitectura permite hojear las portadas de su colección.',({c,t,u,v,pulse,ink,PI,sin,cos,smooth,floor,rect,line,label,grad,grain})=>{
  const b=floor(t/3.65)%2,p=smooth(t%3.65/1.79),dark='#201f1e',paper='#f5efde';
  const page=n=>{
    const fg=n?paper:dark;
    rect(0,0,600,360,n?dark:paper);
    line(24,46,576,46,fg,1);
    label('ATLAS   /   ARQUITECTURA',25,27,12,fg,'Arial',700,'left');
    label(n?'VOL. 02':'VOL. 01',574,27,12,fg,'Arial',700,'right');
    c.save();c.beginPath();c.rect(24,64,552,235);c.clip();
    rect(24,64,552,235,n?'#b9b7ac':'#d8d6cc');
    const offset=(n?-u:u)*7;
    for(let i=0;i<18;i++){
      const x=-55+i*40+offset;
      if(n){
        const y=86+(17-i)*5.4;
        c.beginPath();c.moveTo(x,340);c.lineTo(x,y+63);c.bezierCurveTo(x,y-18,x+100,y-21,x+100,y+30);c.lineTo(x+100,340);c.closePath();
        c.fillStyle=grad(x,0,x+56,0,'#f8f6eb','#64635f','#1a1a19');c.fill();
      }else{
        const y=75+i*4;
        c.beginPath();c.moveTo(x,y);c.lineTo(x+55,y+35);c.lineTo(x+55,332);c.lineTo(x,332);c.closePath();
        c.fillStyle=grad(x,0,x+45,0,'#141414','#363635','#8f8e87');c.fill();
        line(x,y,x,334,'#fffef3',3);
      }
    }
    rect(n?57:327,88,216,184,ink);
    const color=parseInt(ink.slice(1,3),16)*.299+parseInt(ink.slice(3,5),16)*.587+parseInt(ink.slice(5),16)*.114>156?dark:paper;
    label(n?'02':'01',n?165:435,187,140,color,'Georgia',400);
    c.restore();
    label(n?'Arcos':'Planos',25,328,31,fg,'Georgia',400,'left');
    label('CUADERNOS DE OBRA',574,329,11,fg,'Arial',700,'right');
  };
  if(!p){page(b);grain(1300);return}
  page(1-b);
  if(p<1){
    const a=(-.4+.12*v+.1*sin(PI*p)+.06*u+.05*pulse)*(b?-1:1);
    const f=737-881*p,shadow=sin(PI*p);
    c.save();c.translate(f,180);c.rotate(a);
    rect(0,-900,64,1800,grad(0,0,64,0,'#00000067','#00000019','#00000000'));
    c.beginPath();c.rect(-1200,-900,1200,1800);c.clip();
    c.rotate(-a);c.translate(-f,-180);
    page(b);
    c.translate(f,180);c.rotate(a);
    c.save();
    c.scale(-1,1);c.rotate(-a);c.translate(-f,-180);
    c.shadowColor='#120e08a6';c.shadowBlur=shadow*26;c.shadowOffsetX=-9*shadow;c.shadowOffsetY=8*shadow;
    rect(0,0,600,360,paper);
    c.shadowBlur=0;c.shadowColor='transparent';
    c.beginPath();c.rect(0,0,600,360);c.clip();
    c.globalAlpha=.105;page(b);c.globalAlpha=1;
    c.translate(f,180);c.rotate(a);c.scale(-1,1);
    rect(-1050,-850,1050,1700,grad(-210,0,0,0,'#b9aa8c55','#fffae980','#fffdf7be','#d4c6aa77','#88775f91'));
    line(-1,-800,-1,800,'#fff9ea',1.8);
    c.restore();c.restore();
  }
  grain(1300);
});

FX('wipeInk','wipe','Mancha de tinta','#e98faa','tinta acuarela mancha salpicadura máscara pintura flor gota orgánica ink blot','Descubrir una imagen bajo una mancha con un borde irregular y pequeñas gotas de tinta.','Coloca el centro de la mancha en el punto de contacto.~Suma ondas a su radio para formar tentáculos y dispersa pequeñas gotas por delante del borde.~Dibuja un halo de pigmento y usa el interior de la mancha como máscara de la siguiente lámina.','Un herbario ilustrado enlaza las fichas de dos especies con una mancha de acuarela.',({c,t,x,y,u,v,pulse,ink,T,sin,cos,hypot,floor,smooth,rnd,rect,dot,line,label,grad,grain,cache,hit})=>{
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
