'use strict';
// Plantillas originales. Cada fotograma mide 600 × 360 y usa una única lámina local.
{
 const base=`.piece{width:600px;height:360px;overflow:hidden;isolation:isolate;color:var(--text,#fff);font:500 18px/1.15 Arial,sans-serif;letter-spacing:-.035em;--ease:cubic-bezier(.65,.02,.2,1);--loop:9s var(--ease) infinite}
 .piece :is(h2,h3,p,figure,blockquote){margin:0}.piece h2,.piece h3{letter-spacing:-.068em;line-height:.95}.piece small{font:12px/1.3 ui-monospace,monospace;letter-spacing:.04em}
 .piece button{font:inherit;letter-spacing:inherit;cursor:pointer;color:inherit;padding:0;border:none;background:none}
 .piece button:focus-visible{outline:3px solid currentColor;outline-offset:2px}
 .cut{position:absolute;overflow:hidden;inset:0}.cut:before{content:"";position:absolute;top:50%;left:50%;background:var(--image) var(--x) var(--y)/303% 303%;width:var(--width);height:calc(var(--width) * .666667);transform:translate(-50%,-50%)}
 .take{position:absolute;opacity:0;animation:show31 var(--loop);animation-delay:var(--offset)}
 .s0{--offset:-.09s}.s1{--offset:-6.09s}.s2{--offset:-3.09s}
 .take>:where(article,aside,.quoteTotal,.land,.tideTarget,.routeStats,h2){animation:words31 var(--loop);animation-delay:var(--offset)}
 @keyframes words31{0%,24%,100%{opacity:1}28.65%,95.4%{opacity:0}}
 .piece[data-active] *,.piece[data-active] *:before,.piece[data-active] *:after{animation:none!important}
 .piece[data-active="0"] .take.s0,.piece[data-active="1"] .take.s1,.piece[data-active="2"] .take.s2{opacity:1}
 @keyframes show31{0%,24%,100%{opacity:1}33.333%,90.667%{opacity:0}}
 .piece .mast{position:absolute;inset:21px 25px auto;display:flex;justify-content:space-between;align-items:center;z-index:5}
 .piece .mast b{font-size:21px;letter-spacing:-.055em}.piece .mast small{font-size:12px}
 .piece .choices{display:flex;position:absolute;z-index:6;gap:7px}.choices button{position:relative;min-width:44px;min-height:42px;display:grid;place-items:center;font-size:16px}
 .choices button:before{content:"";position:absolute;inset:0;opacity:0;border:1.6px solid;border-radius:50%;animation:show31 var(--loop);animation-delay:var(--offset)}
 .piece[data-active] .choices button:before{animation:none}.choices button[aria-pressed=true]:before{opacity:1}
 `;
 const pic=(n,w)=>`<i aria-hidden="true" class="cut" style="--x:${[.4,50,99.6][n%3]}%;--y:${[.4,50,99.6][Math.floor(n/3)]}%;--width:${w}px"></i>`;
 const tabs=(labels)=>'<div class="choices">'+labels.map((s,i)=>`<button class="s${i}" data-choice="${i}">${s}</button>`).join('')+'</div>';
 const mast=(logo,kicker)=>`<header class="mast"><b>${logo}</b><small>${kicker}</small></header>`;
 const cycle=(rows,fn)=>rows.map((row,i)=>`<div class="take s${i}">${fn(row,i)}</div>`).join('');
 function add(section,title,ink,background,asset,terms,goal,steps,example,tip,markup,styles){
  const spec=atlas31.temas[section],id=spec.demo;
  cssMotion(id,'section',title,ink,terms+' estilos '+spec.name,goal,steps,example,background,'<div class="piece">'+markup+'</div>',base+styles,'0%,100%{opacity:1}',9);
  webFx[id].pack='secciones31';if(asset)webFx[id].asset=asset+'.webp';
  const origin=atlas31.casos.find(r=>spec.origen?r[4]===spec.origen:r[1]===section);
  sources[id]=[atlas31.fuentes[origin[5]]+' · '+origin[0],origin[4]];methods[id].ref=id;scenes[id].tip=tip;
 }

 add('hero','Portada con horizonte móvil','#f5c560','#14232d','proyectos','paisaje ruta viaje campaña portada cine máscara cortina',
 'Presenta tres destinos con una línea que atraviesa el paisaje y cambia a la vez la foto, el título y las coordenadas.',
 'Encuadra los destinos en una misma ventana panorámica.~Desplaza el recorte desde la línea de horizonte y acerca apenas cada fotografía.~Sincroniza los nombres con la posición del paisaje y conserva el selector fuera de la máscara.',
 'Una revista cambia de región sin perder el acceso al resto de las rutas.','Elige un paisaje con los tres números del borde inferior.',
 cycle([[5,'Marea','Océano Pacífico'],[8,'Duna','Desierto de Atacama'],[0,'Niebla','Cordillera de los Andes']],([n,h,t])=>`<figure>${pic(n,620)}</figure><div class="land"><small>${t.toUpperCase()}</small><h2>${h}</h2></div>`)+mast('Linde®','DIARIOS DE VIAJE')+tabs(['01','02','03'])+'<div class="line"></div>',
 `.take,.take figure{inset:0;position:absolute}.take figure{animation:drift31 var(--loop);animation-delay:var(--offset);transform-origin:65% 40%}
 figure:after{content:"";position:absolute;inset:0;background:linear-gradient(#060a124d,transparent 33%,#0209139c)}
 .land{position:absolute;left:21px;bottom:36px;animation:land31 var(--loop);animation-delay:var(--offset)}
 .land small{margin-left:8px}.land h2{font:italic 117px/.99 Georgia,serif;letter-spacing:-.084em}
 .choices{right:22px;bottom:22px}.line{position:absolute;left:28px;right:188px;bottom:25px;height:1px;background:#fff6}
 .line:before{content:"";display:block;width:100%;height:100%;background:#fff;transform-origin:left;animation:sweep31 3s linear infinite}
 @keyframes sweep31{from{transform:scaleX(0)}}@keyframes drift31{0%,100%{transform:scale(1)}33%{transform:scale(1.09)}90%{transform:scale(1.01)}}
 @keyframes land31{0%,24%,100%{clip-path:inset(0 -12% -15% 0);transform:none}33%,66%{clip-path:inset(100% -12% 0 0);transform:translateY(12px)}90%{clip-path:inset(0 -12% 100% 0);transform:translateY(-15px)}}`);

 add('producto','Despiece con puntos de enfoque','#deff71','#0a100e','revista11','tienda catálogo detalle auriculares zoom marcador hotspot',
 'Acerca tres zonas de un producto y conecta cada detalle con su explicación mediante un marcador.',
 'Fija el centro de cada detalle en porcentajes de la foto.~Usa el centro como origen de la ampliación y coloca el punto en una capa independiente.~Muestra una sola característica por vez y permite elegir las otras sin arrastrar.',
 'Una tienda explica cómo se ajustan los auriculares antes de que el cliente los pruebe.','Toca los números para fijar el detalle del producto.',
 mast('overtone','SERIE A   /   MODELO 02')+cycle([['01','Diadema','Acero flexible','Reparte la presión al ajustar la altura.',51,28],['02','Almohadilla','Espuma de memoria','Se adapta al contorno de la oreja.',39,71],['03','Carcasa','Aluminio cepillado','Protege el transductor sin añadir volumen.',74,68]],([id,title,tag,txt,x,y])=>`<figure style="--a:${x}%;--b:${y}%"><div class="zoom">${pic(0,546)}</div><i class="lens">${id}</i></figure><aside><small>${tag}</small><h2>${title}</h2><p>${txt}</p></aside>`)+tabs(['01','02','03']),
 `.take{inset:0}.take figure{position:absolute;inset:0 260px 0 0;overflow:hidden}.zoom{position:absolute;inset:0;transform-origin:var(--a) var(--b);transform:scale(1.19);animation:zoom31 var(--loop);animation-delay:var(--offset)}
 .zoom .cut:before{left:23%}.lens{position:absolute;left:var(--a);top:var(--b);width:36px;height:36px;display:grid;place-items:center;transform:translate(-50%,-50%);background:var(--ink);color:#151810;border-radius:50%;font:14px monospace;box-shadow:0 0 0 7px #ffffff30,0 0 0 8px #ffffff70}
 .take aside{position:absolute;left:363px;right:16px;top:112px}.take aside small{color:var(--ink);font-size:13px}.take h2{font-size:34px;margin:10px 0 12px}.take p{font-size:18px;color:#c0c8bf;line-height:1.3}.choices{left:362px;bottom:27px}.choices button:before{border-color:var(--ink)}
 @keyframes zoom31{0%,100%{transform:scale(1.07)}25%,39%{transform:scale(1.22)}80%{transform:scale(1)}}`);

 add('nav','Menú de proyectos por pestañas','#dde476','#eae7df','estampas11','estudio menú carpetas tabs índice archivo diseño industrial',
 'Despliega la ficha de cada departamento sobre la anterior, con una pestaña que siempre queda accesible.',
 'Ordena las pestañas por su destino y dales un ancho estable.~Sitúa la fotografía y la descripción en una carpeta con el mismo borde superior.~Al activar una pestaña, eleva su color y abre el contenido sin mover las otras opciones.',
 'Un estudio muestra tres disciplinas antes de entrar al detalle de sus encargos.','Selecciona el nombre de una disciplina para abrir su carpeta.',
 mast('Mesa de trabajo','TALLER NORTE   /   PROYECTOS')+tabs(['Objeto','Espacio','Oficio'])+
 cycle([[1,'Forma','Diseño industrial','Mecanismos y metal'],[0,'Habitar','Interiorismo','Luz y materiales'],[4,'Gesto','Cerámica','Estudios en terracota']],([p,name,area,txt])=>`<article><small>${area.toUpperCase()}</small><h2>${name}</h2><p>${txt}</p><figure>${pic(p,305)}</figure></article>`),
 `.piece{--text:#24241e}.choices{top:71px;left:23px;right:23px;gap:3px}.choices button{flex:1;background:#d5d2c9;border-radius:14px 14px 0 0;min-height:45px;font-size:19px}.choices button:before{background:#24241e;position:absolute;border:0;border-radius:inherit;mix-blend-mode:darken;z-index:0}
 .choices button{isolation:isolate}.choices button:before{z-index:-1;background:var(--ink);mix-blend-mode:normal}
 .take{inset:116px 23px 22px}.take article{position:absolute;inset:0;padding:26px 22px;border-radius:0 0 16px 16px;background:var(--ink);animation:folder31 var(--loop);animation-delay:var(--offset);transform-origin:center top}
 .take figure{position:absolute;right:14px;top:14px;width:267px;height:194px;border-radius:8px;overflow:hidden}
 .take h2{font:normal 73px/1 Georgia;letter-spacing:-.077em;margin:33px 0 19px}.take p{font-size:17px}
 @keyframes folder31{0%,26%,100%{transform:none}34%,88%{transform:perspective(800px) rotateX(-13deg) translateY(16px)}}`);

 add('galeria','Tríptico de una colección','#fff6dc','#191816','archivo211','galería portfolio dirección de arte tríptico fotografía díptico escalonado',
 'Convierte cada cambio de serie fotográfica en un relevo de tres paneles que se abren a distinto ritmo.',
 'Recorta cada serie en tres ventanas verticales con bordes compartidos.~Desplaza los paneles de las orillas en sentido contrario al central.~Deja visible la lista de series mientras cambia la composición.',
 'Un estudio de dirección de arte presenta campañas de moda, materiales y color sin montar otro carrusel.','Elige una serie al pie para ver sus tres fotografías.',
 mast('Materia','SELECCIÓN DE OBRA   /   ESTUDIO 8')+
 cycle([[2,0,1],[5,4,3],[6,7,8]],(photos)=>photos.map((p,i)=>`<figure class="frame${i}">${pic(p,328)}</figure>`).join(''))+
 tabs(['Movimiento','Materia','Pigmento']),
 `.take{inset:60px 19px 82px;display:grid;grid-template-columns:1fr 1.44fr 1fr;gap:5px}
 figure{position:relative;overflow:hidden;animation:slide31 var(--loop);animation-delay:var(--offset);border-radius:3px}
 .frame1{animation-name:opposite31}.frame2{animation-delay:calc(var(--offset) + 90ms)}
 .choices{left:20px;right:20px;bottom:15px;gap:15px}.choices button{flex:1;display:flex;justify-content:flex-start;font-size:18px;min-height:49px;border-top:1px solid #ffffff50}
 .choices button:before{border:0;border-radius:0;border-top:2px solid var(--ink);inset:-1px 0 0}
 @keyframes slide31{0%,24%,100%{clip-path:inset(0);transform:none}33%{clip-path:inset(85% 0 0);transform:translateY(16px)}82%,91%{clip-path:inset(0 0 90%);transform:translateY(-12px)}}
 @keyframes opposite31{0%,24%,100%{clip-path:inset(0);transform:none}33%{clip-path:inset(0 0 92%);transform:translateY(-15px)}82%,91%{clip-path:inset(90% 0 0);transform:translateY(14px)}}`);

 add('scroll','Travesía por estaciones','#e9ff71','#161d22','archivo011','scroll historia visual recorrido capítulos reportaje mapa ruta viaje gsap',
 'Guía una crónica de tres etapas con una ruta fija y una fotografía que sube al pasar de capítulo.',
 'Separa la ruta, los textos y el paisaje en capas independientes.~Usa un único progreso para desplazar el punto y abrir el siguiente encuadre.~En un montaje con ScrollTrigger vincula el progreso al desplazamiento y mantén los capítulos como accesos directos.',
 'Un refugio de montaña presenta su itinerario desde el lago hasta el campamento.','Elige una etapa del recorrido para detenerte en ella.',
 cycle([[1,'El lago','06.20','1.420 m'],[2,'La cima','13.50','3.170 m'],[8,'La noche','19.10','2.430 m']],([photo,t,h,a])=>`<figure>${pic(photo,615)}</figure><article><small>${h} H　 /　 ${a}</small><h2>${t}</h2></article>`)+mast('Travesía®','BITÁCORA DE MONTAÑA')+
 '<div class="rail"><div></div></div>'+tabs(['Lago','Cima','Refugio']),
 `.take,.take figure{position:absolute;inset:0}.take figure{overflow:hidden;animation:ridge31 var(--loop);animation-delay:var(--offset)}
 figure:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#070f1bec 0%,#0b172453 60%,#040e1a57)}
 article{position:absolute;left:26px;bottom:89px;overflow:hidden}article small{margin-left:4px;color:var(--ink);font-size:14px}
 .take h2{font-size:85px;line-height:1.03;animation:lift31 var(--loop);animation-delay:var(--offset)}
 .rail{position:absolute;bottom:64px;height:2px;left:31px;right:31px;background:#ffffff60}.rail div{position:absolute;inset:0;background:var(--ink);transform-origin:left;animation:rail31 var(--loop)}
 .rail div:after{position:absolute;right:0;top:-5px;content:"";width:12px;height:12px;border-radius:50%;background:var(--ink)}
 .piece[data-active="0"] .rail div{width:2%}.piece[data-active="1"] .rail div{width:50%}
 .choices{bottom:15px;left:27px;right:27px;justify-content:space-between}.choices button{min-width:72px;font-size:17px}.choices button:before{border:0}.choices button[aria-pressed=true]{color:var(--ink)}
 @keyframes rail31{0%,24%,100%{width:2%}33%,57%{width:50%}67%,91%{width:100%}}
 @keyframes lift31{0%,23%,100%{transform:none}34%{transform:translateY(-95%)}90%{transform:translateY(97%)}}
 @keyframes ridge31{0%,24%,100%{transform:none}34%{transform:translateY(-21%) scale(1.06)}91%{transform:translateY(25%) scale(1.05)}}`);

 add('tipografia','Palabras en imprenta','#ff532b','#eee9df','archivo111','tipografía máscara rótulo fotografía titular cinética serif afiche imprenta',
 'Usa dos líneas de tipos móviles y un recorte circular para convertir el título en un cartel interactivo.',
 'Conserva la misma línea de base en todos los títulos.~Desliza cada palabra dentro de una máscara y gira la fotografía en el sentido opuesto.~Mantén la cabecera y el selector quietos para que el lector conserve su orientación.',
 'Un festival de diseño distingue cada jornada con una nueva combinación de palabra e imagen.','Prueba los tres días del festival para fijar un cartel.',
 mast('Trazo / Festival','CICLO DE DISEÑO   2027')+
 cycle([[4,'Forma','y fondo'],[2,'Ritmo','y pulso'],[3,'Orden','y caos']],([photo,a,b])=>`<figure>${pic(photo,420)}</figure><h2><span><b>${a}</b></span><span><em>${b}</em></span></h2>`)+tabs(['Viernes','Sábado','Domingo']),
 `.piece{--text:#1a1816}.take{inset:56px 22px 71px;border-top:2px solid}.take figure{position:absolute;top:2px;right:-4px;width:224px;height:224px;border-radius:50%;overflow:hidden;animation:inkwheel31 var(--loop);animation-delay:var(--offset)}
 .take h2{position:relative;top:11px;font:700 110px/.94 Arial;letter-spacing:-.093em}.take h2 span{display:block;overflow:hidden;width:364px;height:104px}
 .take h2 :is(b,em){display:block;animation:press31 var(--loop);animation-delay:var(--offset)}
 .take em{font:italic 96px/.96 Georgia;letter-spacing:-.083em;color:var(--ink);padding-left:7px}
 .take h2 span em{animation-direction:normal;animation-delay:calc(var(--offset) + .08s)}
 .choices{inset:auto 24px 13px auto}.choices button{padding:0 16px;font-size:17px}
 .choices button:before{border-radius:25px}.choices:before{content:"LA PAZ";font:14px monospace;position:absolute;right:calc(100% + 158px);top:14px;white-space:nowrap}
 @keyframes press31{0%,23%,100%{transform:none}34%{transform:translateY(115%)}89%{transform:translateY(-115%)}}
 @keyframes inkwheel31{0%,24%,100%{transform:none}33%,88%{transform:rotate(-26deg) scale(.76)}}`);
 add('contacto','Contacto por sede y hora local','#e2c4aa','#18191b','materia12','estudio contacto oficinas hora local ciudad disponibilidad',
 'Muestra el horario de atención, la dirección y el correo de la sede seleccionada.',
 'Usa una sola hora de referencia y conviértela a la zona de cada sede.~Muestra el estado de atención junto al reloj y explica el horario local.~Mantén juntas la dirección física y la vía de contacto.',
 'Un estudio creativo permite elegir a qué equipo escribir según su horario.','Compara la misma hora de ejemplo en tres sedes. Los datos son ilustrativos.',
 mast('Punto Norte','ESTUDIO CREATIVO   /   SEDES')+tabs(['Lisboa','Ciudad de México','Tokio'])+
 cycle([[1,'Lisboa','Europe/Lisbon','Rua do Açúcar 16','lisboa@puntonorte.example'],[0,'Ciudad de México','America/Mexico_City','Av. Álvaro Obregón 116','mexico@puntonorte.example'],[4,'Tokio','Asia/Tokyo','2-15-4 Kuramae','tokio@puntonorte.example']],([n,city,timeZone,address,email])=>{
  const hour=Number(new Intl.DateTimeFormat('es-ES',{timeZone,hour:'2-digit',hourCycle:'h23'}).format(new Date('2026-10-14T13:00:00Z')));
  return `<figure>${pic(n,369)}</figure><article><small>HORA LOCAL · EJEMPLO</small><h2>${String(hour).padStart(2,'0')}:00</h2><p class="status"><span></span>${hour>=9&&hour<18?'En horario':'Fuera de horario'}</p><p class="window">Atención de 09:00 a 18:00</p><p class="address">${address}<br>${email}</p></article>`;
 }),
 `.piece{--text:#f3eae0}.mast{border-bottom:1px solid #ffffff30;padding-bottom:13px}.choices{top:67px;left:25px;right:25px;gap:8px}.choices button{padding:0 13px;border:1px solid #ffffff40;font-size:16px}.choices button:before{border-radius:0;background:#e2c4aa35;border-color:#e2c4aa;inset:-1px}
 .take{inset:128px 25px 24px;display:grid;grid-template-columns:253px 1fr;gap:23px}.take figure{position:relative;overflow:hidden;background:#37312b;animation:sedeFoto31 var(--loop);animation-delay:var(--offset)}.take article{padding:3px 0 0;min-width:0}
 .take small{color:#e2c4aa}.take h2{font-size:72px;font-weight:500;margin:7px 0 9px;font-variant-numeric:tabular-nums}.status{font-size:19px;line-height:1.2}.status span{display:inline-block;width:8px;height:8px;background:#e2c4aa;border-radius:50%;margin:0 8px 2px 0}.window{font-size:16px;color:#e0d2cb;margin-top:6px!important}.address{font-size:16px;line-height:1.3;border-top:1px solid #ffffff30;margin-top:13px!important;padding-top:10px}
 @keyframes sedeFoto31{0%,25%,100%{clip-path:inset(0 0 0 0)}33%,92%{clip-path:inset(0 0 0 100%)}}`);

 add('faq','Preguntas de taller por tema','#e84e32','#ede7d9','estampas11','faq guía preguntas temas estudio materiales plazos encargos',
 'Permite cambiar de tema sin perder el contexto y acompaña cada respuesta de una imagen del taller.',
 'Usa tres temas con etiquetas que anticipen el contenido.~Separa pregunta y respuesta de la foto con columnas estables.~Conserva visibles los temas mientras se actualizan el texto y la imagen.',
 'Un taller explica cómo empezar un encargo, qué materiales usa y cuándo entrega.','Elige un tema para ver su pregunta y la imagen relacionada.',
 mast('Materia común','GUÍA DE ENCARGOS')+tabs(['Proceso','Materiales','Plazos'])+
 cycle([[3,'¿Cómo arranca un encargo?','Revisamos contigo el uso y las medidas antes de preparar el primer prototipo.','01 · MESA DE TRABAJO'],[7,'¿Qué materiales usan?','Trabajamos con arcilla, madera y metal según el uso previsto de la pieza.','02 · PRUEBAS DE MATERIAL'],[8,'¿Cuánto tarda el encargo?','La primera propuesta suele llegar en dos semanas. El calendario final se acuerda antes de producir.','03 · PLANIFICACIÓN']],([n,q,a,cap])=>`<article><small>PREGUNTA FRECUENTE</small><h2>${q}</h2><p>${a}</p></article><figure><div class="faqPhoto">${pic(n,269)}</div><figcaption>${cap}</figcaption></figure>`),
 `.piece{--text:#23201c}.mast{border-bottom:1px solid #23201c;padding-bottom:10px}.choices{top:62px;left:25px;gap:7px}.choices button{padding:0 14px;border:1px solid #52493f;border-radius:30px;isolation:isolate}.choices button:before{border-radius:inherit;inset:-1px;border-color:#a12a17;background:#ffc7b6;z-index:-1}
 .take{inset:125px 25px 24px;display:grid;grid-template-columns:292px 1fr;gap:20px}.take article{border-left:3px solid #b83422;padding:6px 5px 0 14px}.take small{color:#823122}.take h2{font:600 37px/.99 Georgia,serif;letter-spacing:-.055em;margin:11px 0 14px;max-width:245px}.take p{font-size:18px;line-height:1.28;max-width:253px}.take figure{display:grid;grid-template-rows:177px 17px;gap:8px}.faqPhoto{position:relative;overflow:hidden;background:#d7cdb7;animation:faqImage31 var(--loop);animation-delay:var(--offset)}.take figcaption{font:11px/1.2 monospace;letter-spacing:.055em}
 @keyframes faqImage31{0%,25%,100%{clip-path:inset(0)}34%,92%{clip-path:inset(100% 0 0 0)}}`);

 add('prueba','Casos con cifras y citas','#f6fa85','#221c32','producto11','casos resultados cita estudio prueba social reseña retrato producto',
 'Presenta cada resultado con una cifra, una cita atribuida y una fotografía del trabajo.',
 'Da a la cifra una unidad y una explicación breve.~Atribuye la cita con nombre y función cerca del resultado.~Cambia el bloque completo al elegir otro caso.',
 'Un estudio de marca presenta resultados de tres encargos ficticios.','Cambia de caso con los nombres del borde inferior.',
 mast('Contraplano','ESTUDIO   /   CASOS ILUSTRATIVOS')+tabs(['Nítida','Aldea','Ámbar'])+
 cycle([[4,'+24%','consultas sobre el producto','«Ahora se entiende qué hace cada modelo.»','Inés Vidal · Dirección de producto'],[7,'3','sedes con la misma identidad','«Encontramos una forma común de contarnos.»','Eva León · Cofundadora'],[0,'12','piezas en una misma campaña','«Cada pieza mantiene su voz y sigue el sistema.»','Leo Vidal · Dirección de arte']],([n,value,label,quote,author])=>`<article><h2>${value}</h2><p>${label}</p><blockquote>${quote}</blockquote><small>${author}</small></article><figure>${pic(n,367)}</figure>`),
 `.piece{--text:#fff8f3}.mast{border-bottom:1px solid #c4b8d270;padding-bottom:10px}.choices{left:25px;bottom:19px}.choices button{padding:0 14px;border:1px solid #c4b8d270;border-radius:3px;min-height:36px}.choices button:before{border-radius:3px;border-color:#f6fa85;inset:-1px}
 .take{inset:79px 25px 65px;display:grid;grid-template-columns:311px 1fr;gap:17px}.take h2{font-weight:500;font-size:78px;line-height:.92;letter-spacing:-.087em;color:#f6fa85;font-variant-numeric:tabular-nums;animation:pruebaCifra31 var(--loop);animation-delay:var(--offset)}.take p{margin:8px 0 17px;font-size:17px;color:#e5d8e9}.take blockquote{font:italic 23px/1.18 Georgia,serif;letter-spacing:-.034em;max-width:299px}.take article small{display:block;margin-top:11px;color:#dfcde4;letter-spacing:0;font-size:12px}.take figure{position:relative;overflow:hidden;background:#211627;border-radius:2px}
 @keyframes pruebaCifra31{0%,25%,100%{transform:translateY(0)}34%,91%{transform:translateY(11px)}}`);
 add('precios','Precio por volumen con ahorro visible','#f78273','#f5eee6',null,'planes precios calculadora volumen usuarios ahorro licencias factura',
 'Compara tres tamaños de equipo mediante un cálculo mensual que actualiza el precio unitario, el total y el ahorro.',
 'Define los escalones y una tarifa individual que sirva de referencia.~Reserva el mismo ancho para todos los importes y presenta el ahorro en euros.~Usa un medidor con marcas fijas para mostrar el nivel dentro de la escala.',
 'Un estudio calcula cuántas licencias necesita y reconoce de inmediato cómo repercute el volumen en su presupuesto.','Elige 5, 15 o 30 personas para fijar una cotización.',
 mast('pliegue.','LICENCIAS DE EQUIPO')+
 '<section class="quoteBox"><header><small>CUOTA MENSUAL</small><h2>Haz sitio a<br>todo el equipo.</h2><p>€12 por persona<br>en la tarifa individual.</p></header><div class="quoteBand"><small>PERSONAS</small><div class="quoteTrack" aria-hidden="true"><i></i></div><small class="quoteCaption">TRAMOS DE VOLUMEN</small></div></section>'+
 cycle([[5,12,60,0],[15,10,150,30],[30,8,240,120]],([count,unit,total,saving])=>`<div class="quoteTotal"><small>ESTIMACIÓN / MES</small><strong>€${total}</strong><p>${count} × €${unit} por persona</p><b>Ahorro de €${saving} al mes</b></div>`)+
 tabs(['5','15','30']),
 `.piece{--text:#271814;font-variant-numeric:tabular-nums}.mast{border-bottom:1px solid #4c291a30;padding-bottom:12px}
 .quoteBox{position:absolute;inset:86px 25px 22px}.quoteBox header h2{font:normal 44px/.95 Georgia,serif;letter-spacing:-.075em;margin:10px 0 9px}.quoteBox header p{font-size:16px;line-height:1.24;color:#503b32}
 .quoteBox small,.quoteTotal small{font-weight:650;color:#674941}.quoteBand{position:absolute;inset:auto 0 0;height:79px;border-top:1px solid #4c291a30;padding-top:12px}.quoteCaption{position:absolute;right:0;bottom:0}
 .quoteTrack{height:5px;position:absolute;bottom:6px;left:0;right:170px;background:#47302e21;border-radius:10px}.quoteTrack i{width:100%;height:100%;display:block;border-radius:inherit;background:#b5483b;transform:scaleX(.167);transform-origin:left;transition:transform .38s var(--ease);animation:volume31 var(--loop)}
 .take{inset:85px 25px auto auto;pointer-events:none}.quoteTotal{box-sizing:border-box;width:260px;height:166px;background:#fff8ef;border:1px solid #5a302726;border-radius:14px;padding:14px 16px;color:#2d1b16}
 .quoteTotal strong{display:block;font:700 55px/.99 Arial,sans-serif;letter-spacing:-.08em;margin:3px 0 8px}.quoteTotal p{font-size:17px;line-height:1.1}.quoteTotal b{display:inline-block;margin-top:9px;padding:6px 9px;background:#fbd1c8;border-radius:4px;font-size:16px;font-weight:750}
 .choices{left:109px;bottom:47px}.choices button{min-width:52px;min-height:43px;border-radius:25px;border:1px solid #4c291a40;isolation:isolate;font-weight:700;background:#fff8ef}.choices button:before{z-index:-1;background:var(--ink);border:0;border-radius:inherit}
 .piece[data-active="1"] .quoteTrack i{transform:scaleX(.5)}.piece[data-active="2"] .quoteTrack i{transform:scaleX(1)}
 @keyframes volume31{0%,24%,100%{transform:scaleX(.167)}33%,57%{transform:scaleX(.5)}66%,90%{transform:scaleX(1)}}`);

 add('datos','Perfil de altitud por tramo','#cee99e','#101c22','andes','ruta montaña altura gráfica svg datos senderismo perfil elevación',
 'Recorre un perfil de altitud con tres paradas que muestran la distancia, la cota y el desnivel acumulado.',
 'Dibuja una línea continua y anota la escala vertical en metros.~Ubica el marcador sobre el punto seleccionado y conecta su posición con las tres cifras.~Mantén tres nombres visibles para poder recorrer la gráfica también con el teclado.',
 'Una ruta de montaña distingue dónde empieza la subida y qué altitud se alcanza en el mirador.','Selecciona Valle, Filo o Cumbre para leer sus cifras.',
 '<div class="routePhoto" aria-hidden="true"></div>'+mast('Umbral','CUADERNO DE RUTA  /  08')+
 `<section class="routeBoard"><h2>Paso del cóndor</h2><small class="routeUnit">ALTITUD / M</small><svg class="routeChart" viewBox="0 0 510 105" role="img" aria-label="Perfil de altitud ascendente de 2.100 a 3.740 metros.">
 <defs><linearGradient id="routeFill31" x2="0" y2="1"><stop stop-color="#cee99e" stop-opacity=".42"/><stop offset="1" stop-color="#cee99e" stop-opacity="0"/></linearGradient></defs>
 <path d="M47 16H505M47 46H505M47 76H505" fill="none" stroke="#ecf3f048" stroke-dasharray="4 4"/>
 <g fill="#cbdbd7" font-family="monospace" font-size="11"><text x="0" y="19">3600</text><text x="0" y="49">3000</text><text x="0" y="79">2400</text><text x="47" y="101">0 KM</text><text x="457" y="101">12,4 KM</text></g>
 <path d="M47 91L68 88 104 84 139 87 170 75 191 71 210 63 250 49 286 58 329 42 358 32 391 38 410 28 443 25 475 9 504 14V91H47Z" fill="url(#routeFill31)"/>
 <path d="M47 91L68 88 104 84 139 87 170 75 191 71 210 63 250 49 286 58 329 42 358 32 391 38 410 28 443 25 475 9 504 14" fill="none" stroke="#cee99e" stroke-width="2.5" stroke-linejoin="round"/>
 <g class="routeCursor"><path d="M0 0v85" stroke="#ecf3f08a" stroke-dasharray="3 3"/><circle r="5" fill="#e4f8b9" stroke="#142527" stroke-width="2"/></g></svg></section>`+
 cycle([['1,6 km','2.240 m','+140 m'],['5,5 km','2.940 m','+960 m'],['11,6 km','3.740 m','+1.840 m']],([distance,alt,gain])=>`<div class="routeStats"><p><small>DISTANCIA</small><b>${distance}</b></p><p><small>COTA</small><b>${alt}</b></p><p><small>DESNIVEL +</small><b>${gain}</b></p></div>`)+tabs(['Valle','Filo','Cumbre']),
 `.routePhoto{position:absolute;inset:0;background:linear-gradient(112deg,#0a1825b8,#0a18251a 60%,#0a182538),var(--image) center/cover}.routeBoard{box-sizing:border-box;position:absolute;inset:69px 22px 19px;padding:15px 22px;border-radius:13px;background:#08181cde;border:1px solid #d7f2ea6b;backdrop-filter:blur(12px);box-shadow:0 12px 35px #06131860}
 .routeBoard h2{font:italic 34px/1 Georgia,serif;letter-spacing:-.05em}.routeUnit{position:absolute;right:22px;top:26px;color:#cee99e}
 .routeChart{position:absolute;left:22px;top:57px;width:510px;height:105px;overflow:hidden}.routeCursor{transform:translate(104px,84px);transition:transform .45s var(--ease);animation:routeCursor31 var(--loop)}
 .take{left:44px;right:44px;bottom:71px;pointer-events:none}.routeStats{display:grid;grid-template-columns:1fr 1fr 1fr;border-top:1px solid #e6faef44;padding-top:7px;color:#ecf9ea}.routeStats small{display:block;color:#cfdfd7}.routeStats b{font-size:23px;font-variant-numeric:tabular-nums}
 .choices{left:44px;bottom:26px;gap:6px}.choices button{min-width:81px;min-height:37px;border-radius:20px;border:1px solid #eefff54d;isolation:isolate;padding:0 10px}.choices button:before{border-radius:inherit;border-color:#cee99e;background:#b3f18234;z-index:-1}
 .piece[data-active="1"] .routeCursor{transform:translate(250px,49px)}.piece[data-active="2"] .routeCursor{transform:translate(475px,9px)}
 @keyframes routeCursor31{0%,24%,100%{transform:translate(104px,84px)}33%,57%{transform:translate(250px,49px)}66%,90%{transform:translate(475px,9px)}}`);

 add('footer','Cierre tipográfico de marea','#8de2ca','#102d2d','proyectos','pie footer navegación cierre troquel fotografía olas monumental',
 'Cierra la página con el nombre sobre un recorte de olas y ofrece tres destinos para seguir recorriendo el sitio.',
 'Reserva la palabra grande para la identidad y aplica la foto dentro de sus letras.~Organiza los tres accesos bajo una línea divisoria con nombres que se puedan leer de un vistazo.~Mantén el pie a la misma altura y cambia el destino en un espacio fijo cuando se activa cada acceso.',
 'Una revista de costa dedica el final de cada artículo a proponer una nueva lectura.','Elige Portada, Rutas o Buzón para cambiar el destino visible en el pie.',
 mast('Marea®','REVISTA DE COSTA  /  EST. 2021')+
 '<div class="tideWord" aria-hidden="true">MAREA</div><div class="tideNav"><small>EXPLORA LA REVISTA</small></div>'+
 cycle([['01','Última edición','Crónicas desde el Pacífico.'],['02','Rutas de costa','Playas, acantilados y puertos.'],['03','Buzón editorial','Historias y fotografías de lectores.']],([n,title,txt])=>`<div class="tideTarget"><small>DESTINO  ${n}</small><h2>${title}</h2><p>${txt}</p></div>`)+tabs(['Portada','Rutas','Buzón']),
 `.piece{--text:#f1eadb}.mast small{color:#b7d6cb}.mast{border-bottom:1px solid #f1eadb41;padding-bottom:11px}
 .tideWord{position:absolute;inset:66px 18px auto;text-align:center;height:153px;font:900 146px/.99 Arial,sans-serif;letter-spacing:-.099em;padding-right:14px;color:#d1e9d4}
 @supports (background-clip:text){.tideWord{background:linear-gradient(0deg,#8de2ca20,#e3ffe63d),var(--image) 99.6% 48.5%/303% 303%;background-clip:text;color:transparent;-webkit-text-stroke:1px #a5ecd177;animation:tide31 var(--loop)}}
 .tideNav{position:absolute;inset:224px 25px 19px;border-top:1px solid #f1eadb54;padding-top:12px}.tideNav small{color:#b7d6cb}
 .choices{left:25px;bottom:40px;gap:6px}.choices button{box-sizing:border-box;min-height:40px;border:1px solid #789891;border-radius:25px;padding:0 10px;isolation:isolate}.choices button:before{z-index:-1;background:#22705c;border-radius:inherit;border:0}.choices button:is(:hover,:focus-visible){background:#194b41}
 .take{left:255px;right:25px;bottom:27px;pointer-events:none}.tideTarget{box-sizing:border-box;position:relative;padding:10px 13px;height:89px;border-left:1px solid #a5ecd186}.tideTarget h2{font:italic 29px/.97 Georgia,serif;letter-spacing:-.055em;margin:4px 26px 5px 0}.tideTarget p{font-size:16px;color:#d3e3dc}.tideTarget small{color:#b7d6cb}.tideTarget i{position:absolute;right:4px;top:20px;font:normal 24px/1 Arial,sans-serif;color:#8de2ca}
 @keyframes tide31{0%,100%{background-position:99.6% 48.5%}33%{background-position:99.6% 51%}66%{background-position:99.6% 49.5%}}`);
 // Cuatro composiciones que comparten solo el sistema de reproducción y los controles.
 add('espacio','Anatomía de una edición impresa','#e9ff6b','#202326','materia12','3d libro impreso volumen despiece profundidad capas perspectiva papel portada',
 'Desmonta una edición fotográfica en cubierta, lámina central y contracubierta con perspectiva CSS y sin cargar un modelo externo.',
 'Define la perspectiva en el visor y conserva el espacio 3D en el grupo interior.~Separa las piezas con translateZ y gira el conjunto alrededor del lomo.~Vuelve a reunir los planos con el mismo centro y ofrece tres ángulos seleccionables.',
 'Un taller de impresión explica el encuadernado de su fotolibro.','Gira el libro, despliega las capas o arrastra hacia los lados.',
 mast('Folio Press','EDICIÓN LIMITADA')+'<div class="pressText"><small>MONOGRAFÍA 04</small><h2>Atlas<br>visual</h2><p>3 láminas<br>en perspectiva</p></div><div class="pressView"><div class="pressBody">'+
 ['<b>FP</b>','<figure>'+pic(2,335)+'</figure>','<figure>'+pic(0,350)+'</figure><span>FLORA</span><small>Atelier de imagen</small>'].map((v,i)=>'<div class="pressPage p'+i+'">'+v+'</div>').join('')+'</div></div>'+tabs(['Frente','Giro','Capas']),
 `.piece{background:radial-gradient(ellipse at 74% 39%,#4c5858,#19201e 68%)}.mast{color:#eeeee7}.pressText{position:absolute;top:85px;left:26px}.pressText small{color:var(--ink)}.pressText h2{font-size:66px;line-height:.88;margin:10px 0 17px}.pressText p{font-size:17px;line-height:1.12;color:#dbe1d9}
 .pressView{position:absolute;top:51px;left:210px;width:374px;height:249px;transform:scale(.86);perspective:890px;display:grid;place-items:center}
 .pressBody,.pressPage{width:180px;height:225px}.pressBody{position:relative;transform-style:preserve-3d;transform:rotateX(7deg) rotateY(-18deg) rotateZ(4deg);animation:pressRotation var(--loop)}
 .pressPage{position:absolute;background:#e5e7dc;box-shadow:1px 2px 0 #babeb1,2px 4px 0 #92948a,3px 7px 12px #0004;display:grid;place-items:center;transform:translateZ(var(--nest));animation:pressOpen var(--loop)}
 .pressPage.p0{--nest:-8px;--spread:-126px;background:var(--ink);color:#31352e;font-size:65px}.pressPage.p1{--nest:0px;--spread:0px}.pressPage.p2{--nest:8px;--spread:126px;background:#25421c}
 .pressPage figure{position:absolute;inset:10px;overflow:hidden}.p2 figure{inset:0}.pressPage span{position:absolute;top:8px;left:9px;font:italic 49px Georgia;letter-spacing:-.09em;color:var(--ink)}.pressPage small{position:absolute;bottom:12px;left:13px;font-size:12px}
 .choices{left:235px;bottom:12px}.choices button{padding:0 12px}.choices button:before{border-radius:24px;border-color:var(--ink)}
 .piece[data-active="1"] .pressBody{transform:rotateX(14deg) rotateY(-55deg) rotateZ(-10deg)}.piece[data-active="2"] .pressBody{transform:rotateX(20deg) rotateY(-46deg) rotateZ(4deg)}.piece[data-active="2"] .pressPage{transform:translateZ(var(--spread))}@media(prefers-reduced-motion:no-preference){.piece[data-active] :is(.pressBody,.pressPage){transition:transform .55s var(--ease)}}
 @keyframes pressRotation{0%,16%,100%{transform:rotateX(7deg) rotateY(-18deg) rotateZ(4deg)}33%,52%{transform:rotateX(14deg) rotateY(-55deg) rotateZ(-10deg)}67%,86%{transform:rotateX(20deg) rotateY(-46deg) rotateZ(4deg)}}
 @keyframes pressOpen{0%,44%,100%{transform:translateZ(var(--nest))}67%,86%{transform:translateZ(var(--spread))}}`);
 webFx.espacio31.markup=webFx.espacio31.markup.replace('class="piece"','class="piece" data-drag="3"');

 add('entrada','Apertura de una sala de cine','#ff734c','#0b0b0c','editorial11','inicio precarga película obturador título recorte entrada cine número cuenta atrás',
 'Abre el cartel de una retrospectiva con un obturador que pasa de una línea estrecha a una proyección panorámica.',
 'Centra el encuadre final y limita la primera vista a una rendija.~Ensánchala hasta el formato de proyección y desplaza el nombre hacia arriba.~Deja el cartel legible antes de retirar las máscaras. En producción reproduce la entrada una sola vez.',
 'Una cinemateca revela el cartel de la próxima temporada.','Selecciona cada fase de apertura con los tres controles.',
 '<div class="irisFilm">'+pic(4,610)+'</div><div class="irisName"><small>CICLO DE CINE</small><h2>Umbral</h2><span>Archivo de autor</span></div><div class="irisIntro">U<span>•</span></div>'+mast('Cine Sur','35 MM　 /　 2.39 : 1')+tabs(['Umbral','Encuadre','Cartel']),
 `.irisFilm{position:absolute;inset:51px 0 65px;overflow:hidden;clip-path:inset(0 47%);animation:openFilm var(--loop)}
 .irisFilm:after{position:absolute;content:"";inset:0;background:linear-gradient(90deg,#24070085,transparent 78%)}.irisFilm .cut{animation:cameraFilm var(--loop)}
 .irisName{position:absolute;inset:94px auto auto 31px;opacity:0;animation:filmTitle var(--loop)}.irisName h2{font:italic 102px/.98 Georgia;letter-spacing:-.075em;margin:3px 0 10px}.irisName span{font-size:18px}
 .irisIntro{position:absolute;inset:51px 0 65px;display:grid;place-content:center;grid-auto-flow:column;font:italic 162px/.9 Georgia;letter-spacing:-.07em;animation:filmLetter var(--loop)}.irisIntro span{color:var(--ink);font-size:83px;align-self:end}
 .choices{bottom:9px;left:50%;transform:translateX(-50%)}.choices button{padding:0 15px}.choices button:before{border-radius:27px;border-color:var(--ink)}
 .piece[data-active="1"] .irisFilm{clip-path:inset(0 18%)}.piece[data-active="2"] .irisFilm{clip-path:inset(0)}.piece[data-active="2"] .irisIntro{opacity:0}.piece[data-active="2"] .irisName{opacity:1}
 @keyframes openFilm{0%,12%,100%{clip-path:inset(0 47%)}32%,43%{clip-path:inset(0 18%)}64%,91%{clip-path:inset(0)}}@keyframes cameraFilm{0%,12%{transform:scale(1.23)}77%,100%{transform:scale(1)}}@keyframes filmLetter{0%,41%,100%{opacity:1;transform:scale(1)}54%,91%{opacity:0;transform:scale(1.3)}}@keyframes filmTitle{0%,51%,99%,100%{opacity:0;transform:translateY(19px)}65%,90%{opacity:1;transform:none}}`);

 add('cursor','Negativo con luz de exploración','#eff86a','#07090a','coleccion12','puntero cursor foco linterna revelado iluminación máscara táctil fotografía',
 'Ilumina una fotografía de campaña con una ventana circular que sigue el puntero o el dedo y conserva la lectura del encabezado.',
 'Superpón dos exposiciones de la misma foto en el mismo encuadre.~Convierte el contacto en coordenadas relativas al área de la escena y desplaza la máscara luminosa.~Ofrece tres posiciones para teclado y permite el desplazamiento vertical en pantallas táctiles.',
 'Una marca de ciclismo invita a encontrar los detalles del pelotón.','Recorre la imagen o elige uno de los tres focos.',
 '<div class="lightPhoto">'+pic(4,610)+'</div><div data-lightspot class="lightBeam">'+pic(4,610)+'</div>'+mast('Velódromo®','SERIE DE FOTOGRAFÍA')+'<div class="veloType"><small>EN CARRETERA</small><h2>Fuga</h2></div>'+tabs(['01','02','03']),
 `.lightPhoto,.lightBeam{position:absolute;inset:0;pointer-events:none}.lightPhoto{opacity:.35}.lightBeam{clip-path:circle(110px at 28% 56%);animation:beam32 var(--loop)}
 .piece[data-active="1"] .lightBeam{clip-path:circle(110px at 57% 38%)}.piece[data-active="2"] .lightBeam{clip-path:circle(110px at 78% 56%)}
 .piece .lightBeam[data-follow]{animation:none;clip-path:circle(110px at var(--mx) var(--my))}
 .veloType{position:absolute;bottom:20px;left:25px;pointer-events:none}.veloType h2{font:italic 109px/.9 Georgia;letter-spacing:-.084em;color:var(--ink)}.veloType small{margin-left:8px}
 .choices{right:23px;bottom:22px}.choices button{background:#12171c66;border-radius:50%}.choices button:before{border-color:var(--ink)}
 @keyframes beam32{0%,12%,100%{clip-path:circle(110px at 28% 56%)}34%,44%{clip-path:circle(110px at 57% 38%)}66%,80%{clip-path:circle(110px at 78% 56%)}}`);

 add('cambio','Relevo de colección por persiana','#ff603e','#191918','autor12','transición cambio página salida llegada persiana paneles franjas arquitectura rutas',
 'Alterna tres espacios arquitectónicos cubriendo el cambio con una persiana de cinco franjas escalonadas.',
 'Prepara el siguiente encuadre detrás de una capa opaca.~Haz caer las franjas con un ligero desfase y cambia el contenido cuando se crucen.~Retira las franjas por abajo y devuelve el foco al encabezado del destino.',
 'Un estudio recorre tres encargos sin cortar bruscamente entre portadas.','Toca una estancia para ver su composición final.',
 cycle([[0,'Sala','INTERIOR'],[1,'Patio','EXTERIOR'],[2,'Teatro','CULTURA']],([n,h,t])=>'<figure>'+pic(n,610)+'</figure><div class="archLabel"><small>'+t+'</small><h2>'+h+'</h2></div>')+
 '<div class="shade32">'+[0,1,2,3,4].map(i=>'<i style="--i:'+i+'"></i>').join('')+'</div>'+mast('Oficina Norte','ESPACIOS　 /　 2026')+tabs(['Sala','Patio','Teatro']),
 `.piece .take{inset:0;opacity:1;animation-name:swap32}.take figure{position:absolute;inset:0;animation:arch32 var(--loop);animation-delay:var(--offset)}.take figure:after{content:"";position:absolute;inset:0;background:linear-gradient(#100c0966,transparent 30%,#080704a6)}
 .archLabel{position:absolute;bottom:27px;left:22px}.archLabel h2{font-size:92px;letter-spacing:-.08em}.archLabel small{margin-left:6px}
 .shade32{display:flex;position:absolute;inset:0;overflow:hidden;pointer-events:none}.shade32 i{flex:1;margin-right:-1px;background:var(--ink);transform:translateY(-101%);animation:close32 3s cubic-bezier(.73,0,.26,1) infinite;animation-delay:calc(var(--i)*.045s - .04s)}
 .choices{bottom:26px;right:18px}.choices button{padding:0 11px;background:#0006;border-radius:23px}.choices button:before{border-radius:23px}
 .piece[data-active] .take{opacity:0}.piece[data-active="0"] .s0,.piece[data-active="1"] .s1,.piece[data-active="2"] .s2{opacity:1}
 @keyframes swap32{0%,31%,100%{visibility:visible}31.01%,97.66%{visibility:hidden}97.67%{visibility:visible}}@keyframes arch32{0%{transform:scale(1.08)}31%{transform:scale(1)}97.67%,100%{transform:scale(1.08)}}@keyframes close32{0%,69%{transform:translateY(-101%)}84%,91%{transform:none}100%{transform:translateY(101%)}}`);

}
