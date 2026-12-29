'use strict';
// Portadas narrativas. Todas las fotografías comparten la misma hoja de imágenes.
{
 const photo=storyPhoto;
 const box=(k,style='',cls='')=>'<div class="tile '+cls+'" style="'+style+'">'+photo(k)+'</div>';
 const nav=(name,section,action)=>'<div class="nv"><strong>'+name+'</strong><span>'+section+'</span><b>'+action+'</b></div>';
 const line=(title,txt)=>'<div class="rail"><small>'+title+'</small><s></s><small>'+txt+'</small></div>';
 const common=`.pan .tile{position:absolute;overflow:hidden}.pan .nv,.pan .rail{position:absolute;z-index:10;display:flex;align-items:center;justify-content:space-between;inset:19px 24px auto;gap:25px;font-size:13px;letter-spacing:-.023em}.pan .nv strong{margin-right:auto;font-size:21px;letter-spacing:-.065em}.pan .nv b{border:1px solid;border-radius:30px;padding:7px 14px;font-weight:500}.pan .rail{inset:auto 25px 20px}.pan .rail small{font-size:12px}.pan .rail s{height:2px;flex:1;background:linear-gradient(90deg,var(--ink) 50%,#8885 50%);background-size:200% 100%;animation:barRun 2.6s ease-in-out infinite alternate}@keyframes barRun{from{background-position:90% 0}to{background-position:10% 0}}
 .pan .hero-line{position:absolute;left:24px;bottom:67px}.hero-line p{font-size:18px;margin-top:11px}.hero-line .crop{overflow:hidden}.crop b{animation:upText var(--time) cubic-bezier(.16,.9,.31,1) infinite}
 @keyframes upText{0%,46%,100%{transform:translateY(102%)}57%,84%{transform:translateY(0)}}`;
 function site(id,name,sub,motion,accent,bg,goal,a,b,style,keys,ref){
  registerStory(id,'site',name,sub,motion,accent,bg,goal,a,b,common+style,keys);
  const d=webFx[id];d.asset='estudio.webp';d.duration=7.2;methods[id].ref=ref
 }
 const cards=['Cromo','Carrera','Mármol','Óptica','Costa','Archivo','Forma'];
 const deck=(second=false)=>'<div class="rack">'+[0,1,2,5,4,7,8].map((k,i)=>`<div class="leaf" style="--index:${(i+(second?4:0))%7}">${box(k)}<b>${cards[i]}</b></div>`).join('')+'</div>';
 site('folioLab','Folio','Índice de tarjetas 3D','slide','#344fff','#eff2fc','Recorre siete tarjetas en perspectiva. La elegida sale de la fila y abre la ficha de la pieza.',
 nav('Folio®','Colección','Índice')+'<h1 class="coverHead">Objetos <em>en órbita</em></h1>'+deck()+line('Estudio visual','01 — 07'),
 deck(true)+'<div class="feature enter">'+box(2,'inset:0 48% 0 0')+'<div><small>FOLIO / 03</small><h2>Mármol.</h2><p>Luz lateral y textura de piedra.</p><b>Ver la serie</b></div></div>',
 `.pan{color:#11152e;background:radial-gradient(ellipse at 30% 15%,white,transparent 77%),linear-gradient(155deg,#f4f4fa,#e0e8fa)}.pan .coverHead{position:absolute;top:59px;left:24px;font-size:49px}.coverHead em{color:#9097ac;font-weight:450}.rack{position:absolute;left:38px;top:134px;width:540px;height:176px;perspective:880px;perspective-origin:22% 45%;animation:travelling var(--time) ease-in-out infinite;transform-style:preserve-3d}
 .leaf{--a:var(--index);position:absolute;left:0;top:0;width:149px;height:171px;display:block;padding:7px;background:#fff;border-radius:13px;box-shadow:1px 8px 19px #24416b30,0 0 1px #34445b44;transform-origin:0 50%;transform:translate3d(calc(var(--a)*88px),calc(var(--a)*-3px),calc(var(--a)*-41px)) rotateY(-32deg) rotateZ(4deg);animation:openCard var(--time) cubic-bezier(.35,.05,.16,1) infinite both;animation-delay:calc(var(--index)*.165s)}
 .leaf .tile{position:relative;width:100%;height:120px;border-radius:8px}.leaf b{font-size:16px;margin:6px 2px 0}.leaf .photo:before{animation:none}
 @keyframes openCard{0%,51%,100%{}9%,18%{transform:translate3d(calc(var(--a)*80px),-17px,49px) rotateY(-6deg) rotateZ(-4deg)}30%,77%{transform:translate3d(calc(var(--a)*87px),5px,calc(var(--a)*-35px)) rotateY(-33deg) rotateZ(5deg)}}
 @keyframes travelling{0%,100%{transform:none}41%,80%{transform:translateX(-36px) rotateY(7deg)}}
 .second .rack{opacity:.22;top:90px}.feature{position:absolute;inset:32px 54px;background:#fff;border-radius:19px;overflow:hidden;box-shadow:0 15px 40px #17233828}.feature>div+div{position:absolute;left:57%;top:37px;width:39%}.feature h2{margin:38px 0 12px}.feature b{margin-top:30px;font-size:15px;color:var(--ink)}`,
 'motion studio archivo 3d biblioteca cards stack perspectiva stopslopai fichas galería','postDeck');

 const clips=Array.from({length:8},(_,i)=>box([1,1,7,7,4,4,3,3][i])).join('');
 const wave=Array.from({length:60},(_,i)=>'<i style="height:'+(3+Math.round(13*(.5+.5*Math.sin(i*3.28)+.33*Math.cos(i))))+'px"></i>').join('');
 site('corteLab','Corte','Edición de video','zoom','#d5ff46','#131415','Sigue el cabezal de edición por tres clips. Al confirmar el montaje, el fotograma seleccionado llena la pantalla.',
 nav('Corte / Studio','Proyecto 08','Exportar')+'<div class="edit"><div class="intro"><small>SECUENCIA / 01</small><h1>Haz el<br>corte.</h1><i>00:04.20</i></div>'+box(1,'','film')+box(7,'','film cut')+'<div class="cue">▶ &nbsp; Adelanta la escena</div></div><div class="time"><div class="strip">'+clips+'</div><div class="signal">'+wave+'</div><div class="headLine"></div></div>',
 photo(7)+'<div class="shade"></div>'+nav('Corte / Studio','Cámara 02','Listo')+'<div class="hero-line enter"><h1 class="crop"><b>Sin límites.</b></h1><p>El último salto de la temporada.</p></div>'+line('Reproducción','00:07'),
 `.edit{position:absolute;inset:63px 20px 107px;border-radius:14px;overflow:hidden;background:#202225}.edit .film{inset:0 0 0 38%}.pan .film.cut{animation:makeCut var(--time) cubic-bezier(.5,.1,.1,1) infinite}@keyframes makeCut{0%,20%,99%{clip-path:inset(0 100% 0 0)}28%,80%{clip-path:inset(0)}}
 .intro{position:absolute;left:19px;top:16px}.intro h1{font-size:54px;line-height:.9;margin:10px 0 12px}.intro small,.intro i{font:12px monospace;color:var(--ink)}.cue{position:absolute;left:54%;bottom:13px;padding:9px 14px;background:#111c;font-size:14px;border-radius:18px}.time{position:absolute;inset:auto 20px 15px;height:77px}.strip,.signal{display:flex;align-items:center;gap:3px}.strip .tile{position:relative;height:46px;flex:1;border-radius:5px}.strip .tile:nth-child(2n){margin-right:5px}.strip .photo:before{animation:none}.signal{margin-top:4px;border-radius:5px;height:23px;background:#abc65925;justify-content:space-around}.signal i{width:3px;background:var(--ink);border-radius:2px}.headLine{position:absolute;left:4%;top:-6px;height:83px;width:2px;background:#fff;animation:forwardCut var(--time) linear infinite}.headLine:before{content:'';position:absolute;top:-1px;left:-4px;width:10px;height:9px;clip-path:polygon(0 0,100% 0,100% 55%,50% 100%,0 55%);background:#fff}@keyframes forwardCut{0%,100%{transform:translateX(0)}45%,70%{transform:translateX(519px)}}`,
 'vbase editor creativo timeline lanzamiento video reels montaje scrubber remotion','postEdit');

 const people=[['Inés',310,89,'#2a6dff'],['Max',235,245,'#ff652d'],['Leo',467,256,'#8d4bfe']].map(([name,x,y,c],n)=>`<div class="human" style="--dx:${x}px;--dy:${y}px;--color:${c};--n:${n}"><svg width="26" height="28" viewBox="0 0 26 28"><path d="M2 2l22 16-10 .5L8 26Z" fill="${c}" stroke="white" stroke-width="1.5"/></svg><span>${name}</span></div>`).join('');
 site('nodoLab','Nodo','Edición colaborativa','unveil','#ff703e','#f7f4ef','Tres cursores sitúan el título, la fotografía y una llamada a la acción. La cuadrícula del editor desaparece para revelar la web final.',
 nav('nodo®','Taller','Compartir')+'<div class="canvasGrid"></div>'+box(6,'','layer one')+'<h1 class="layer two">Forma<br>libre.</h1><span class="layer three">Obra en progreso</span>'+people,
 photo(6)+'<div class="shade"></div>'+nav('nodo®','Estudio','Contacto')+'<div class="hero-line enter"><h1>Forma libre.</h1><p>Una nueva escala para el espacio público.</p></div>'+line('Arquitectura','Proyecto 04'),
 `.first{color:#181716}.canvasGrid{position:absolute;inset:60px 0 0;background:radial-gradient(#16161637 1px,transparent 1.3px) 0 0/14px 14px}.human{position:absolute;top:var(--dy);left:var(--dx);font-weight:600;font-size:13px;animation:pointerRun var(--time) cubic-bezier(.33,0,.15,1) infinite both;animation-delay:calc(var(--n)*.22s)}.human span{margin:-6px 0 0 19px;padding:5px 9px;color:#fff;background:var(--color);border-radius:0 11px 11px;box-shadow:0 2px 8px #0002}
 .layer{position:absolute;animation:placeLayer var(--time) cubic-bezier(.3,.2,.07,1) infinite both}.layer.one{top:79px;left:293px;width:265px;height:241px;outline:2px solid #265eff}.pan .layer.two{top:104px;left:45px;font-size:86px;line-height:.87;letter-spacing:-.09em;animation-delay:.22s;outline:2px solid #e94720}.layer.three{position:absolute;bottom:48px;left:43px;background:var(--ink);padding:9px 17px;border-radius:30px;animation-delay:.44s;font-size:15px}
 @keyframes pointerRun{0%,100%{transform:translate(-172px,87px)}9%{transform:translate(65px,32px)}25%,62%{transform:translate(0)}82%{transform:translate(-48px,32px)}}
 @keyframes placeLayer{0%,3%,100%{transform:translate(30px,75px) scale(.5);opacity:.08}15%,89%{opacity:1;transform:none}}`,
 'cursores diseño colaborativo interfaz portada swarm cursors cursor rebuild prototipo colaboración instagram','cursorIG');
 site('aeroLab','Aero','Tienda deportiva','tilt','#d7fc2b','#050505','Despliega la zapatilla entre dos rótulos de distinto tamaño. Al girar el plano, entran sus especificaciones.',
 nav('AERO.','Calzado','Cesta (0)')+'<h1 class="maxi">AERO</h1>'+box(3,'','shoe')+line('Modelo 06','Ver la colección'),
 box(3,'inset:15% 43% 12% -8%','sideShoe')+'<section class="specs enter"><small>EDICIÓN / 06</small><h2>Vuela.</h2><p>Malla técnica<br>Suela de espuma<br>185 gramos</p><b>Elegir talla</b></section>',
 `.maxi{position:absolute;top:60px;left:20px;font-size:201px!important;color:var(--ink);font-weight:900!important;letter-spacing:-.1em!important;animation:wide var(--time) ease-in-out infinite}.shoe{inset:44px 80px 26px;mask-image:radial-gradient(ellipse,#000 42%,transparent 74%);-webkit-mask-image:radial-gradient(ellipse,#000 39%,transparent 74%);animation:fly var(--time) cubic-bezier(.2,.64,.2,1) infinite}.specs{position:absolute;top:49px;left:343px}.specs h2{font-size:63px;color:var(--ink);margin:15px 0 20px}.specs b{display:inline-block;background:var(--ink);padding:10px 19px;border-radius:50px;color:black;font-size:17px;margin-top:25px}.sideShoe{transform:rotate(-20deg)}
 @keyframes wide{0%,100%{transform:scaleX(.84) translateY(42px)}29%,74%{transform:scaleY(1.14)}}@keyframes fly{0%,100%{transform:translate(-125px,67px) rotate(-20deg) scale(.72)}16%{transform:translate(10px,0) rotate(4deg) scale(1.11)}43%,69%{transform:translate(36px,-29px) rotate(14deg) scale(1.28)}}`,
 'motion sites ecommerce tienda producto 3d focal calzado zoom','msites');
 site('cintaLab','Óptica','Carrusel con refracción','parallax','#ff592d','#f6f6ef','Lleva las imágenes por un arco en diagonal. Las bandas de color se separan durante el giro y encajan cuando se detiene.',
 nav('Óptica.','Estudio visual','Obras')+'<div class="orbit">'+[4,6,0,1,8,5,7].map((k,i)=>box(k,'--i:'+i+';--a:'+(i*19-43)+'deg','foto')).join('')+'</div>',
 photo(1)+nav('Óptica.','Velocidad','Colección')+'<div class="hero-line enter"><h1 class="italic">Impulso.</h1></div>',
 `.first{color:#171718}.orbit{position:absolute;left:50%;top:74%;width:0;height:0;animation:moveOrbit var(--time) cubic-bezier(.45,.05,.1,1) infinite}
 .pan .foto{width:151px;height:190px;inset:-280px auto auto -76px;transform-origin:50% 440px;transform:rotate(var(--a)) translateY(-3px);border-radius:5px;box-shadow:0 9px 19px #1112;animation:fringe var(--time) ease-in-out infinite}.foto .photo:before{animation:none}
 @keyframes moveOrbit{0%,100%{transform:translateY(148px) rotate(18deg)}17%{transform:translateY(140px) rotate(-9deg)}44%,76%{transform:translateY(131px) rotate(-45deg)}}
 @keyframes fringe{0%,15%,27%,46%,91%,100%{box-shadow:0 6px 19px #1111}7%,35%,84%{box-shadow:-7px 0 #22deff,7px 0 #ff552b}}`,
 'horizonx galería diagonal chromatic aberration curva arco imágenes perspective','horizonx');
 site('irisLab','Iris','Revelado por franjas','rise','#fab54d','#161410','Abre una foto a través de bandas que se desfasan. La cámara queda fija mientras el encuadre se alinea.',
 '<div class="bands">'+Array.from({length:8},(_,i)=>'<div class="slat" style="--i:'+i+'">'+photo(4)+'</div>').join('')+'</div><div class="shade"></div>'+nav('IRIS / 35','Óptica','Comprar')+'<div class="hero-line"><h1 class="serif italic">Enfoque</h1></div>'+line('35 mm','Campo abierto'),
 box(5,'inset:0')+'<h2 class="edgeText enter">IRIS / 35</h2>',
 `.bands{position:absolute;inset:0;display:flex}.slat{width:12.5%;position:relative;overflow:hidden}.slat .photo{width:600px;left:calc(var(--i)*-75px);inset-block:-34px;animation:alignCamera var(--time) cubic-bezier(.33,.01,.14,1) both infinite;animation-delay:calc(var(--i)*.075s)}.slat:nth-child(odd) .photo{--start:90px}.edgeText{color:#181817;position:absolute;left:22px;bottom:20px}.bands .photo:before{animation:none}
 @keyframes alignCamera{0%,100%{transform:translateY(var(--start,-87px)) scale(1.46);opacity:.68}20%,80%{transform:none;opacity:1}}`,
 'franjas foto cámara obturador cortina recorte fotográfico','horizonx');
 const lead=siteIds.splice(-6);siteIds.unshift(...lead);
}

// Dirección fotográfica de la serie. Cada proyecto usa su propio conjunto y orden de planos.
{
 const gallery={"nodoLab":["archivo111",[5]],"cintaLab":["archivo211",[3,1,4,8,2,7,0]],"irisLab":["archivo111",[8,3]]};
 for(const [key,[file,frames]] of Object.entries(gallery)){
  const d=webFx[key],seen=new Map(),axis=[.54,50,99.46];
  d.asset=file+'.webp';
  d.markup=scenes[key].body=d.markup.replace(/--(p|c)?x:([.\d]+)%;--(?:p|c)?y:([.\d]+)%/g,(_,kind='',x,y)=>{
   const source=Math.round(+x/50)+3*Math.round(+y/50);
   if(!seen.has(source))seen.set(source,frames[seen.size%frames.length]);
   const k=seen.get(source);
   return '--'+kind+'x:'+axis[k%3]+'%;--'+kind+'y:'+axis[Math.floor(k/3)]+'%'
  })
 }
}
