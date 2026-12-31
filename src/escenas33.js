'use strict';
// Miniaturas 600 × 360. En el inspector los controles seleccionan una toma y detienen el bucle.
{
 const box=`.piece{width:600px;height:360px;overflow:hidden;isolation:isolate;font:500 18px/1.07 Arial,sans-serif;letter-spacing:-.035em;--ease:cubic-bezier(.69,.01,.22,1);--loop:9s var(--ease) infinite}
 .piece :is(h2,h3,p,figure){margin:0}.piece h2{font-weight:500;letter-spacing:-.078em;line-height:.89}
 .piece small{font:12px/1.2 ui-monospace,monospace;letter-spacing:.035em}
 .photo{position:absolute;inset:0;overflow:hidden}.photo:before{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:var(--w);height:calc(var(--w)*.666667);background:var(--image) var(--x) var(--y)/204% 204%}
 .plate{position:absolute;inset:0;animation:take33 var(--loop);animation-delay:var(--t)}
 .p0{--t:-.12s}.p1{--t:-6.12s}.p2{--t:-3.12s}
 .piece .line{position:absolute;inset:20px 24px auto;display:flex;justify-content:space-between;align-items:center;z-index:4}.line b{font-size:21px;letter-spacing:-.06em}
 .switch{position:absolute;z-index:4;display:flex;bottom:15px;left:22px;gap:3px}.switch button{padding:0 11px;color:inherit;background:none;border:none;cursor:pointer;font:500 16px/1 Arial;letter-spacing:-.02em;position:relative;min-width:42px;height:43px}
 .switch button:before{content:'';position:absolute;inset:2px 0;border:1px solid;border-radius:30px;animation:take33 var(--loop);animation-delay:var(--t)}
 .piece button:focus-visible{outline:3px solid var(--ink);outline-offset:1px}
 @keyframes take33{0%,24.8%,100%{opacity:1}33.33%,91.7%{opacity:0}}
 @keyframes glide33{0%,100%{transform:scale(1.01)}50%{transform:scale(1.12)}}
 .piece[data-active] *,.piece[data-active] *:before,.piece[data-active] *:after{animation:none!important}
 .piece[data-active] :is(.plate,button:before){opacity:0}
 .piece[data-active="0"] .plate.p0,.piece[data-active="1"] .plate.p1,.piece[data-active="2"] .plate.p2,.piece[data-active] button[aria-pressed=true]:before{opacity:1}`;
 const pic=(n,w=604)=>`<i class="photo" aria-hidden="true" style="--x:${n%2?99.35:.65}%;--y:${n>1?99.35:.65}%;--w:${w}px"></i>`;
 const options=s=>'<div class="switch">'+s.split('|').map((x,i)=>`<button class="p${i}" data-choice="${i}">${x}</button>`).join('')+'</div>';
 const takes=(rows,f)=>rows.map((r,i)=>`<div class="plate p${i}">${f(r,i)}</div>`).join('');
 const head=(a,b)=>`<div class="line"><b>${a}</b><small>${b}</small></div>`;
 function create(id,name,cat,file,bg,ink,tags,goal,steps,example,tip,content,css){
  cssMotion(id,'section',name,ink,tags+' descubrir '+cat,goal,steps,example,bg,'<div class="piece" data-drag="3">'+content+'</div>',box+css,'0%,100%{opacity:1}',9);
  webFx[id].pack='escenas33';if(file)webFx[id].asset=file+'.webp';
  methods[id].ref=id;sources[id]=['Godly · '+cat,'https://godly.design/'+cat+'/'];scenes[id].tip=tip;
 }
 const a='portadas33',b='estudio33';

 create('veloz33','Motor a contraluz','hero',a,'#1b0807','#ff6344','cine automóvil velocidad contador ficha técnica hero',
 'Desplaza el encuadre hacia el piloto trasero mientras una cortina de luz sustituye la cifra de rendimiento.',
 'Sitúa la carrocería a la derecha y oscurece el margen de lectura.~Escalona el recorte de los datos y el desplazamiento de la fotografía.~Detén el acercamiento cuando se seleccione una especificación.',
 'Una portada de automoción deja comparar aceleración, velocidad punta y potencia.','Elige una magnitud o desliza hacia un lado.',
 pic(0)+head('VÉLOCE®','SÉRIE 02  /  GT')+takes([['3.2','s','0 – 100 KM/H'],['318','km/h','VELOCIDAD PUNTA'],['591','cv','POTENCIA MÁXIMA']],([n,u,l])=>`<article><small>${l}</small><h2>${n}<em>${u}</em></h2></article>`)+'<i class="flash"></i>'+options('Salida|Velocidad|Motor'),
 `.photo{animation:road var(--loop)}.photo:after{position:absolute;inset:0;content:"";background:linear-gradient(90deg,#120400bb,transparent 70%),linear-gradient(0deg,#170300c9,transparent 36%)}
 .plate article{position:absolute;left:26px;top:111px;overflow:hidden}.plate small{letter-spacing:.19em}.plate h2{font-size:117px;font-weight:600;animation:rpm var(--loop);animation-delay:var(--t)}em{font:italic 28px Georgia;letter-spacing:-.03em;margin-left:10px}.flash{position:absolute;top:226px;width:70%;height:2px;background:linear-gradient(90deg,transparent,var(--ink),#fff);animation:beam 3s var(--ease) infinite}
 @keyframes rpm{0%,23%,100%{transform:none}33%,58%{transform:translateY(-120%)}60%,91%{transform:translateY(110%)}}
 @keyframes beam{0%,48%{transform:translateX(-110%)}100%{transform:translateX(160%)}}
 @keyframes road{0%,100%{transform:none}31%,50%{transform:scale(1.17) translateX(-6%)}68%,84%{transform:scale(1.05) translateX(2%)}}
 .piece[data-active="1"] .photo{transform:scale(1.17) translateX(-6%)}.piece[data-active="2"] .photo{transform:scale(1.05) translateX(2%)}.piece[data-active] .flash{display:none}`);

 create('brisa33','Arquitectura en tres planos','websites',a,'#f2f0e9','#5eaaa2','hotel interiorismo Mediterráneo recorte galería resort villa',
 'Abre una ventana a la piscina y alterna entre la panorámica de la casa, su patio y el plano del agua.',
 'Trabaja sobre una fotografía de alta resolución con tres centros de interés.~Asigna a cada ventana una proporción y un punto de recorte distintos.~Anima el marco y mantén fija la navegación del proyecto.',
 'Un estudio presenta una casa con una sola fotografía y tres lecturas de su emplazamiento.','Selecciona una de las tres vistas de la casa.',
 head('Casa Sora','MALLORCA   /   39° N')+takes([['La bahía','01','Vista general'],['El patio','02','Luz de mediodía'],['El agua','03','Línea de costa']],([t,n,d],i)=>`<figure>${pic(1,[445,770,920][i])}</figure><article><small>${n} / 03</small><h2>${t}</h2><p>${d}</p></article>`)+options('Casa|Patio|Piscina'),
 `.piece{color:#24241e}.plate figure{position:absolute;inset:63px 0 0 236px;overflow:hidden;border-radius:145px 0 0;animation:patio var(--loop);animation-delay:var(--t)}.p1 .photo{transform:translateX(-115px);right:-230px}.p2 .photo{transform:translate(145px,-114px);left:-290px;bottom:-228px}.photo:before{animation:none}.plate article{position:absolute;top:137px;left:24px}.plate h2{font:italic 54px/1.15 Georgia;letter-spacing:-.065em;margin:7px 0 12px}.plate p{font-size:16px}.piece .switch{left:9px;gap:0}.switch button{padding:0 9px}
 @keyframes patio{0%,25%,100%{clip-path:inset(0);transform:none}33%,55%{clip-path:inset(0 0 0 100%)}60%,91%{clip-path:inset(0 100% 0 0);transform:scale(1.08)}}`);

 create('onda33','Escucha por frecuencias','cta',b,'#8f090a','#ffb492','audio cascos auriculares ecualizador compra espectro tienda',
 'Coordina un ecualizador visual con tres perfiles de escucha y mantén el precio en una posición estable.',
 'Centra el producto y deja aire a ambos lados del arco.~Dibuja las barras con un punto de apoyo común y desfasa su escala.~Cambia el perfil con botones que también funcionen con teclado.',
 'Una tienda de audio explica qué cambia entre tres ajustes sin reproducir sonido.','Elige un perfil para ver su curva. La demo es silenciosa.',
 pic(0)+head('S O N A','X2   /   249 €')+'<div class="eq">'+Array.from({length:37},(_,i)=>`<i style="--h:${Math.round(8+39*Math.abs(Math.cos(i*.3))*Math.abs(Math.sin(i*.85)))}px;--d:-${i*73}ms"></i>`).join('')+'</div>'+takes(['Graves','Estudio','Vocal'],t=>`<h2>${t}</h2>`)+options('Bajo|Plano|Voz'),
 `.photo{animation:glide33 var(--loop)}.photo:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#3a0102dc,transparent 55%)}.plate h2{position:absolute;bottom:67px;left:20px;font-size:95px;color:#fff3e8}.eq{position:absolute;bottom:32px;right:24px;display:flex;align-items:center;gap:3px;height:36px}.eq i{height:var(--h);width:3px;background:var(--ink);border-radius:8px;animation:meter .92s ease-in-out var(--d) alternate infinite}
 @keyframes meter{from{transform:scaleY(.15)}to{transform:scaleY(1.35)}}.piece[data-active="0"] .eq i:nth-child(n+12),.piece[data-active="1"] .eq i,.piece[data-active="2"] .eq i:nth-child(-n+25){transform:scaleY(.33)}`);

 create('corte33','Moda en tres franjas','templates',a,'#172335','#d1f23c','corte diagonal lookbook campaña editorial moda ropa',
 'Revela el retrato por franjas desplazadas y alinea los titulares de campaña a los bordes de la composición.',
 'Distribuye la misma fotografía en tres bandas coincidentes.~Retrasa la entrada lateral de la banda central y reúne las siluetas sin saltos.~Ajusta la posición de la palabra a la parte libre de cada toma.',
 'Un lookbook alterna el detalle de la prenda y el retrato de campaña.','Cambia la toma desde los números del borde inferior.',
 head('AXIS®','COLECCIÓN 05')+takes(['MOVE','FREE','WIND'],(t,i)=>[0,1,2].map(j=>`<figure class="cut${j}">${pic(2,[604,826,690][i])}</figure>`).join('')+`<h2>${t}</h2>`)+options('01|02|03'),
 `figure{position:absolute;inset:0;clip-path:inset(0 0 67%);animation:slice var(--loop);animation-delay:var(--t)}.cut1{clip-path:inset(32.7% 0 32.7%);--off:-160px}.cut2{clip-path:inset(67% 0 0)}.plate h2{position:absolute;bottom:58px;left:13px;font-size:128px;font-weight:900;font-style:italic;letter-spacing:-.09em;color:white}.p1 h2{left:auto;right:33px;color:var(--ink)}.piece .switch{left:auto;right:17px}.switch{background:#0a1309aa;border-radius:24px;padding:1px}
 @keyframes slice{0%,24%,100%{transform:none}34%,90%{transform:translateX(var(--off,110px))}}`);

 create('esencia33','Fragancia por notas','cta',a,'#081409','#d8f581','perfume recarga carrito dosis producto CTA precio',
 'Separa las notas de una fragancia de la elección de tamaño y actualiza el precio dentro del botón de compra.',
 'Reserva el lado iluminado para el envase y el margen oscuro para la descripción.~Asocia cada capacidad al precio correspondiente y mueve la cifra dentro de una máscara.~Conserva el volumen seleccionado y deja el botón en el mismo lugar.',
 'Una perfumería permite comparar el formato de viaje, el normal y la recarga.','Elige la capacidad para comparar el precio de cada presentación.',
 pic(3)+head('V E R T','Nº 04')+'<article><small>EAU DE PARFUM</small><h2>Néroli</h2><p>Azahar, cedro y bergamota</p></article>'+takes([['Viaje','38'],['Clásico','86'],['Recarga','124']],([l,n])=>`<strong>${l}<span>${n} €   ↗</span></strong>`)+options('15 ml|50 ml|100 ml'),
 `.photo{animation:glide33 var(--loop)}.photo:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#061609b5,transparent 67%)}article{position:absolute;top:95px;left:25px}article h2{font:italic 87px/1.03 Georgia;letter-spacing:-.069em;margin-bottom:8px}article p{font-size:16px}.piece .switch{bottom:82px}.plate strong{position:absolute;display:flex;justify-content:space-between;align-items:center;inset:auto auto 21px 25px;width:234px;padding:16px 21px;background:var(--ink);color:#132308;border-radius:28px;overflow:hidden;font-weight:500}.plate span{animation:price33 var(--loop);animation-delay:var(--t);white-space:pre}@keyframes price33{0%,24%,100%{transform:none}33%,90%{transform:translateY(-45px)}}`);

 create('eco33','Cartel para compartir','og-images',b,'#0014ae','#a9d9ff','open graph og imagen social recorte móvil tarjeta editorial share',
 'Previsualiza cómo se recorta una tarjeta social en tres proporciones y conserva el nombre dentro del área segura.',
 'Ancla el nombre al centro de la ilustración y limita el ancho del titular.~Recorta el marco desde ambos extremos manteniendo fija la imagen.~Comprueba las tres proporciones antes de exportar una portada estática.',
 'Una conferencia revisa cómo se verá la invitación en redes, mensajería y vistas verticales.','Compara la versión apaisada, cuadrada y vertical.',
 '<figure>'+pic(3)+'<h2>Écho</h2><small>DIGITAL ART FESTIVAL</small></figure>'+options('1.91∶1|1∶1|4∶5')+'<small class="year">PARÍS • 2027</small>',
 `.piece{background:#0d0e14}figure{position:absolute;inset:8px 34px 74px;display:grid;place-items:center;animation:crop33 var(--loop);clip-path:inset(0 round 11px)}figure h2{z-index:1;font:italic 96px/1 Georgia;text-shadow:0 2px 8px #00159967}figure small{position:absolute;bottom:19px;left:0;right:0;text-align:center}.year{position:absolute;bottom:29px;right:36px}.switch{margin-left:12px}.photo{animation:glide33 var(--loop)}
 @keyframes crop33{0%,24%,100%{clip-path:inset(0 round 11px)}33%,58%{clip-path:inset(0 127px round 11px)}67%,91%{clip-path:inset(0 155px round 11px)}}.piece[data-active="1"] figure{clip-path:inset(0 127px round 11px)}.piece[data-active="2"] figure{clip-path:inset(0 155px round 11px)}`);

 create('duna33','Ruta del sol','screenshots',b,'#471d0a','#ffdc86','app viajes itinerario senderismo hora solar ruta perfil montaña',
 'Mueve un indicador por el perfil de las dunas y vincula cada parada con la hora y la distancia recorrida.',
 'Superpón una línea de recorrido con tres posiciones sobre la fotografía.~Asocia cada vértice a una hora y un kilometraje de la excursión.~Anima el marcador entre paradas y fija la seleccionada al tocar la ruta.',
 'Una guía de senderismo muestra los dos miradores y la vuelta al campamento antes de iniciar la caminata.','Toca una hora para localizar la parada en el paisaje.',
 pic(1)+head('Merzouga','RUTA 08   /   6,2 KM')+'<svg width="600" height="360" viewBox="0 0 600 360"><path d="M-5 150L103 168L314 137L513 195L610 183" fill="none" stroke="white" stroke-width="1.5" stroke-dasharray="4 5"/></svg><i class="pin"></i>'+takes([['Oasis','0,0'],['Cresta','3,4'],['Refugio','6,2']],([l,d])=>`<h2>${l} <small>${d} KM</small></h2>`)+options('16:00|17:20|18:40'),
 `.photo:after{content:"";position:absolute;inset:0;background:linear-gradient(#3b0d0550,transparent 25%,#33080499)}svg,.pin{position:absolute;top:0;left:0}.pin{width:14px;height:14px;border-radius:50%;background:var(--ink);box-shadow:0 0 0 9px #fffffe4d;transform:translate(96px,161px);animation:sun33 var(--loop)}.plate h2{position:absolute;top:219px;left:24px;font-size:66px}.piece .switch{width:555px;justify-content:space-between}
 @keyframes sun33{0%,24%,100%{transform:translate(96px,161px)}33%,58%,95%{transform:translate(307px,130px)}67%,90%{transform:translate(506px,188px)}}.piece[data-active="1"] .pin{transform:translate(307px,130px)}.piece[data-active="2"] .pin{transform:translate(506px,188px)}`);

 create('pliego33','Ficha de mobiliario plegable','resources',b,'#e6dfd3','#a13421','especificaciones mueble detalle catálogo acordeón industrial',
 'Comprime la imagen principal para desplegar las medidas del mueble y un detalle ampliado del acabado.',
 'Apoya la silla sobre su propia sombra y alinea el panel a la derecha.~Abre la ficha mediante un recorte lateral, acercando el material de forma progresiva.~Mantén el control de vistas en una zona fija bajo la imagen.',
 'Un fabricante reúne especificaciones, diseño y material en una ficha de producto compacta.','Selecciona forma, escala o material en la ficha de la silla.',
 '<figure>'+pic(2)+'</figure>'+head('RIB / 06','OBJETOS')+takes([['Silla','Serie limitada'],['76 cm','Altura total'],['Acero','Pulido a mano']],([t,d])=>`<article><small>${d}</small><h2>${t}</h2></article>`)+options('Forma|Escala|Material'),
 `.piece{color:#171410}figure{position:absolute;inset:0;animation:fold33 var(--loop)}.plate article{position:absolute;right:19px;top:222px;text-align:right;background:#f9f7eee8;padding:12px 15px;border-radius:10px}.plate h2{font-size:57px;margin-top:7px}.piece .switch{background:#f9f7eeec;border-radius:33px;padding:0 3px}
 @keyframes fold33{0%,23%,100%{transform:none}33%,56%{transform:translateX(-205px)}67%,90%{transform:translateX(-236px) scale(1.46);clip-path:inset(0 7% 0 0)}}
 .piece[data-active="1"] figure{transform:translateX(-205px)}.piece[data-active="2"] figure{transform:translateX(-236px) scale(1.46);clip-path:inset(0 7% 0 0)}`);


 create('sello33','Símbolo de estudio en expansión','logos',null,'#e1e552','#1b201b','identidad marca diseño logo vector radial sello símbolo',
 'Convierte una estrella compacta en un diafragma y una roseta desplazando los radios de un mismo símbolo.',
 'Distribuye doce trazos con un origen de giro compartido.~Anima el ángulo local de cada trazo sin mover el centro del conjunto.~Ajusta la separación negativa para que se distinga a tamaño pequeño.',
 'Un estudio de diseño adapta su símbolo para créditos de vídeo, avatar y firma impresa.','Cambia el símbolo desde las tres muestras.',
 head('Factor®','MARCA EN MOVIMIENTO')+'<figure>'+Array.from({length:12},(_,i)=>`<i style="--r:${30*i}deg"></i>`).join('')+'</figure>'+takes(['Radial','Órbita','Flor'],t=>`<h2>${t}</h2>`)+options('01|02|03'),
 `.piece{color:#151813}.piece h2{position:absolute;left:18px;bottom:75px;font-size:63px}figure{position:absolute;top:181px;left:414px;animation:turn33 18s linear infinite}figure i{position:absolute;transform:rotate(var(--r));transform-origin:0 0}figure i:before{display:block;content:"";width:119px;height:29px;background:currentColor;border-radius:100px;transform-origin:0 50%;transform:translate(8px,-50%);animation:pupil33 var(--loop)}
 @keyframes turn33{to{transform:rotate(360deg)}}
 @keyframes pupil33{0%,24%,100%{transform:translate(8px,-50%)}33%,58%{transform:translate(93px,-50%) rotate(105deg) scale(.83,1.15)}67%,91%{transform:translate(32px,-50%) rotate(40deg) scale(.92,1.48)}}
 .piece[data-active="1"] figure i:before{transform:translate(93px,-50%) rotate(105deg) scale(.83,1.15)}.piece[data-active="2"] figure i:before{transform:translate(32px,-50%) rotate(40deg) scale(.92,1.48)}`);

 create('prisma33','Icono de vidrio en relieve','icons',null,'#101019','#e0bdff','icono aplicación capas vidrio cristal 3D relieve blur',
 'Desmonta la carcasa de un icono para ver cómo se combinan la base, el reflejo y el glifo grabado.',
 'Alinea los tres planos del icono con una única perspectiva.~Distribuye las caras en profundidad con una distancia que deje visible cada borde.~Reúne las capas y conserva una silueta clara también sobre un fondo oscuro.',
 'Una guía de marca explica la construcción de un icono de edición de color.','Prueba la vista frontal, el despiece y el ángulo lateral.',
 head('Luma','DESPIECE   /   iOS')+'<figure><i></i><i></i><i><svg width="112" height="112" viewBox="0 0 100 100"><path fill="#fff" fill-rule="evenodd" d="M49 3C71 3 92 25 92 49C92 75 72 95 49 95C23 95 7 74 7 50C7 25 26 3 49 3ZM29 74C49 75 68 56 69 23C50 22 30 44 29 74Z"/></svg></i></figure>'+options('Frente|Capas|Perfil'),
 `.piece{perspective:910px;background:radial-gradient(ellipse at 54% 55%,#312352,#101019 67%)}figure{position:absolute;left:213px;top:80px;width:174px;height:174px;transform-style:preserve-3d;animation:perspective33 var(--loop)}
 figure i{display:grid;place-items:center;position:absolute;inset:0;border-radius:41px;box-shadow:inset 0 2px 5px #fff9,inset 0 -4px 7px #760fa8aa,0 10px 35px #180e4e44;background:linear-gradient(135deg,#854dfd,#3011c2 68%,#9846e9);animation:depth33 var(--loop);transform:translateZ(var(--z));--z:-5px;--end:-121px}
 figure i:nth-child(2){--z:0px;--end:0px;background:radial-gradient(at 80% 90%,#0ad7ff,#c363ed99 45%,#ffc1ff22 78%)}figure i:last-child{--z:5px;--end:121px;background:linear-gradient(150deg,#ffffff99,transparent 44%,#f49eff33)}
 @keyframes depth33{0%,21%,68%,100%{transform:translateZ(var(--z))}34%,55%{transform:translateZ(var(--end))}}
 @keyframes perspective33{0%,20%,100%{transform:none}33%,58%{transform:rotateX(-19deg) rotateY(-51deg) rotateZ(6deg)}68%,87%{transform:rotateY(55deg) rotateX(17deg)}}
 .piece[data-active="1"] figure{transform:rotateX(-19deg) rotateY(-51deg) rotateZ(6deg)}.piece[data-active="1"] figure i{transform:translateZ(var(--end))}.piece[data-active="2"] figure{transform:rotateY(55deg) rotateX(17deg)}`);

 create('cierre33','Despedida a todo el ancho','footer',null,'#ff572f','#fff','contacto pie tipografía cinética créditos estudio footer enlaces',
 'Convierte el pie en una invitación que cambia de verbo, destinatario y dirección de contacto sin mover los enlaces.',
 'Separa el rótulo gigante del cierre legal y de la zona interactiva.~Escalona las letras en vertical con una máscara ajustada a su altura.~Asocia cada departamento a una dirección para que el visitante sepa a quién escribe.',
 'Una agencia ofrece tres vías de contacto al terminar la lectura del portafolio.','Selecciona un equipo para ver su contacto de muestra.',
 head('FORMA®','MADRID   /   40°25′ N')+takes([['Hablemos','hola'],['Colabora','equipo'],['Escríbenos','prensa']],([t,v])=>`<h2 style="font-size:${t.length>9?118:128}px">${[...t].map((l,i)=>`<i style="--i:${i}">${l}</i>`).join('')}</h2><p>${v}@forma.example  ↗</p>`)+options('Proyectos|Empleo|Prensa'),
 `.piece{color:#210e08}.plate h2{position:absolute;inset:94px 18px auto;overflow:hidden;padding-bottom:10px;letter-spacing:-.093em;font-weight:600}.plate h2 i{display:inline-block;animation:letter33 var(--loop);animation-delay:calc(var(--t) + var(--i)*.04s)}.plate p{position:absolute;left:24px;top:225px;font-size:24px}.line{padding-bottom:15px;border-bottom:1px solid #210e0866}
 @keyframes letter33{0%,22%,100%{transform:none}32%,52%{transform:translateY(-115%)}58%,91%{transform:translateY(115%)}}`);

 create('tinta33','Prueba de tipos en vivo','tools',null,'#f5f1e8','#de4e29','tipografía herramienta serif contraste tracking espécimen',
 'Superpone las guías de altura y compara cómo cambian el ritmo y el espacio interior al alternar tres cortes de letra.',
 'Traza una línea base y una de altura de mayúsculas sobre el área de muestra.~Monta los cortes en la misma caja y revela cada uno con un barrido de izquierda a derecha.~Nombra la familia y el peso usados en cada estado.',
 'Un estudio compara el carácter de un titular antes de preparar un sistema tipográfico.','Pulsa una familia para cambiar el espécimen.',
 head('Forma de letra','Aa   /   PRUEBA')+'<i class="guides"></i>'+takes([['Georgia','Regular'],['Arial','Bold'],['Georgia','Italic']],([n,s])=>`<h2>Arena</h2><small>${n} • ${s}</small>`)+'<i class="rule"></i>'+options('Serif|Sans|Cursiva'),
 `.piece{color:#151513}.guides{position:absolute;inset:105px 22px 127px;border-block:1px solid #ec643c88}.plate h2{position:absolute;left:27px;top:67px;letter-spacing:-.08em;font:normal 184px/1 Georgia;letter-spacing:-.079em;animation:spec33 var(--loop);animation-delay:var(--t)}.plate.p1 h2{font:bold 176px/1 Arial;letter-spacing:-.095em;top:79px}.plate.p2 h2{font-style:italic}.plate small{position:absolute;right:26px;bottom:31px}.rule{position:absolute;top:75px;left:16px;width:2px;height:191px;background:var(--ink);animation:rule33 3s var(--ease) infinite}
 @keyframes spec33{0%,24%,100%{clip-path:inset(0)}33%,54%{clip-path:inset(0 0 0 100%)}64%,91%{clip-path:inset(0 100% 0 0)}}
 @keyframes rule33{0%,72%{transform:translateX(0)}99%{opacity:1;transform:translateX(543px)}100%{transform:translateX(543px);opacity:0}}`);

 create('tirada33','Presupuesto de imprenta','deals',null,'#181927','#c4ef4b','precio escalonado ofertas volumen tarifa editorial tirada',
 'Compara el coste por ejemplar y el importe total de tres tiradas mientras se apilan las portadas en perspectiva.',
 'Coloca las cubiertas sobre el mismo plano con un desfase vertical constante.~Escala la pila según el volumen y muestra a la vez el coste por unidad y el total.~Vincula cada precio a una tirada fija y señala que los importes son ilustrativos.',
 'Un taller editorial muestra cómo varía el precio unitario en función del volumen de impresión.','Elige una tirada de ejemplo. Los importes son ficticios.',
 head('Papel & Tinta','SIMULACIÓN  /  A5')+'<figure>'+Array.from({length:9},(_,i)=>`<i style="--j:${i}">${i===8?'Forma<br>Libre':''}</i>`).join('')+'</figure>'+takes([['9,50','475'],['7,00','700'],['5,20','1.300']],([n,t])=>`<article><small>POR EJEMPLAR</small><h2>${n} €</h2><p>Total &nbsp; ${t} €</p></article>`)+options('50 uds.|100 uds.|250 uds.'),
 `.piece{perspective:1000px}figure{position:absolute;width:179px;height:240px;transform:rotateX(53deg) rotateZ(-31deg);transform-style:preserve-3d;top:90px;right:90px}figure i{display:block;position:absolute;inset:0;border:1px solid #283125;box-shadow:0 4px #eae8df,0 6px #212416;background:var(--ink);transform:translateZ(calc(var(--j)*5px));animation:pile33 var(--loop);font:700 58px/.86 Arial;letter-spacing:-.085em;color:#25251c;padding:16px 6px}figure i:last-child:after{content:"ED. 06    /    2027";position:absolute;left:11px;bottom:22px;font:13px monospace;letter-spacing:0}article{position:absolute;top:115px;left:24px}.plate h2{font-size:84px;margin:9px 0 16px;color:var(--ink)}
 @keyframes pile33{0%,23%,100%{transform:translateZ(calc(var(--j)*5px))}33%,57%{transform:translateZ(calc(var(--j)*10px))}67%,90%{transform:translateZ(calc(var(--j)*16px))}}.piece[data-active="1"] figure i{transform:translateZ(calc(var(--j)*10px))}.piece[data-active="2"] figure i{transform:translateZ(calc(var(--j)*16px))}`);

 create('archivo33','Índice de reportajes con lupa','posts',b,'#efebe5','#ff5834','editorial posts revista reportajes imágenes recorte índice hover',
 'Relaciona cada titular con un recorte circular que se amplía hasta ocupar la columna fotográfica del índice.',
 'Dispón las filas sobre una escala tipográfica común y deja libre una columna a la izquierda.~Haz que la imagen correspondiente crezca desde el centro de cada fila.~Conserva el título activo subrayado para que el efecto funcione también al tocar.',
 'Una revista de cultura presenta reportajes de viaje, música y diseño de interiores.','Selecciona un titular o desliza sobre la imagen.',
 head('Índice.','CUADERNO 06')+takes([1,0,2],(p,i)=>`<figure style="--y:${[18,51,81][i]}%">${pic(p,448)}</figure>`)+options('Cruzar el Sáhara|La forma del sonido|Diseñar el descanso'),
 `.piece{color:#221f1b}figure{position:absolute;inset:62px auto 21px 19px;width:232px;overflow:hidden;animation:lupa33 var(--loop);animation-delay:var(--t)}.piece .switch{inset:62px 20px 21px auto;flex-direction:column;width:304px;gap:0}.switch button{flex:auto;min-height:87px;text-align:left;font-size:28px;letter-spacing:-.05em;border-top:1px solid #241e1833;padding:0}.switch button:before{inset:auto 0 -1px;height:3px;border:none;border-radius:0;background:var(--ink)}.switch button:hover{color:#b3411e}.photo{animation:glide33 var(--loop)}
 @keyframes lupa33{0%,23%,100%{clip-path:circle(122% at 50% var(--y))}33%,91%{clip-path:circle(0 at 50% var(--y))}}`);
}
