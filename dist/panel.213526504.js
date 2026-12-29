
'use strict';
let panelStop;
function closePanel(){panelStop?.();panelStop=null}
async function renderPanel(host){
 closePanel();
 const choices=[
  [['altitudAutor','Altitud','Crónica de expedición'],['tableroAutor','Tablero','Edición deportiva'],['orbitaAutor','Órbita','Detalle de producto'],['especimenAutor','Tipo / 04','Tipografía variable'],['espejoAutor','Espejo','Archivo fotográfico']],
  [['cromoPortada','Cromo','Dirección de arte'],['tornoBarro','Forma','Modelado en vivo'],['umbralAutor','Umbral','Entrada interactiva'],['aeroLab','Aero','Tienda en 3D'],['irisLab','Iris','Obturador fotográfico']],
  [['cristalRutas','Rutas de altura'],['cristalMarea','Mapa de mareas'],['cristalPulso','Pulso de producto'],['cristalTiempo','Clima entre capas'],['cristalDial','Dial de vidrio']]
 ];
 let tall=window.innerWidth<650,playing=!preferStill.matches,which=2,time=.95,frame=0,last=0,closed=false,canvas,sceneset;
 const image=src=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src});
 panelStop=()=>{closed=true;cancelAnimationFrame(frame)};
 let ed,pr;
 const [andes,logo]=await Promise.all([image('andes.webp'),image('marca.svg'),document.fonts.ready]);
 if(closed)return;
 host.innerHTML=`<div class="toolsPanel"><div class="panelOptions"><button data-show="2">Cristal</button><button data-show="0">Premiados</button><button data-show="1">Estudio</button></div>
 <div class="panelOptions"><button id="glassCode" title="Descargar el HTML del panel" aria-label="Descargar el código del panel de cristal">${icon('code',18)}<span>Código</span></button><button id="proporcion" title="Cambiar proporción"></button><button id="pausaPanel"></button><button id="exportPNG">${icon('download',16)}Guardar PNG</button></div></div><div class="lamina"><canvas aria-label="Panel de Trama con cinco proyectos"></canvas><nav aria-label="Explorar ejemplos"></nav></div><p class="panelNota">Toca una pieza para ver cómo se hace. <a href="#coleccion/cristal">Ver paneles de cristal ↗</a> · <span></span></p>`;
 canvas=$('canvas',host);
 const glassCache={},codeBtn=$('#glassCode',host);
 const base=$('.lamina',host),links=$('nav',host),pause=$('#pausaPanel',host),ratio=$('#proporcion',host);
 function pauseName(){pause.innerHTML=icon(playing?'pause':'play',15)+(playing?'Pausar':'Reproducir')}
 function geometry(){
  if(which===2)return vistaCristal(null,pr,logo,tall);
  // Formato de diapositiva o de portada vertical.
  return tall?[900,1125,[[26,170,848,361],[26,595,415,194],[459,595,415,194],[26,852,415,194],[459,852,415,194]]]:[1440,810,[[30,178,694,541],[742,178,325,238],[1085,178,325,238],[742,481,325,238],[1085,481,325,238]]]
 }
 function layout(){
  codeBtn.hidden=which!==2;canvas.setAttribute('aria-label',which===2?'Cordillera Real. Panel de ruta con datos de ejemplo':'Panel de Trama con cinco proyectos');
  const [W,H,places]=geometry();sceneset=choices[which];base.classList.toggle('vertical',tall);
  ratio.innerHTML=icon('expand',16)+(tall?'4:5':'16:9');pauseName();
  $('p span',host).textContent=tall?'1600 × 2000 px':'2560 × 1440 px';
  $$('[data-show]',host).forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.show===which)));
  const res=Math.min(1.5,Math.max(.76,base.clientWidth/W*(devicePixelRatio||1)));canvas.width=Math.round(W*res);canvas.height=Math.round(H*res);canvas.style.aspectRatio=W+' / '+H;
  links.innerHTML=places.map(([x,y,w,h],i)=>`<a href="#metodo/${sceneset[i][0]}" aria-label="Inspeccionar ${sceneset[i][1]}" title="Inspeccionar ${sceneset[i][1]}" style="left:${x/W*100}%;top:${y/H*100}%;width:${w/W*100}%;height:${(h+49)/H*100}%"></a>`).join('');
  draw(canvas)
 }
 function draw(out){
  if(which===2)return vistaCristal(out,andes,logo,tall,time,glassCache);
  const [W,H,places]=geometry(),ctx=out.getContext('2d',{alpha:false}),fg='#f6f6f5',soft='#d0d5df',T=Math.PI*2;
  ctx.setTransform(out.width/W,0,0,out.height/H,0,0);
  const bg=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
  const txt=(s,x,y,sz,co=fg,wt=500,align='left',family='Inter',spacing=-.028)=>{
   ctx.font=`${wt} ${sz}px ${family},Arial,sans-serif`;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=co;
   if('letterSpacing' in ctx)ctx.letterSpacing=(spacing*sz)+'px';ctx.fillText(s,x,y)
  };
  const circle=(x,y,r,color)=>{ctx.beginPath();ctx.arc(x,y,r,0,T);ctx.fillStyle=color;ctx.fill()};
  const photo=(im,key,w,h,z=1,dx=0,dy=0)=>{
   const cw=im.width/3,ch=im.height/3,sc=Math.max(w/(cw-9),h/(ch-9))*z,sw=w/sc,sh=h/sc;
   ctx.drawImage(im,cw*(key%3)+(cw-sw)*(.5+dx),ch*Math.floor(key/3)+(ch-sh)*(.5+dy),sw,sh,0,0,w,h)
  };
  const fade=(w,h,alpha=.7)=>{const g=ctx.createLinearGradient(0,h*.22,0,h);g.addColorStop(0,'#0000');g.addColorStop(1,`rgba(0,0,0,${alpha})`);bg(g,0,0,w,h)};
  const arrow=(x,y,d,col)=>{ctx.beginPath();ctx.moveTo(x-d,y+d);ctx.lineTo(x+d,y-d);ctx.lineTo(x-d*.75,y-d);ctx.moveTo(x+d,y-d);ctx.lineTo(x+d,y+d*.75);ctx.lineWidth=1.8;ctx.strokeStyle=col;ctx.stroke()};
  const back=which?ed:pr;
  const key='g'+which+'-'+tall;
  if(!glassCache[key]){
   const blur=document.createElement('canvas');blur.width=52;blur.height=tall?65:29;
   const g=blur.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(back,6,which?6:back.height/3+6,back.width/3-12,back.height/3-12,0,0,blur.width,blur.height);glassCache[key]=blur
  }
  ctx.drawImage(glassCache[key],0,0,W,H);
  bg('#040916bb',0,0,W,H);ctx.drawImage(logo,30,19,38,38);txt('Trama',76,40,32,fg,660);bg('#343436',192,25,1,25);txt('Biblioteca de UI/UX',211,40,18,soft,440);
  const labels=[[webIds.length,'Web'],[generalIds.length,'General'],[premios.length,'Premiados']];
  let right=W-32;
  for(const [count,tag] of labels.reverse()){
    txt(tag,right,40,17,soft,470,'right');right-=ctx.measureText(tag).width+8;
    txt(String(count),right,40,19,fg,620,'right');right-=ctx.measureText(String(count)).width+28
  }
  bg('#2b2b2e',30,76,W-60,1);
  txt(which?'Estudio de movimiento':'Sitios premiados',27,124,tall?49:58,fg,580,'left','Inter',-.05);
  txt(which?'02   /   SELECCIÓN':'01   /   AWWWARDS',W-32,130,15,'#c4c4c6',500,'right','monospace',.015);
  places.forEach(([x,y,w,h],i)=>{
   const [id,ttl,desc]=sceneset[i];
   ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x-5,y-4,w+10,h+56,20);else ctx.rect(x-5,y-4,w+10,h+56);
   ctx.fillStyle='#e5ecff13';ctx.fill();ctx.strokeStyle='#f2f6ff2b';ctx.lineWidth=1;ctx.stroke();
   ctx.save();ctx.translate(x,y);ctx.beginPath();if(ctx.roundRect)ctx.roundRect(0,0,w,h,16);else ctx.rect(0,0,w,h);ctx.clip();
   const a=time*.7+i*.76,k=Math.sin(a),ink='#f86936',lime='#d1fd44';
   if(!which){
    if(i===0){
     photo(pr,0,w,h,1.07+.065*k,.25*Math.sin(a*.64),0);fade(w,h,.73);
     const path=new Path2D();path.moveTo(-20,h*(tall?.56:.66));path.bezierCurveTo(w*.19,h*(tall?.53:.64),w*.22,h*.31,w*.32,h*.38);path.bezierCurveTo(w*.51,h*.51,w*.63,h*.68,w*.73,h*.33);path.quadraticCurveTo(w*.81,h*.1,w*1.05,h*.23);
     ctx.strokeStyle=ink;ctx.lineWidth=2.2;ctx.stroke(path);ctx.save();ctx.setLineDash([46,1200]);ctx.lineDashOffset=-(time*143%1246);ctx.strokeStyle=fg;ctx.lineWidth=3.7;ctx.stroke(path);ctx.restore();
     for(const [a,b] of [[.32,.38],[.73,.33]]){circle(w*a,h*b,10+3*k,'#ff6b3444');circle(a*w,b*h,5,ink);circle(a*w,b*h,2,fg)}
     txt('A  /  01',29,36,17,fg,620);txt('4 870 M',w-28,36,16,fg,500,'right','monospace',.04);
     txt('Altitud',27,h-104,tall?110:130,fg,640,'left','Inter',-.049);
     txt('La ruta del hielo',33,h-33,20,fg,460);
     circle(w-53,h-53,27,ink);arrow(w-53,h-53,8,fg)
    }else if(i===1){
     photo(ed,1,w,h,1.08+.065*k,.2,0);
     for(let j=0;j<4;j++)bg('#fff9',0,h*.64+j*6,w*(.3+.1*Math.sin(a+j)),1.4);
     txt('04',12,h*.43,105,'#fffbed',770,'left','Inter',-.048);txt('SPEED CLUB',18,h-23,13,lime,620);
    }else if(i===2){
     photo(ed,5,w,h,1.12+.09*k,.02,-.03);
     const scrim=ctx.createLinearGradient(0,0,0,58);scrim.addColorStop(0,'#f5eee5d9');scrim.addColorStop(1,'#f5eee500');bg(scrim,0,0,w,58);
     txt('Órbita®',16,25,20,'#171615',640);
     const q=w*.57+9*k,b=h*.57;circle(q,b,9,'#fff7');circle(q,b,5,'white');circle(q,b,2,'#111');bg('white',q,b,w-q-19,1)
    }else if(i===3){
     bg(lime,0,0,w,h);txt('TIPO®',16,23,15,'#131313',670);txt('04',w-16,23,14,'#151515',600,'right');
     ctx.save();ctx.translate(w/2,h*.54);ctx.scale(1+.08*k,.98);txt('Aa',0,0,Math.min(w*.57,h*.81),'#151515',Math.round(565+k*205),'center','Inter',-.044);ctx.restore();
     txt('VARIABLE     /     100 — 900',w/2,h-16,11,'#101015',500,'center','monospace',.01)
    }else{
     for(const side of [-1,1]){
       ctx.save();ctx.translate(w*.5,0);ctx.scale(side,1);ctx.beginPath();ctx.rect(0,0,w*.5,h);ctx.clip();ctx.translate(-w*(.66+.075*k),0);photo(ed,2,w*1.24,h,1.01,.1);ctx.restore()
     }
     fade(w,h,.51);txt('Reflejo',w/2,h*.57,48,fg,400,'center','Georgia',-.055);bg('#fff8',w/2,0,1,h)
    }
   }else{
    if(i===0){
     photo(ed,0,w,h,1.03+.029*k);fade(w,h,.55);txt('OBJETOS   /   01',29,35,14,'#fff',500,'left','monospace',.03);
     txt('Cromo®',23,h-75,113,fg,640,'left','Inter',-.048);arrow(w-47,h-44,13,fg)
    }else if(i===1){photo(pr,6,w,h,1.08+.05*k);fade(w,h,.5);txt('Forma',w-16,h-29,40,fg,420,'right','Georgia')}
    else if(i===2){bg('#16161c',0,0,w,h);ctx.save();ctx.beginPath();ctx.arc(w/2,h/2,74+20*k,0,T);ctx.clip();photo(pr,0,w,h,1.1);ctx.restore();txt('Umbral',w/2,h*.54,52,fg,600,'center')}
    else if(i===3){photo(ed,3,w,h,1.05+.05*k);txt('Aero®',19,25,21,lime,620);txt('RUN / 08',w-17,h-20,14,lime,600,'right','monospace')}
    else{for(let j=0;j<6;j++){ctx.save();ctx.beginPath();ctx.rect(w*j/6,0,w/6+.3,h);ctx.clip();ctx.translate(0,12*Math.sin(a+j)-12);photo(ed,4,w,h+28,1.08);ctx.restore()}txt('Iris',w/2,h*.54,59,fg,510,'center')}
   }
   ctx.restore();
   const p=awardList[id];
   txt(ttl,x+1,y+h+21,21,fg,600);txt(!which&&p?'Inspirado en '+p.name:desc,x+1,y+h+44,tall?17:16,soft,435);
   if(!which&&p)txt(p.year+'',x+w-32,y+h+22,15,soft,480,'right');arrow(x+w-11,y+h+21,6,fg)
  })
 }
 function loop(ts){if(closed||!playing)return;if(!document.hidden&&!document.querySelector('dialog[open]')&&ts-last>=31.8){time+=last?Math.min(.07,(ts-last)/1000):0;last=ts;draw(canvas)}frame=requestAnimationFrame(loop)}
 let inc=0;
 $$('[data-show]',host).forEach(b=>b.onclick=async()=>{
  const request=++inc;
  if(+b.dataset.show!==2&&!ed){
   try{[ed,pr]=await Promise.all([image('estudio.webp'),image('proyectos.webp')])}catch{notice('No se pudieron cargar las fotos. Vuelve a intentarlo.');return}
  }
  if(request!==inc||closed)return;
  which=+b.dataset.show;layout()
 });
 function point(e){
  if(which!==2)return;
  const a=links.children[2].getBoundingClientRect();
  if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom){delete glassCache.aim;return}
  glassCache.aim=(e.clientX-a.left)/a.width;
  if(!playing)draw(canvas)
 }
 base.addEventListener('pointermove',point,{passive:true});
 base.addEventListener('pointerleave',()=>{delete glassCache.aim});
 codeBtn.onclick=async()=>{
  codeBtn.disabled=true;
  try{
   const html=await codigoAndes9();
   const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
   const a=document.createElement('a');a.href=url;a.download='Trama-cristal.html';document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),30000);notice('HTML listo con imagen y tipografía')
  }catch{notice('No se pudo preparar el código. Vuelve a intentarlo.')}finally{codeBtn.disabled=false}
 };
 ratio.onclick=()=>{tall=!tall;layout()};
 pause.onclick=()=>{playing=!playing;cancelAnimationFrame(frame);last=0;if(playing)frame=requestAnimationFrame(loop);pauseName()};
 $('#exportPNG',host).onclick=()=>{
  const out=document.createElement('canvas');out.width=tall?1600:2560;out.height=tall?2000:1440;draw(out);
  const a=document.createElement('a');a.download='Trama-'+(['premiados','estudio','cristal'][which])+(tall?'-4x5':'-16x9')+'.png';
  out.toBlob(blob=>{if(!blob){notice('No se pudo crear la imagen.');return}a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);notice('PNG preparado · '+out.width+' × '+out.height+' px')},'image/png')
 };
 layout();if(playing)frame=requestAnimationFrame(loop)
}


/* El HTML reutiliza el dibujo exacto que se muestra en el panel. */
function vistaCristal(out,photo,mark,tall,t,cache){
 const [W,H]=tall?[900,1125]:[1440,810],pad=tall?34:46;
 const places=tall?
 [[34,1004,832,41],[571,309,257,33],[34,470,832,208],[34,747,406,188],[460,747,406,188]]:
 [[46,678,1348,37],[997,189,252,35],[46,385,648,219],[714,385,334,219],[1068,385,326,219]];
 if(!out)return [W,H,places];
 const c=out.getContext('2d',{alpha:false}),tau=Math.PI*2,white='#f9fbff',muted='#e2ebf3',mint='#b7fae9';
 const ratio=out.width/W,point=cache.aim??.73;
 c.setTransform(ratio,0,0,out.height/H,0,0);
 function round(ctx,x,y,w,h,r=24){
  ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);
  else{ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
 }
 function text(str,x,y,size,weight=480,col=white,align='left',spacing=-.033,mono=false){
  c.font=weight+' '+size+'px '+(mono?'monospace':'Inter,Arial,sans-serif');c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;
  if('letterSpacing' in c)c.letterSpacing=spacing*size+'px';c.fillText(str,x,y)
 }
 function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
 function line(a,b,x,y,col,width=1){c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.lineWidth=width;c.strokeStyle=col;c.stroke()}
 const bgKey=[out.width,out.height].join('x');
 if(cache.size!==bgKey){
  cache.size=bgKey;
  const layer=document.createElement('canvas');layer.width=out.width;layer.height=out.height;
  const g=layer.getContext('2d',{alpha:false});g.setTransform(ratio,0,0,out.height/H,0,0);g.imageSmoothingQuality='high';
  const scale=Math.max(W/photo.width,H/photo.height),w=photo.width*scale,h=photo.height*scale;
  g.drawImage(photo,(W-w)*(tall?.47:.5),(H-h)*.49,w,h);
  const shade=g.createLinearGradient(0,0,0,H);for(const [k,v] of [[0,'#020b1d6b'],[.38,'#17243900'],[.71,'#06122238'],[1,'#01121fa6']])shade.addColorStop(k,v);
  g.fillStyle=shade;g.fillRect(0,0,W,H);
  const ink=g.createLinearGradient(0,0,W*.66,0);ink.addColorStop(0,'#04132786');ink.addColorStop(1,'#0b133500');
  g.fillStyle=ink;g.fillRect(0,0,W,H);
  // Dos reducciones sucesivas suavizan la foto sin depender del filtro de Canvas de Safari.
  const reduced=document.createElement('canvas');reduced.width=Math.round(W/6);reduced.height=Math.round(H/6);
  const a=reduced.getContext('2d');a.imageSmoothingQuality='high';a.drawImage(layer,0,0,reduced.width,reduced.height);
  const blur=document.createElement('canvas');blur.width=Math.round(W/24);blur.height=Math.round(H/24);
  const b=blur.getContext('2d');b.imageSmoothingQuality='high';b.drawImage(reduced,0,0,blur.width,blur.height);
  for(const [x,y,width,hh] of places){
   const height=hh+49;
   g.save();round(g,x,y,width,height);
   g.shadowColor='#04112452';g.shadowBlur=30*ratio;g.shadowOffsetY=14*ratio;g.fillStyle='#0c172730';g.fill();
   g.shadowColor='transparent';g.clip();g.drawImage(blur,0,0,W,H);
   const sheen=g.createLinearGradient(x,y,x+width*.23,y+height);
   sheen.addColorStop(0,'#d6eeff46');sheen.addColorStop(.6,'#d9ebff15');sheen.addColorStop(1,'#86abc624');
   g.fillStyle='#041c335c';g.fillRect(x,y,width,height);g.fillStyle=sheen;g.fillRect(x,y,width,height);
   const edge=g.createLinearGradient(x,y,x+width*.65,y+height);edge.addColorStop(0,'#ffffffcf');edge.addColorStop(.42,'#ffffff34');edge.addColorStop(1,'#e3edff57');
   g.strokeStyle=edge;g.lineWidth=2.2;g.stroke();g.restore()
  }
  cache.base=layer;
 }
 c.drawImage(cache.base,0,0,W,H);
 c.drawImage(mark,pad,29,39,39);text('Trama',pad+49,50,32,660);
 line(pad+168,35,pad+168,62,'#ffffff64');text('Exploración',pad+187,50,20,460);
 const active=1.5*Math.sin(t*2);
 dot(W-pad-114,49,9+active,'#aaffdd30');dot(W-pad-114,49,4.7,mint);
 text('EN RUTA',W-pad,50,17,530,white,'right',.07,true);
 line(pad,92,W-pad,92,'#ffffff4a');
 text('BOLIVIA    /    ANDES     +     04',pad+2,tall?151:147,16,540,muted,'left',.085,true);
 text('Cordillera',pad-5,tall?227:216,96,555,white,'left',-.067);
 text('Real.',pad-5,tall?318:303,96,555,white,'left',-.067);
 const [cx,cy,cw]=places[1],mx=cx-(tall?57:137),my=cy+(tall?115:105);
 line(mx,my,cx-26,cy+42,'#ffffffb8',1.5);line(cx-26,cy+42,cx,cy+42,'#ffffffb8',1.5);
 dot(mx,my,15+active*2,'#ffffff32');dot(mx,my,7,'#fff');dot(mx,my,3,'#263d52');
 text('Refugio norte',cx+23,cy+28,22,610);text('4 780 m',cx+23,cy+58,19,460,muted);
 line(cx+cw-43,cy+49,cx+cw-27,cy+33,white,2);line(cx+cw-27,cy+33,cx+cw-27,cy+48,white,2);line(cx+cw-27,cy+33,cx+cw-42,cy+33,white,2);
 const [x,y,w]=places[2],to=places[2][3]+49;
 text('Perfil de ascenso',x+26,y+33,22,555);text('Altitud actual',x+w-28,y+33,18,455,muted,'right');
 const data=[.1,.13,.08,.19,.23,.20,.16,.23,.25,.36,.38,.33,.41,.47,.48,.54,.63,.55,.56,.52,.38,.4,.43,.5,.61,.59,.61,.7,.66,.71,.73,.86,.9,.78,.82,.8,.91,.85,.98];
 const f=(u)=>{const q=u*(data.length-1),i=Math.floor(q);return data[i]+((data[i+1]??data[i])-data[i])*(q-i)};
 const tx=u=>x+27+(w-54)*u,ty=u=>y+to-49-(to-158)*f(u);
 const pos=Math.max(.04,Math.min(.97,point+.074*Math.sin(t*.75)));
 text((3900+Math.round(f(pos)*880)).toLocaleString('fr-FR')+' m',x+24,y+86,54,555,white,'left',-.055);
 for(let i=0;i<3;i++)line(tx(0),y+to-48-i*44,tx(1),y+to-48-i*44,'#ffffff26');
 c.beginPath();for(let i=0;i<data.length;i++){const u=i/(data.length-1);c.lineTo(tx(u),ty(u))}
 c.lineJoin='round';c.strokeStyle='#ffffff73';c.lineWidth=2;c.stroke();
 c.lineTo(tx(1),y+to-47);c.lineTo(tx(0),y+to-47);c.closePath();
 const wash=c.createLinearGradient(0,y+to-165,0,y+to-38);wash.addColorStop(0,'#86f8db72');wash.addColorStop(1,'#a5ffe300');
 c.save();c.clip();c.fillStyle=wash;c.fillRect(x,y,tx(pos)-x,to);c.restore();
 c.beginPath();for(let i=0;i<(data.length-1)*pos;i++){const u=i/(data.length-1);c.lineTo(tx(u),ty(u))}
 c.lineTo(tx(pos),ty(pos));c.lineWidth=3;c.strokeStyle=mint;c.stroke();
 line(tx(pos),ty(pos),tx(pos),y+to-47,'#ffffff8a');dot(tx(pos),ty(pos),11+active,'#afffee3b');dot(tx(pos),ty(pos),5,mint);
 text('0 km',tx(0),y+to-24,17,470,muted);text('18,6 km',tx(1),y+to-24,17,470,muted,'right');
 const [bx,by,bw,bh]=places[3];
 text('Clima',bx+25,by+34,22,555);text('−3°',bx+20,by+100,78,510,white,'left',-.075);
 const sunX=bx+bw-72,sunY=by+82;dot(sunX,sunY,26,'#ffe2ae');
 for(let j=0;j<12;j++){const angle=j*tau/12+t*.086;line(sunX+32*Math.sin(angle),sunY+32*Math.cos(angle),sunX+40*Math.sin(angle),sunY+40*Math.cos(angle),'#ffebcc',2.3)}
 c.save();c.translate(sunX-55+5*Math.sin(t*.65),sunY+20);dot(16,12,15,'#eaf4ff');dot(36,3,24,'#eaf4ff');dot(57,10,17,'#eaf4ff');c.fillStyle='#eaf4ff';c.fillRect(16,10,42,17);c.restore();
 text('Nubes dispersas',bx+26,by+bh-25,21,480);
 line(bx+25,by+bh-1,bx+bw-25,by+bh-1,'#ffffff45');
 text('Viento',bx+26,by+bh+23,18,460,muted);text('14 km/h',bx+bw-26,by+bh+23,18,590,white,'right');
 const [dx,dy,dw,dh]=places[4],ox=dx+dw/2,oy=dy+dh/2+35,r=dh*.4;
 text('Rumbo',dx+25,dy+34,22,555);
 for(let j=0;j<60;j++){const a=j*tau/60,u=Math.sin(a),v=-Math.cos(a),r2=r-(j%5?6:14);line(ox+r*u,oy+r*v,ox+r2*u,oy+r2*v,j%5?'#ffffff6b':'#ffffffed',j%5?1.5:2.6)}
 const angle=.73+.1*Math.sin(t*.61);
 text('N',ox,oy-r-15,16,630,mint,'center');text('O',ox-r-16,oy,15,510,muted,'center');text('E',ox+r+16,oy,15,510,muted,'center');
 c.save();c.translate(ox,oy);c.rotate(angle);pointer(-1,mint);pointer(1,'#fbfcff8a');c.restore();
 function pointer(d,color){c.beginPath();c.moveTo(0,d*(r-18));c.lineTo(10,0);c.lineTo(-10,0);c.closePath();c.fillStyle=color;c.fill()}
 dot(ox,oy,6,white);dot(ox,oy,3,'#254052');text(Math.round(angle*180/Math.PI)+'° NE',dx+dw-24,dy+34,18,540,mint,'right');
 const [sx,sy,sw]=places[0];
 text('Recorrido',sx+26,sy+31,19,495,muted);text('12,4 km',sx+25,sy+61,26,595);
 const left=sx+173,right=sx+sw-132,gap=right-left,prog=2/3;
 line(left,sy+45,right,sy+45,'#ffffff36',7);line(left,sy+45,left+gap*prog,sy+45,mint,7);
 for(let i=1;i<6;i++)line(left+gap*i/6,sy+39,left+gap*i/6,sy+51,'#07192a85',2);
 dot(left+gap*prog,sy+45,13+active,'#d3fff650');dot(left+gap*prog,sy+45,6,mint);
 text('67 %',sx+sw-25,sy+46,29,570,white,'right')
}

async function codigoAndes9(){
 const embed=async path=>{
  const r=await fetch(path,{cache:'force-cache'});if(!r.ok)throw Error(path);const blob=await r.blob();
  return new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(blob)})
 };
 const [photo,logo,font]=await Promise.all(['andes.webp','marca.svg','Trama.woff2'].map(embed));
 return `<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cordillera Real · Trama</title>
<style>
@font-face{font-family:Inter;src:url("${font}") format("woff2");font-weight:100 900}
body{margin:0;display:grid;min-height:100svh;place-items:center;background:#091420;font:500 16px Inter,sans-serif}
canvas{display:block;width:100%;max-width:177.7778svh}
@media(max-width:680px){canvas{max-width:80svh}}
</style></head>
<body><canvas aria-label="Panel de ruta por los Andes con datos de muestra"></canvas>
<script>
// Creado con Trama · ${location.origin}/#panel · Cambia los datos y el paisaje a tu gusto.
${vistaCristal.toString()}
const canvas=document.querySelector('canvas'),cache={};
const image=src=>new Promise((done,fail)=>{const im=new Image();im.onload=()=>done(im);im.onerror=fail;im.src=src});
Promise.all([image("${photo}"),image("${logo}"),document.fonts.load('555 24px Inter')]).then(([photo,mark])=>{
 let tall=true,time=.95,frame,last=0;
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 function draw(){vistaCristal(canvas,photo,mark,tall,time,cache)}
 function resize(){
  tall=innerWidth<=680;
  canvas.width=Math.min(2560,Math.round(canvas.clientWidth*(devicePixelRatio||1)));
  canvas.height=Math.round(canvas.width*(tall?5/4:9/16));draw()
 }
 function animate(now){
  if(now-last>=31){time+=Math.min(70,now-last)/1000;last=now;draw()}
  frame=requestAnimationFrame(animate)
 }
 function start(){cancelAnimationFrame(frame);if(!reduced.matches&&!document.hidden)frame=requestAnimationFrame(animate)}
 canvas.onpointermove=e=>{
  const [w,h,p]=vistaCristal(null,photo,mark,tall),[x,y,ww,hh]=p[2],b=canvas.getBoundingClientRect(),u=((e.clientX-b.x)*w/b.width-x)/ww,v=((e.clientY-b.y)*h/b.height-y)/(hh+49);
  cache.aim=u>=0&&u<=1&&v>=0&&v<=1?u:null;if(reduced.matches)draw()
 };
 canvas.onpointerleave=()=>{cache.aim=null;draw()};
 addEventListener('resize',resize);document.addEventListener('visibilitychange',start);reduced.addEventListener?.('change',start);
 resize();start()
});
<\/script></body></html>`
}

