
// Módulos autónomos. Las fotos se reparten en hojas WebP de tres por tres.
{
 const A='autor12.webp',B='materia12.webp',C='coleccion12.webp';
 Object.assign(sources,{
  codrops12:['Codrops · Selección de demostraciones','https://tympanus.net/codrops/hub/2025-demo-highlights/'],
  layout12:['Motion · Transición de una tarjeta al detalle','https://motion.dev/examples/js-app-store-layout'],
  letras12:['React Bits · Animación tipográfica','https://reactbits.dev/c/text-animations'],
  ancla12:['GSAP · ScrollTrigger','https://gsap.com/docs/v3/Plugins/ScrollTrigger/']
 });
 const pos=i=>[.66,50,99.34][i]+'%';
 const photo=(i,cls='',inline='')=>`<span aria-hidden="true" class="still ${cls}" style="--px:${pos(i%3)};--py:${pos(Math.floor(i/3))};${inline}"></span>`;
 const styles=`.piece{position:absolute;inset:0;isolation:isolate;overflow:hidden;--ease:cubic-bezier(.77,0,.17,1);--show:cubic-bezier(.2,.8,.24,1);--mono:500 14px/1.2 'Courier New',monospace;--serif:normal 400 60px/.94 Georgia,serif;letter-spacing:-.045em}
 .piece button{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;text-align:inherit}
 .piece button:focus-visible{outline:3px solid var(--ink);outline-offset:-4px}.piece h1,.piece h2,.piece p{margin:0}.piece small{font:var(--mono);letter-spacing:.03em}
 .still{display:block;position:absolute;inset:0;overflow:hidden;container-type:size}
 .still::before{content:'';position:absolute;inset:0;background:var(--image) var(--px) var(--py)/307% 307% no-repeat}
 @supports(width:1cqw){.still::before{inset:auto;top:50%;left:50%;width:max(100cqw,150cqh);height:max(100cqh,66.667cqw);translate:-50% -50%}}
 .k12{position:absolute;left:24px;right:24px;display:flex;align-items:center;justify-content:space-between}
 .piece [data-choice][aria-pressed=true]{box-shadow:inset 0 -2px var(--ink)}
 .piece :focus-visible{outline-offset:-4px}
 @keyframes reel12{0%,100%{scale:1}50%{scale:1.1}}
 @keyframes trace12{0%,100%{stroke-dashoffset:1}45%,77%{stroke-dashoffset:0}}
 @keyframes rise12{0%,100%{transform:translateY(18px);opacity:0}17%,80%{transform:none;opacity:1}}`;
 function put(id,cat,source,ink,back,asset,title,goal,steps,example,markup,style,tip,terms=''){
  cssMotion(id,cat,title,ink,terms+' animación gsap scroll suave',goal,steps,example,back,markup,styles+style,'0%,100%{opacity:1}',7);
  webFx[id].asset=asset;webFx[id].pack='edicion';
  methods[id].ref=source;scenes[id].tip=tip;
 }
 const flipTip='Toca la escena o pulsa Intro en el botón para cambiar de estado. Toca el fondo para repetir.';
 put('amplia12','labBlock','layout12','#e3ff9b','#eeeae4',A,'Del cartel a la entrada','Amplía la misma foto con su título y mantén visible el acceso a la función elegida.',
 'Usa una sola fotografía dentro de un recorte redondeado.~Abre el recorte hasta los bordes y compensa el cambio de escala de la imagen.~Desplaza el título y revela el horario. Permite volver con el mismo control.',
 'La ficha de una función de danza se abre sin perder la portada.',
 `<div class="piece"><div class="program">Cartelera<small>TEATRO &nbsp; / &nbsp; MAYO</small></div><div class="label12"><span>Vértigo</span><span>18 MAY</span></div>
 <button class="playbill" data-flip aria-label="Abrir o cerrar la función de Pulso">${photo(3)}<span class="darken"></span></button>
 <span class="genre">DANZA CONTEMPORÁNEA</span><span class="name12">Pulso</span><span class="detail12">Sábado 16 de mayo &nbsp; · &nbsp; 20:00 h</span><span class="plus">+</span></div>`,
 `.piece{color:#171717}.program,.label12{position:absolute;display:flex;align-items:center;justify-content:space-between;left:26px;right:26px}.program{top:14px;font-size:38px;letter-spacing:-.065em}.label12{top:305px;border-top:1px solid #bdbbb5;padding-top:10px;font-size:23px}.label12 span+span{font:var(--mono)}
 .piece .playbill{position:absolute;inset:0;width:100%;height:100%;color:#fff;overflow:hidden;clip-path:inset(72px 26px 72px round 16px);animation:open12 6.8s var(--ease) infinite}.still::before{animation:reel12 7s ease-in-out infinite}.darken{position:absolute;inset:0;background:linear-gradient(25deg,#010203ce,transparent 66%)}
 .piece>span{position:absolute;color:white;pointer-events:none}.genre{left:46px;top:94px;font:var(--mono);letter-spacing:.06em;animation:tag12 6.8s var(--ease) infinite}
 .name12{font:var(--serif);font-size:78px;letter-spacing:-.07em;bottom:93px;left:45px;transform-origin:0 100%;animation:name12 6.8s var(--ease) infinite}
 .detail12{left:26px;bottom:29px;font-size:18px;opacity:0;animation:txt12 6.8s var(--show) infinite}
 .piece .plus{right:43px;top:92px;width:42px;height:42px;display:grid;place-items:center;color:#131411;background:var(--ink);border-radius:50%;font:32px Arial;animation:plus12 6.8s var(--ease) infinite}
 @keyframes open12{37%,72%{clip-path:inset(0 round 0)}}@keyframes tag12{37%,72%{transform:translate(-20px,-68px)}}@keyframes plus12{37%,72%{transform:translate(20px,-68px) rotate(135deg)}}@keyframes name12{37%,72%{transform:translate(-21px,25px) scale(1.52)}}@keyframes txt12{0%,32%,76%,100%{opacity:0;transform:translateY(14px)}43%,70%{opacity:1;transform:none}}
 .scene .piece[data-active]>*{animation:none;transition:transform .72s var(--ease),clip-path .72s var(--ease),opacity .3s}.piece[data-active="1"] .playbill{clip-path:inset(0)}.piece[data-active="1"] .genre{transform:translate(-20px,-68px)}.piece[data-active="1"] .plus{transform:translate(20px,-68px) rotate(135deg)}.piece[data-active="1"] .name12{transform:translate(-21px,25px) scale(1.52)}.piece[data-active="1"] .detail12{opacity:1}`,flipTip,'app store card expand shared layout flip detail ballet');
 put('rueda12','galleryFx','codrops12','#d1f59c','#131411',C,'Carrusel cilíndrico','Gira seis fotografías en el mismo espacio 3D y detén la colección en una cara elegida.',
 'Crea una escena con perspectiva y conserva el espacio tridimensional de sus hijos.~Rota cada copia 60° y adelántala con translateZ. Compensa la cámara con la distancia inversa.~Sincroniza cada control con el ángulo y mantén la vista fija mientras se inspecciona una foto.',
 'Un fotógrafo alterna sus campañas en una exposición rotatoria.',
 `<div class="piece" data-drag="6"><div class="k12"><b>Archivo visual</b><small>ESTUDIO &nbsp; / &nbsp; 06</small></div><div class="lens"><div class="cylinder">${[3,8,6,4,7,0].map((k,i)=>`<div class="wall" style="--j:${i}">${photo(k)}</div>`).join('')}</div></div><div class="dial">${Array.from({length:6},(_,i)=>`<button data-choice="${i}" aria-label="Fotografía ${i+1}">0${i+1}</button>`).join('')}</div></div>`,
 `.k12{top:21px}.lens{position:absolute;inset:60px 0 53px;perspective:640px;touch-action:pan-y;cursor:grab}.cylinder,.wall{width:354px;height:224px;position:absolute;transform-style:preserve-3d}.cylinder{left:123px;top:12px;transform:translateZ(-320px) rotateY(0deg);animation:cycle12 17s var(--ease) infinite}.wall{transform:rotateY(calc(var(--j)*60deg)) translateZ(320px);backface-visibility:hidden}.wall .still{border-radius:4px}.dial{position:absolute;inset:auto 0 8px;display:flex;justify-content:center;gap:6px}.dial button{padding:11px 13px;font:16px monospace;color:#e6e6df}
 @keyframes cycle12{0%,7%{transform:translateZ(-320px)}17%,24%{transform:translateZ(-320px) rotateY(-60deg)}34%,41%{transform:translateZ(-320px) rotateY(-120deg)}51%,58%{transform:translateZ(-320px) rotateY(-180deg)}68%,75%{transform:translateZ(-320px) rotateY(-240deg)}85%,90%{transform:translateZ(-320px) rotateY(-300deg)}100%{transform:translateZ(-320px) rotateY(-360deg)}}
 .piece[data-active] .cylinder{animation:none;transition:transform .8s var(--show);transform:translateZ(-320px) rotateY(calc(var(--index,0)*-60deg))}`,
 'Desliza la tira, elige un número o usa las flechas izquierda y derecha.','3d carousel ring infinite draggable galeria rueda perspectiva');
 put('texto12','letters','letras12','#f9eecb','#181b1c',A,'Lectura ligada al scroll','Acompaña la lectura iluminando cada palabra a medida que avanza el texto.',
 'Divide la frase en palabras sin romper su lectura con teclado o lector de pantalla.~Anima color y desenfoque en el orden del texto con una línea de tiempo única.~Vincula el progreso al desplazamiento y deja todo el texto legible con movimiento reducido.',
 'La introducción de una revista de viajes cambia de intensidad sobre una ola.',
 `<div class="piece" data-scrub="7.5">${photo(5)}<div class="shade12"></div><small>ATLÁNTICO &nbsp; / &nbsp; CUADERNO DE VIAJE</small><div class="poem" aria-label="El mar cambia de forma antes de que puedas ponerle nombre.">${'El mar cambia de forma antes de que puedas ponerle nombre.'.split(' ').map((w,i)=>`<span aria-hidden="true" class="word" style="--w:${i}">${w}</span>`).join(' ')}</div><div class="line12"></div></div>`,
 `.piece{--time:7.5s}.shade12{position:absolute;inset:0;background:linear-gradient(90deg,#041016bc,#03141880)}.piece small{position:absolute;top:29px;left:30px;color:#f4f3eb}.poem{position:absolute;inset:86px 21px 14px 28px;line-height:1.04;font:400 52px/1.05 Georgia,serif;letter-spacing:-.053em}.word{display:inline-block;animation:read12 var(--time) linear calc(var(--w)*.25s) infinite both}
 .line12{position:absolute;left:30px;bottom:26px;right:30px;height:2px;background:#fff4}.line12:after{content:"";display:block;height:100%;background:var(--ink);transform-origin:left;animation:line12 var(--time) linear infinite}
 @keyframes line12{0%,100%{transform:scaleX(.01)}44%,88%{transform:none}}@keyframes read12{0%,70%,100%{opacity:.39;filter:blur(.8px)}6%,62%{opacity:1;color:var(--ink);filter:none}}@media(prefers-reduced-motion:reduce){.word{opacity:1!important;filter:none!important;animation:none!important}}`,
 'Desliza en horizontal para controlar la lectura. En Código, elige Scroll suave para vincularla a la página.','text reveal scrolltrigger stagger blur palabra por palabra split text');
 put('ancla12','scrolly','ancla12','#eff66f','#0827b7',C,'Campaña en scroll horizontal','Fija el nombre de la colección mientras el desplazamiento vertical descubre una secuencia de tres encuadres.',
 'Alinea tres tomas del mismo producto en una pista de tres anchos.~Desplaza la pista hasta dos anchos, dejando el logotipo fijo por encima.~Usa el progreso de ScrollTrigger para avanzar o retroceder sin bloquear el gesto vertical del teléfono.',
 'Una campaña deportiva une el retrato, las gafas y el tejido de la colección.',
 `<div class="piece" data-scrub="9"><div class="lane">${[0,1,2].map((i)=>`<div class="look">${photo(i)}<small>0${i+1} &nbsp; &nbsp; ${['COLECCIÓN','VISIÓN','TEXTURA'][i]}</small></div>`).join('')}</div><div class="k12"><b>AZUL®</b><small>SPORT &nbsp; / &nbsp; STUDIO</small></div><strong>Element.</strong><em></em></div>`,
 `.piece{--time:9s}.lane{display:flex;position:absolute;inset:0;width:300%;animation:move12 var(--time) var(--ease) infinite}.look{position:relative;width:600px;height:360px}.look .still:before{animation:reel12 10s ease-in-out infinite}.look:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#00134777,transparent 49%)}.look small{position:absolute;bottom:30px;right:25px;z-index:2;animation:label12 var(--time) ease-in-out infinite}
 @keyframes label12{0%,10%,32%,45%,66%,80%,100%{opacity:1}14%,28%,49%,62%,84%,97%{opacity:0}}.k12{top:20px}.k12 b{font:bold 25px Arial;letter-spacing:-.065em}.piece strong{position:absolute;bottom:14px;left:20px;font:600 91px/.94 Arial;letter-spacing:-.087em;color:var(--ink)}.piece em{position:absolute;top:0;left:0;width:100%;height:4px;background:var(--ink);transform-origin:left;animation:cue12 var(--time) var(--ease) infinite}
 @keyframes move12{0%,12%,100%{transform:none}30%,47%{transform:translateX(-600px)}64%,82%{transform:translateX(-1200px)}}@keyframes cue12{0%,12%,100%{transform:scaleX(.333)}30%,47%{transform:scaleX(.667)}64%,82%{transform:none}}`,
 'Arrastra en horizontal. Para usar el desplazamiento de la página, elige Scroll suave en Código.','horizontal scroll story pin gsap scrolltrigger lenis galería fijada');
 put('capas12','wipe','codrops12','#f0e7d3','#231711',A,'Repetición en perspectiva','Convierte una foto de arquitectura en una transición de página con marcos sucesivos.',
 'Superpón la fotografía recortada a varios tamaños con el mismo centro.~Acerca cada marco con un retraso corto, sin mover el texto del pie.~Cuando el último cubra el área completa, revela el nombre del proyecto y cambia la navegación.',
 'La portada de un estudio se convierte en la visita a un patio.',
 `<div class="piece">${photo(0,'back')}${repeat(5,i=>`<div class="gate" style="--i:${i}">${photo(1)}</div>`)}<div class="k12"><b>Forma Sur</b><small>OBRAS &nbsp; / &nbsp; ESTUDIO</small></div><div class="foot"><div>Umbral</div><div>El patio</div></div></div>`,
 `.piece:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#20100082,transparent 45%,#16090033);pointer-events:none}.k12,.foot{z-index:2}.k12{top:21px}.gate{position:absolute;inset:0;animation:gate12 7s var(--ease) calc(var(--i)*.082s) infinite both;outline:1px solid #fffc;box-shadow:0 0 22px #210d0744}.foot{position:absolute;left:23px;bottom:18px;height:92px;width:530px;overflow:hidden;font:400 82px/92px Georgia,serif;letter-spacing:-.068em}.foot div{position:absolute;inset:0;animation:foot12 7s var(--ease) infinite}.foot div+div{top:100%;bottom:auto}
 @keyframes gate12{0%,13%,95%,100%{transform:scale(.01);opacity:0}19%,73%{opacity:1}42%,66%{transform:scale(1)}}@keyframes foot12{0%,22%,90%,100%{transform:none}43%,70%{transform:translateY(-100%)}}`,
 'Pulsa para volver al primer encuadre. Ajusta la duración para apreciar el desfase entre capas.','repeating image transition portal gsap clip path');
 put('indice12','labBlock','codrops12','#b74429','#efece5',C,'Índice con imagen al puntero','La foto emerge junto a la línea activa, sigue el gesto y permanece visible al navegar con teclado.',
 'Da a cada proyecto un botón de texto con foco visible.~Usa coordenadas internas para desplazar el único marco fotográfico dentro de límites seguros.~Cambia la fotografía con el puntero, el foco o un toque. En táctil conserva el desplazamiento vertical.',
 'Una revista naturalista muestra una especie al recorrer cada título.',
 `<div class="piece" data-index12><small class="k12">CUADERNO DE CAMPO <span>ESPECIES &nbsp; / &nbsp; III</span></small><div class="names12">${['Flamenco','Monarca','Leopardo'].map((name,i)=>`<button data-choice="${i}"><span>0${i+1}</span>${name}</button>`).join('')}</div><div class="crop12">${[6,7,8].map((i,j)=>photo(i,'item'+j,`--k:${j}`)).join('')}</div></div>`,
 `.piece{color:#211e1b}.k12{top:24px}.names12{position:absolute;inset:68px 23px auto}.names12 button{font:var(--serif);font-size:57px;letter-spacing:-.058em;height:86px;border-top:1px solid #2625196e;display:flex;align-items:center;width:100%;transition:color .3s,padding .4s}.names12 button:last-child{border-bottom:1px solid #2625196e}.names12 button span{font:var(--mono);margin-right:22px}.names12 button[aria-pressed=true]{color:var(--ink);padding-left:12px;box-shadow:none!important}
 .crop12{position:absolute;width:191px;height:224px;left:366px;top:70px;transform-origin:40% 40%;pointer-events:none;box-shadow:0 16px 38px #12100028;animation:track12 9s var(--show) infinite}.crop12 .still{animation:reveal12 9s var(--show) calc(-9s + var(--k)*3s) infinite}
 @keyframes track12{0%,28%,100%{transform:translate(-20px,-38px) rotate(-7deg)}36%,60%{transform:translate(6px,0) rotate(6deg)}69%,94%{transform:translate(-14px,36px) rotate(-3deg)}}@keyframes reveal12{0%,29%{clip-path:inset(0);scale:1}34%,94%{clip-path:inset(100% 0 0);scale:1.13}94.1%{clip-path:inset(0 0 100%);scale:1.13}100%{clip-path:inset(0);scale:1}}
 .piece[data-active] .crop12{animation:none;transform:translate(var(--xx,0px),var(--yy,0px)) rotate(calc(var(--index)*5deg - 5deg));transition:transform .35s var(--show)}
 .piece[data-active] .crop12 .still{animation:none;opacity:0;transition:opacity .25s,scale .6s;scale:1.07}.piece[data-active="0"] .item0,.piece[data-active="1"] .item1,.piece[data-active="2"] .item2{opacity:1;scale:1}`,
 'Toca un título, mueve el puntero o usa la tecla Tab para cambiar de fotografía.','portfolio image trail mouse follower hover menu listado cursor');
}


{
 const A='autor12.webp',B='materia12.webp',C='coleccion12.webp';
 const im=(i,name='')=>`<i class="film ${name}" style="--xx:${[.65,50,99.35][i%3]}%;--yy:${[.65,50,99.35][Math.floor(i/3)]}%"></i>`;
 const base=`.piece{position:absolute;inset:0;isolation:isolate;--ez:cubic-bezier(.68,.01,.23,1);--read:400 73px/.95 Georgia;--tag:500 14px/1.2 monospace}
 .film{display:block;position:absolute;inset:0;overflow:hidden;container-type:size}.film:before{content:"";position:absolute;inset:0;background-image:var(--image);background-size:307% 307%;background-position:var(--xx) var(--yy)}
 @supports(width:1cqw){.film:before{inset:auto;top:50%;left:50%;width:max(100cqw,150cqh);height:max(100cqh,66.667cqw);translate:-50% -50%}}
 .piece button{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;cursor:pointer;padding:0}.piece button:focus-visible{outline:3px solid var(--ink);outline-offset:-3px}
 .piece h2,.piece p{margin:0}.piece h2{font:var(--read);letter-spacing:-.07em}.piece small{font:var(--tag);letter-spacing:.025em}.section12{display:flex;position:absolute;left:24px;right:24px;justify-content:space-between;align-items:center}
 @keyframes appear12{0%,100%{opacity:0;translate:0 20px}21%,82%{opacity:1;translate:0 0}}`;
 function remake(id,asset,back,name,goal,steps,ex,markup,css,tip='Toca para repetir la secuencia.'){
  const d=webFx[id],m=methods[id];Object.assign(m,{title:name,goal,steps:steps.split('~'),example:ex});
  Object.assign(d,{markup,style:base+css,background:back,asset,frames:'0%,100%{opacity:1}',seconds:6.2});scenes[id].body=markup;scenes[id].tip=tip
 }
 remake('burbujas',B,'#ac1513','Cambio líquido de sabor','Revela el segundo sabor con una máscara de gotas que se extiende sobre la fotografía.',
 'Coloca las dos fotos en el mismo encuadre con su rótulo correspondiente.~Usa tres degradados radiales como máscara y aumenta sus radios hasta cubrir la imagen.~Mantén cada sabor un instante en reposo y ofrece un cambio manual.',
 'Lanzamiento de bebidas cítricas en dos sabores.',
 `<div class="piece"><button class="flavors" data-flip aria-label="Alternar naranja y lima"><span>${im(6)}<b>Naranja.</b><small>01 &nbsp; / &nbsp; SANGUINA</small></span><span class="lime">${im(7)}<b>Lima.</b><small>02 &nbsp; / &nbsp; TAHITÍ</small></span></button><div class="section12"><strong>ZEST®</strong><small>FRUTA &nbsp; / &nbsp; GAS</small></div></div>`,
 `.piece button,.flavors>span{position:absolute;inset:0;display:block;width:100%;height:100%;text-align:left}.section12{top:20px;pointer-events:none}.section12 strong{font:900 28px Arial;letter-spacing:-.06em}.flavors>span{isolation:isolate;overflow:hidden}.flavors>span:after{content:'';position:absolute;inset:0;background:linear-gradient(25deg,#27030088,transparent 60%)}.flavors b,.flavors small{position:absolute;z-index:1;left:22px;bottom:44px;font:600 91px/1 Arial;letter-spacing:-.09em}.flavors small{bottom:20px;font:var(--tag);letter-spacing:.04em;left:28px}.flavors .film{animation:floatCan12 6s ease infinite alternate}
 .flavors .lime{z-index:2;mask-image:radial-gradient(circle closest-side,#000 98%,transparent),radial-gradient(circle closest-side,#000 98%,transparent),radial-gradient(circle closest-side,#000 98%,transparent);mask-repeat:no-repeat;mask-position:42% 43%,87% 76%,20% 92%;mask-size:0% 0%,0% 0%,0% 0%;animation:fizz12 6.7s var(--ez) infinite}
 @keyframes fizz12{0%,18%,89%,100%{mask-size:0% 0%,0% 0%,0% 0%}37%,66%{mask-size:370% 370%,230% 240%,200% 200%}}@keyframes floatCan12{to{transform:scale(1.13) rotate(4deg)}}
 .piece[data-active] .lime{animation:none;transition:mask-size .75s var(--ez)}.piece[data-active="1"] .lime{mask-size:370% 370%,230% 240%,200% 200%}`,
 'Toca la fotografía para fijar un sabor o vuelve a reproducir el ciclo.');
 remake('movilGiro',B,'#111','Óptica en primer plano','Cambia de lente al inclinar una toma macro del módulo de cámara.',
 'Usa una fotografía con sus lentes bien definidas y espacio para el texto.~Gira la imagen con perspectiva y traslada el centro de interés entre las lentes.~Alinea cada aumento con la vista activa y permite elegirlo a mano.',
 'Selector de lente para la presentación de un teléfono.',
 `<div class="piece"><div class="camera">${im(8)}</div><div class="info12"><small>SISTEMA ÓPTICO</small><h2>Visión<br>triple.</h2></div><div class="modes">${['0,5×','1×','3×'].map((x,i)=>`<button data-choice="${i}">${x}</button>`).join('')}</div></div>`,
 `.camera{position:absolute;inset:-5%;transform:perspective(800px) scale(1.03);animation:cam12 9s var(--ez) infinite}.camera:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#000b,#0000 75%)}.info12{position:absolute;left:29px;top:40px}.info12 h2{margin-top:17px;font:600 72px/.91 Arial;letter-spacing:-.083em}.modes{position:absolute;display:flex;left:28px;bottom:28px;border:1px solid #fff4;background:#1212159e;border-radius:50px;padding:4px}.modes button{font-size:17px;width:55px;height:46px;border-radius:40px}.modes button[aria-pressed=true]{background:#fff3;color:#ffdf92}@keyframes cam12{0%,12%,100%{transform:perspective(840px) rotateY(-6deg) scale(1.1)}28%,48%{transform:perspective(840px) rotateY(9deg) translate(60px,37px) scale(1.5)}65%,83%{transform:perspective(840px) rotateX(-9deg) translate(-32px,-55px) scale(1.78)}}.piece[data-active] .camera{animation:none;transition:transform .84s var(--ez)}.piece[data-active="1"] .camera{transform:perspective(840px) rotateY(9deg) translate(60px,37px) scale(1.5)}.piece[data-active="2"] .camera{transform:perspective(840px) rotateX(-9deg) translate(-32px,-55px) scale(1.78)}`,
 'Selecciona un aumento para fijar el encuadre.');
 remake('broteRive',B,'#041808','Herbario de cerca','Alterna la ficha botánica y la observación del brote ampliado con un mismo control.',
 'Define dos estados para la imagen y el rótulo.~Acerca el centro del brote mientras se retira el nombre de la especie.~Activa el estado de observación con un botón y haz reversible el recorrido.',
 'Pequeño herbario digital con vista macro.',
 `<div class="piece">${im(0)}<div class="section12"><small>FLORA &nbsp; / &nbsp; OBSERVATORIO</small><small>04</small></div><div class="latin"><h2>Helecho</h2><i>Polypodiopsida</i></div><button data-flip aria-label="Acercar o alejar el brote">+</button></div>`,
 `.section12{top:24px}.film{transform-origin:69% 39%;animation:macro12 7s var(--ez) infinite}.film:after{content:'';position:absolute;inset:0;background:linear-gradient(20deg,#001203c7,transparent 70%)}.latin{position:absolute;bottom:27px;left:26px;animation:latin12 7s var(--ez) infinite}.latin h2{font-size:89px}.piece .latin i{font:italic 22px Georgia;color:#dceab2}.piece button{position:absolute;bottom:27px;right:27px;width:57px;height:57px;border-radius:50%;background:#f4f7e6;color:#153a20;font-size:32px;transition:rotate .5s}
 @keyframes macro12{0%,18%,100%{transform:none}44%,76%{transform:scale(2.25) rotate(11deg)}}@keyframes latin12{44%,76%{transform:scale(.7);transform-origin:left bottom;opacity:.65}}
 .piece[data-active] .film,.piece[data-active] .latin{animation:none;transition:transform .9s var(--ez)}.piece[data-active="1"] .film{transform:scale(2.2) rotate(11deg)}.piece[data-active="1"] button{rotate:45deg}`,
 'Usa el control circular para acercar o alejar.');
 remake('mapaPixel',B,'#111d24','Ruta sobre la ciudad','Traza el recorrido de un paseo fotográfico sobre una vista aérea y señala cada parada.',
 'Dibuja el recorrido SVG sobre la foto en coordenadas de 600 por 360.~Usa pathLength de uno y desplaza el guion para revelar el trazado.~Sincroniza las paradas con la llegada de la línea, sin ocultar el mapa.',
 'Ruta ilustrativa de un reportaje al anochecer.',
 `<div class="piece">${im(4)}<svg width="600" height="360" viewBox="0 0 600 360"><path stroke="#f8de85" stroke-width="3" fill="none" pathLength="1" d="M70 305L182 253 244 268 366 191 400 202 527 100"/><g fill="#f8de85">${[[70,305],[244,268],[366,191],[527,100]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" style="--i:${i}"/>`).join('')}</g></svg><div class="head"><small>NUEVA YORK &nbsp; / &nbsp; 19:12</small><h2>Hora azul</h2></div><small class="end">MIRADOR</small></div>`,
 `.film:after{content:'';position:absolute;inset:0;background:linear-gradient(145deg,#071624cc,#07152422)}.piece svg{position:absolute;inset:0}.head{position:absolute;left:25px;top:25px}.head h2{margin-top:14px;font-size:63px}.end{position:absolute;right:38px;top:69px}.piece path{stroke-dasharray:1;animation:route12 6s ease-in-out infinite}@keyframes route12{0%,100%{stroke-dashoffset:1}68%,91%{stroke-dashoffset:0}}.piece circle{transform-box:fill-box;transform-origin:center;animation:spot12 6s calc(var(--i)*1.04s) infinite}@keyframes spot12{0%,40%,100%{opacity:.52;scale:.63}12%,30%{opacity:1;scale:1.24}}`);
 remake('galCover',A,'#151514','Selección de mobiliario','Alinea tres fotografías en profundidad y acerca la que elija el visitante.',
 'Coloca la selección en un escenario con perspectiva.~Usa giros opuestos en las dos vistas laterales y adelanta la ficha central.~Permite elegir una foto y conserva la misma altura del marco al cambiar.',
 'Catálogo de objetos y espacios de interiorismo.',
 `<div class="piece" data-drag="3"><div class="section12"><strong>Objeto</strong><small>COLECCIÓN &nbsp; / &nbsp; 03</small></div><div class="tracks12">${[0,8,1].map((v,i)=>`<button data-choice="${i}" style="--i:${i}" aria-label="${['Salón','Sillón','Patio'][i]}">${im(v)}<small>${['ESPACIOS','ASIENTOS','EXTERIOR'][i]}</small></button>`).join('')}</div></div>`,
 `.section12{top:20px}.tracks12{position:absolute;inset:37px 0 0;touch-action:pan-y;perspective:800px;transform-style:preserve-3d}.piece button{position:absolute;left:150px;top:32px;width:300px;height:241px;overflow:hidden;background:#333;box-shadow:0 14px 26px #0008;transform:translateX(calc((var(--i) - var(--index,1))*198px)) rotateY(calc((var(--index,1) - var(--i))*32deg));transition:transform .8s var(--ez);border-radius:8px}.piece small{font-size:14px}.piece button small{position:absolute;bottom:12px;left:12px;padding:6px 9px;background:#060605b3;color:white}.piece:not([data-active]) button:nth-child(2){animation:center12 6s ease-in-out infinite;z-index:2}.piece button[aria-pressed=true]{z-index:5;transform:translateZ(64px)}@keyframes center12{0%,100%{transform:translateZ(32px) rotateY(-9deg)}45%,60%{transform:translateZ(75px) rotateY(8deg)}}`,
 'Toca una fotografía o desliza la fila.');
}

