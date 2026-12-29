FX("umbralAutor","labCanvas","Mantener para entrar","#c2fe5c","inmersivo hold revelado kpr pulsación portal mapa cielo web efecto animacion canvas ","Mantén pulsado para abrir un paisaje detrás de una superficie de luz. Al soltar, el mundo vuelve a cerrarse.","Reserva un fotograma con el paisaje y otro con la portada.~Vincula la apertura y el indicador al mismo progreso.~Invierte la transición al soltar e incluye una vía con teclado.","Una experiencia de marca deja que el visitante decida si quiere entrar en la historia.",({c,t,x,y,ink,cache,pressed,dt,pulse,clamp,exp,label,dot,ring,rect,cos,sin,PI,T,grad,rnd})=>{
 const image=cache.image;
 rect(0,0,600,360,'#0c101b');
 if(!image?.naturalWidth)return;
 if(pressed)cache.wait=t+1.4;
 const goal=pressed?1:t<cache.wait?0:(.5+.5*sin(t*1.16-1.11))**2;
 const r=cache.r??.2;
 cache.r=r+(goal-r)*(1-exp(-dt*(pressed?2.5:4.3)));
 const a=cache.r,cx=300+(x-300)*.22,cy=172+(y-180)*.23;
 c.fillStyle='#bcc6da';for(let i=1;i<85;i++){c.globalAlpha=.25+.23*sin(i+t);c.fillRect(600*rnd(i),360*rnd(i+42),1.6,1.6)}c.globalAlpha=1;
 label('Órbita',300,175,117,'#f1efe5','Georgia',400);
 const radius=44+a*339;
 c.save();c.beginPath();for(let j=0;j<=98;j++){let q=j*T/98,R=radius+(4+6*(1-a))*sin(q*5+3*t)+3*sin(3*q+t);c.lineTo(cx+R*cos(q),cy+R*sin(q))}c.closePath();c.strokeStyle=ink;c.lineWidth=2;c.stroke();c.clip();
 const s=1.15-a*.15;
 c.drawImage(image,4,3,image.width/3-8,image.height/3-6,300-300*s,180-200*s,600*s,400*s);
 rect(0,0,600,360,grad(0,110,0,360,'#0e172000','#0e1220ce'));c.globalAlpha=clamp((a-.57)*4);
 label('El otro lado',300,174,70,'#f7f5f2','Georgia',400);c.restore();
 const txt=pressed?'Suelta para salir':'Mantén para entrar';
 rect(197,294,206,42,'#0a0c12dc',24);ring(222,315,9,'#ffffff44',2);ring(222,315,9,ink,2,-PI/2,T*a-PI/2);label(txt,316,315,15,'#fff','Arial',600)
});webFx.umbralAutor.draw.artURL=webFx.umbralAutor.asset="proyectos.webp";
FX("espejoAutor","labCanvas","Archivo en espejo","#ffb280","archivo doble espejo reflejo eje transferencias memoria personajes dual mirror web efecto animacion canvas ","Refleja la arquitectura de una sala sobre un eje que se desplaza con el dedo o el puntero.","Elige una foto con una silueta clara.~Invierte un lado con una escala negativa sobre el mismo punto de anclaje.~Desplaza el eje con inercia y mantén fijos los textos del archivo.","Un portafolio de arquitectura crea una sala simétrica a partir de una sola fotografía.",({c,t,x,y,ink,cache,label,dot,rect,line,cos,sin,grad})=>{
 rect(0,0,600,360,'#111');const im=cache.image;if(!im?.naturalWidth)return;
 const mid=300+118*sin(t*.86)+(x-300)*.21;
 for(const side of [1,-1]){
   c.save();c.translate(mid,0);c.scale(side,1);c.beginPath();c.rect(0,0,610,360);c.clip();
   c.drawImage(im,2*im.width/3+4,5,im.width/3-8,im.height/3-10,-130+109*sin(t*.72),-86+y*.12,765,510);c.restore()
 }
 rect(0,0,600,360,grad(0,160,0,360,'#0000','#0d0915ca'));line(mid,17,mid,341,'#fff7',1);dot(mid,180,5,ink);
 label('Doble',24,300,66,'#faf7f5','Georgia',400,'left');label('01    /    08',574,309,16,ink,'monospace',500,'right');label('ARCHIVO    —    ÓPTICA',23,28,13,'white','monospace',600,'left')
});webFx.espejoAutor.draw.artURL=webFx.espejoAutor.asset="autor12.webp";
FX("ridgePrint","labCanvas","Relieve fotográfico","#f1c47b","print engraving photo relief contour lines marble bust animated topography web efecto animacion canvas ","La luz del mármol se convierte en curvas de nivel que recorren el retrato.","Recorta la celda del busto y reduce su luminancia una sola vez.~Traza niveles de luz con desplazamiento temporal suave.~Añade un pulso de tinta bajo el puntero para revelar el relieve.","Una portada de museo presenta una escultura como grabado vivo.",({c,t,x,y,ink,cache,rect,label,clamp,sin,cos,fract})=>{
 rect(0,0,600,360,'#171718');const img=cache.image;if(!img?.complete||!img.naturalWidth)return;
 if(!cache.ridge){const a=document.createElement('canvas');a.width=90;a.height=90;const g=a.getContext('2d',{willReadFrequently:true}),w=img.width/3,h=img.height/3;g.drawImage(img,2*w,0,w,h,0,0,90,90);const p=g.getImageData(0,0,90,90).data,z=new Float32Array(8100);for(let i=0;i<z.length;i++)z[i]=(p[i*4]*.2126+p[i*4+1]*.7152+p[i*4+2]*.0722)/255;cache.ridge={a,z}}
 const {a,z}=cache.ridge;c.drawImage(a,0,0,600,360);c.fillStyle='#111114';c.globalAlpha=.19;c.fillRect(0,0,600,360);c.globalAlpha=1;
 const rows=90,cols=90,step=600/cols,levels=12,phase=t*.17;
 c.lineWidth=cache.lite?1.05:1.4;c.lineCap='round';
 for(let l=0;l<levels;l++){const th=(l+.48)/levels+sin(phase+l*.33)*.035;c.beginPath();for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){const k=j*cols+i,v=[z[k],z[k+1],z[k+cols+1],z[k+cols]],pts=[];for(let e=0;e<4;e++){const n=(e+1)%4;if((v[e]<th)!==(v[n]<th)){const q=(th-v[e])/(v[n]-v[e]);const ex=[i+(e===1||e===2),i+(n===1||n===2),i+(e===2||e===3),i+(n===2||n===3)];const ey=[j+(e>=2),j+(n>=2),j+(e>=2),j+(n>=2)];pts.push([ex[e]+(ex[n]-ex[e])*q,ey[e]+(ey[n]-ey[e])*q])}}if(pts.length>=2){c.moveTo(pts[0][0]*step,pts[0][1]*4);c.lineTo(pts[1][0]*step,pts[1][1]*4)}}c.strokeStyle=l%3===0?ink:'#f5e5c4';c.globalAlpha=.3+.5*(l%3===0);c.stroke()}
 c.globalAlpha=1;const glow=cache.lite?78:104,g=c.createRadialGradient(x,y,4,x,y,glow);g.addColorStop(0,ink+'44');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-glow,y-glow,glow*2,glow*2);label('MARBLE / STUDY 04',30,330,11,'#f2e8d3','monospace',500,'left');
});webFx.ridgePrint.draw.artURL=webFx.ridgePrint.asset="estudio.webp";
FX("cintaVHS","labCanvas","Rastro de cinta VHS","#f5e5c6","VHS analog horizontal tracking moda date glitch scanline retro film web efecto animacion canvas ","El desfile queda atrapado en cortes horizontales analógicos con tracking y fecha superpuesta.","Prepara la foto de la pasarela como una sola textura reutilizable.~Desplaza bandas horizontales con offsets deterministas y ritmo irregular.~Mezcla tracking, ruido de cinta y fecha de cámara.","Una campaña de moda convierte una fotografía de pasarela en archivo encontrado.",({c,t,x,y,ink,cache,rect,label,sin,fract,rnd})=>{
 rect(0,0,600,360,'#111016');const img=cache.image;if(!img?.complete||!img.naturalWidth)return;
 if(!cache.vhs){const a=document.createElement('canvas');a.width=600;a.height=360;const g=a.getContext('2d'),w=img.width/3,h=img.height/3;g.drawImage(img,3,3,w-6,h-6,0,-20,600,400);cache.vhs=a}
 c.drawImage(cache.vhs,0,0);c.fillStyle='#151326';c.globalAlpha=.2;c.fillRect(0,0,600,360);c.globalAlpha=1;
 for(let b=0;b<13;b++){const yy=fract(t*.28+b*.173)*360,hh=4+(b%4)*2,shift=(sin(t*4+b*8.1)*8+(rnd(b+Math.floor(t*2))-0.5)*18)*(1+b%3);c.save();c.beginPath();c.rect(0,yy,600,hh);c.clip();c.globalAlpha=.2+(b%3)*.1;c.drawImage(cache.vhs,shift,0);c.restore()}
 c.fillStyle='#d9e5eb';c.globalAlpha=.12;for(let yy=0;yy<360;yy+=4) c.fillRect(0,yy,600,1);c.globalAlpha=1;
 const sy=fract(t*.41+.18)*360;c.fillStyle='#f2e7cf';c.globalAlpha=.62;c.fillRect(0,sy,600,2);c.globalAlpha=1;
 const dx=(x-300)*.045,dy=(y-180)*.04;c.save();c.globalAlpha=.13;c.drawImage(cache.vhs,dx,dy);c.restore();
 label('PLAY  ▶',28,28,12,'#f7f3e8','monospace',700,'left');label('SP  •  TRACKING',572,28,11,ink,'monospace',600,'right');label('12.08.1998   14:36',28,333,14,'#f8f2dd','monospace',600,'left');label('CH 03  /  TAPE 07',572,333,11,'#f8f2dd','monospace',500,'right');
});webFx.cintaVHS.draw.artURL=webFx.cintaVHS.asset="archivo211.webp";
FX("hiloCruz","labCanvas","Bordado de píxeles","#e84d36","pixel embroidery cross stitch X pixel textile flower needle thread sewing rows web efecto animacion canvas ","Una amapola bordada se forma con cruces de hilo y una aguja que remata cada fila.","Muestrea la flor en una cuadrícula y agrupa sus cruces por tono.~Precalcula un lienzo de bordado reutilizable para cada fotograma estático.~Recorre las filas con una hebra activa y un destello de aguja.","Una identidad botánica revela su imagen como un pequeño tapiz.",({c,t,x,y,ink,cache,rect,label,sin,cos,fract,clamp})=>{
 rect(0,0,600,360,'#eee6d8');const img=cache.image;if(!img?.complete||!img.naturalWidth)return;
 if(!cache.stitch){const n=56,src=document.createElement('canvas');src.width=n;src.height=n;const g=src.getContext('2d',{willReadFrequently:true}),w=img.width/3,h=img.height/3;g.drawImage(img,w,h,w,h,0,0,n,n);const p=g.getImageData(0,0,n,n).data,pal=['#24372e','#476049','#a7a176','#d8bd8b','#c54837','#8a302e','#e2d1b2'],grid=new Uint8Array(n*n),map=pal.map(()=>document.createElement('canvas'));for(let q=0;q<pal.length;q++){map[q].width=map[q].height=600;const z=map[q].getContext('2d');z.strokeStyle=pal[q];z.lineWidth=4.2;z.lineCap='round';for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4,r=p[k],gg=p[k+1],b=p[k+2],v=(r*.2126+gg*.7152+b*.0722)/255,red=r>gg*1.27&&r>b*1.2;let id=red?(r>178?4:5):(v<.2?0:v<.34?1:v<.49?2:v<.68?3:6);grid[j*n+i]=id;if(id===q){const xx=30+i*9.65,yy=7+j*6.2;z.beginPath();z.moveTo(xx-2.5,yy-2.5);z.lineTo(xx+2.5,yy+2.5);z.moveTo(xx+2.5,yy-2.5);z.lineTo(xx-2.5,yy+2.5);z.stroke()}}}cache.stitch={map,pal,n}}
 const {map,pal,n}=cache.stitch;for(const a of map)c.drawImage(a,0,0);const row=fract(t*.22)*n,ry=7+row*6.2,px=30+fract(t*.38)*n*9.65;c.strokeStyle='#fff5df';c.lineWidth=2;c.beginPath();c.moveTo(px-16,ry+5);c.bezierCurveTo(px-7,ry-17,px+10,ry+16,px+21,ry-4);c.stroke();c.fillStyle='#f9f2e5';c.beginPath();c.arc(px+21,ry-4,3,0,Math.PI*2);c.fill();c.fillStyle=ink;c.globalAlpha=.7;c.fillRect(24,ry,552,1);c.globalAlpha=1;
 label('THREAD STUDY  /  01',30,340,10,'#36443b','monospace',600,'left');label('X  '+Math.floor(row+1).toString().padStart(2,'0')+' / '+n,570,340,10,'#36443b','monospace',600,'right');
});webFx.hiloCruz.draw.artURL=webFx.hiloCruz.asset="proyectos.webp";
FX("pixelOrden","labCanvas","Píxeles ordenados por luz","#ef3d39","pixel sort brightness column scan window runner red generative image sorting web efecto animacion canvas ","Los píxeles de una corredora roja se ordenan por brillo en segmentos verticales que activa una ventana móvil.","Rasteriza la celda y prepara una versión ordenada por brillo dentro de tramos de columna.~Conserva ambas versiones en caché y mezcla solo la ventana activa.~Desplaza el barrido hacia el cursor con un pequeño retardo.","Una portada deportiva congela el instante del sprint y deja que la luz reorganice el movimiento.",({c,t,x,y,ink,cache,rect,label,fract,sin,clamp})=>{
 rect(0,0,600,360,'#171619');const img=cache.image;if(!img?.complete||!img.naturalWidth)return;
 if(!cache.sort){const base=document.createElement('canvas');base.width=600;base.height=360;const g=base.getContext('2d',{willReadFrequently:true}),w=img.width/3,h=img.height/3;g.drawImage(img,w,0,w,h,0,0,600,360);const data=g.getImageData(0,0,600,360),src=data.data,sorted=document.createElement('canvas'),sg=sorted.getContext('2d'),out=sg.createImageData(600,360),dst=out.data,seg=cache.lite?18:30;sorted.width=600;sorted.height=360;for(let col=0;col<600;col+=4)for(let top=0;top<360;top+=seg){const end=Math.min(360,top+seg),arr=[];for(let yy=top;yy<end;yy++)for(let xx=col;xx<Math.min(600,col+4);xx++){const k=(yy*600+xx)*4;arr.push([src[k],src[k+1],src[k+2],src[k+3],src[k]*.2126+src[k+1]*.7152+src[k+2]*.0722])}arr.sort((a,b)=>a[4]-b[4]);let q=0;for(let yy=top;yy<end;yy++)for(let xx=col;xx<Math.min(600,col+4);xx++){const k=(yy*600+xx)*4,v=arr[q++];dst[k]=v[0];dst[k+1]=v[1];dst[k+2]=v[2];dst[k+3]=v[3]}}sg.putImageData(out,0,0);cache.sort={base,sorted}}
 const {base,sorted}=cache.sort;c.drawImage(base,0,0);const center=clamp(x+58*sin(t*1.7),30,570),R=cache.lite?68:104;c.save();c.beginPath();c.rect(center-R,0,R*2,360);c.clip();c.globalAlpha=.92;c.drawImage(sorted,0,0);c.restore();c.globalAlpha=1;
 const sweep=center+R;c.fillStyle=ink;c.globalAlpha=.75;c.fillRect(sweep,0,2,360);c.globalAlpha=1;label('VELOCIDAD   /   03',24,28,15,'#faf6f0','monospace',600,'left');label('FOTO FINISH',24,305,58,'#faf6f0','Arial',800,'left');
});webFx.pixelOrden.draw.artURL=webFx.pixelOrden.asset="estudio.webp";