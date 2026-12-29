"use strict";
const siteIds=[],blockIds=[],storyOptions=Object.create(null);
const stylesByName={parallax:'Paralaje',slide:'Desplazamiento lateral',unveil:'Revelado',zoom:'Acercamiento',tilt:'Giro 3D',rise:'Subida suave'};
const recipes={
 parallax:['Mueve el fondo al 35 % de la velocidad del contenido.','Deja que la sección siguiente suba desde abajo y cubra la portada.','Vincula el avance a ScrollTrigger con scrub y conserva el recorrido al subir.'],
 slide:['Coloca las dos vistas en un contenedor sin desborde horizontal.','Desplaza la vista actual un tercio de su ancho mientras entra la segunda.','Usa la misma línea de tiempo al volver hacia atrás.'],
 unveil:['Mantén la composición anterior visible debajo.','Revela la siguiente sección desde un borde con clip-path e inset.','Retrasa el texto una décima de segundo después de abrir la máscara.'],
 zoom:['Fija el origen de escala sobre el motivo de la foto.','Acerca la imagen hasta 1,16 veces su tamaño inicial.','Cruza las opacidades y estabiliza la siguiente sección a escala natural.'],
 tilt:['Da perspectiva al contenedor y fija el eje de cada panel en su borde.','Gira la primera vista sobre Y y trae la segunda desde el ángulo opuesto.','Suaviza la llegada al plano frontal y elimina el giro en pantallas pequeñas.'],
 rise:['Alinea el contenido en su posición final antes de animar.','Eleva los bloques desde 32 píxeles por debajo y cambia su opacidad.','Escalona los elementos con 0,09 s de diferencia siguiendo el orden de lectura.']
};
Object.assign(categories,{site:'Sitio web',section:'Sección'});
Object.assign(sources,{gsap:['GSAP · ScrollTrigger','https://gsap.com/docs/v3/Plugins/ScrollTrigger/'],smoother:['GSAP · ScrollSmoother','https://gsap.com/docs/v3/Plugins/ScrollSmoother/']});
const photoURL='proyectos.webp';
const storyPhoto=k=>'<div class="photo" style="--px:'+([.53,50,99.47][k%3])+'%;--py:'+([.53,50,99.47][Math.floor(k/3)])+'%"></div>';
const panelStyleWeb=`
.pan{position:absolute;inset:0;overflow:hidden;isolation:isolate;transform-origin:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--paper,#121212);color:var(--fg,#fff)}
.pan *{box-sizing:border-box}.pan h1,.pan h2,.pan p,.pan h3{margin:0}.pan span,.pan b,.pan strong{display:block}.pan h1,.pan h2,.pan h3{line-height:.96;letter-spacing:-.061em;font-weight:550;text-wrap:balance}
.pan h1{font-size:72px}.pan h2{font-size:45px}.pan h3{font-size:28px}.pan p{font:400 16px/1.4 Arial;letter-spacing:-.02em}.pan small{font:500 12px/1.2 Arial;letter-spacing:.025em}.pan .mini{font:500 11px/1.4 monospace;letter-spacing:.06em;text-transform:uppercase}
.photo,.photo:before,.shade{position:absolute;inset:0}.photo{overflow:hidden;container-type:size;background:#313133}
.photo:before{content:"";background-image:var(--image);background-size:306% 306%;background-position:var(--px) var(--py);background-repeat:no-repeat;transform:scale(1.04);animation:drift 8s ease-in-out infinite alternate}
@supports(width:1cqw){.photo:before{inset:auto;left:50%;top:50%;width:max(100cqw,150cqh);height:max(100cqh,66.667cqw);translate:-50% -50%}}
@keyframes drift{0%{transform:scale(1.01)}100%{transform:scale(1.13)}}
.shade{background:linear-gradient(#0004,transparent 39%,#0002 67%,#0008)}
.pan .serif{font-family:Georgia,'Times New Roman',serif;font-weight:400;letter-spacing:-.065em}
.pan .italic{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400}
.pan .pill{display:inline-flex;align-items:center;font:550 13px Arial;letter-spacing:-.018em;padding:9px 15px;border:1px solid currentColor;border-radius:35px;width:max-content}
.pan .filled{background:var(--ink);color:#121212;border:0}
.pan .nav,.pan .base{position:absolute;display:flex;align-items:center;justify-content:space-between;gap:16px;left:26px;right:26px;z-index:5;letter-spacing:-.01em}
.pan .nav{top:20px}.pan .base{bottom:22px}.pan .nav b{font-size:20px;letter-spacing:-.055em;margin-right:auto;white-space:nowrap}
.burger{width:22px;height:8px;border-block:1.5px solid currentColor}.pan .burger{border-top-color:var(--ink)}
.pan .cl{display:flex;align-items:center;justify-content:space-between}.pan .stack{display:flex;flex-direction:column;gap:14px}
.pan .central{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.pan .side{position:absolute;left:29px;width:239px;top:85px}
.pan .bar{width:92px;height:2px;background:#ffffff55;overflow:hidden}.pan .bar:before{content:"";display:block;height:100%;background:var(--ink);width:48%;animation:reading 2.4s ease-in-out infinite alternate}
@keyframes reading{to{transform:translateX(112%)}}
.pan .lift{animation:lift 3.8s ease-in-out infinite alternate}@keyframes lift{to{transform:translateY(-10px)}}
.pan .swivel{animation:spin 14s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.pan .tidy{position:absolute;inset:27px}.pan .accent{color:var(--ink)}
.pan .heroTitle{font-size:78px;line-height:.92}.pan .foot{position:absolute;bottom:24px;left:27px;right:27px}
.pan .rule{border-top:1px solid #8887;padding:13px 0}
.pan .cover{position:absolute;inset:0}
.pan .round{border-radius:17px;overflow:hidden}
.pan .kicker:before{display:inline-block;content:"";width:8px;height:8px;border-radius:50%;background:var(--ink);box-shadow:inset 0 0 0 1px #0001;margin-right:8px}.pan .kicker{font:500 13px/1.2 monospace;text-transform:uppercase;letter-spacing:.045em}
.pan .outline{border:1px solid #ffffff61}
.pan .big{font-weight:700;letter-spacing:-.075em}
`;
function chosenMotion(id){return storyOptions[id]?.motion||webFx[id].motion}
function storyStyle(id,motion,asset){
 const d=webFx[id],screens={
 parallax:['transform:translateY(-19%) scale(1.05)','transform:translateY(101%)'],
 slide:['transform:translateX(-36%)','transform:translateX(101%)'],
 unveil:['transform:scale(1.07)','clip-path:inset(0 100% 0 0)'],
 zoom:['transform:scale(1.16);opacity:0','transform:scale(.81);opacity:0'],
 tilt:['transform:perspective(900px) rotateY(-67deg) scale(.8);opacity:0','transform:perspective(900px) rotateY(65deg) scale(.82);opacity:0'],
 rise:['transform:translateY(-32px);opacity:0','transform:translateY(32px);opacity:0']
 },[old,enter]=screens[motion]||screens.rise;
 const normal='transform:none;opacity:1;'+(motion==='unveil'?'clip-path:inset(0 0 0 0);':'');
 return panelStyleWeb+d.extras+'\n.scene{--image:url("'+asset+'");--time:'+d.duration+'s;perspective:none;background:'+d.background+'} .pan{--paper:'+d.background+';animation:pageOld var(--time) cubic-bezier(.62,0,.25,1) infinite both}.pan.second{animation-name:pageNew} .pan.first{transform-origin:0% 50%}.pan.second{transform-origin:100% 50%}.pan.second .enter{animation:enterNext var(--time) ease-out infinite both} .pan.first .enter{animation:enterFirst var(--time) ease-out infinite both}'+
 '@keyframes pageOld{0%,34%,100%{'+normal+'visibility:visible}53%,80%{'+old+';visibility:hidden}}@keyframes pageNew{0%,34%,100%{'+enter+';visibility:hidden}53%,80%{'+normal+'visibility:visible}}'+
 '@keyframes enterNext{0%,44%,99%,100%{opacity:0;transform:translateY(24px)}55%,81%{opacity:1;transform:none}}@keyframes enterFirst{0%{transform:translateY(19px);opacity:.2}11%,39%{transform:none;opacity:1}60%,84%{transform:translateY(-20px);opacity:0}100%{transform:translateY(19px);opacity:.2}}'
}
function registerStory(id,cat,name,sub,motion,accent,bg,goal,first,second,extra='',keywords=''){
 const site=cat==='site';
 if(!(site?siteIds:blockIds).includes(id))(site?siteIds:blockIds).push(id);
 const body='<div class="pan first">'+first+'</div><div class="pan second">'+second+'</div>';
 cssMotion(id,cat,name,accent,sub+' '+keywords+' '+goal+' GSAP ScrollTrigger scroll suave landing web '+(site?'página sitio completo':'sección módulo componente'),goal,recipes[motion].join('~'),sub+'. '+goal,bg,body,'','0%,100%{opacity:1}',8);
 const d=webFx[id];Object.assign(d,{story:true,motion,sub,extras:extra,duration:(site?7.6:6)+((site?siteIds:blockIds).length*3%7)*.2});
 methods[id].ref=motion==='parallax'?'smoother':'gsap';
 scenes[id].tip='Pulsa la vista para repetir. Arrastra «Recorrer» para ver la transición paso a paso.';
}
{
 const p=storyPhoto, pic=(k,x,y,w,h,cl='')=>'<div class="'+cl+'" style="position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px">'+p(k)+'</div>';
 const txt=(x,y,w,body,cl='enter',style='')=>'<div class="'+cl+'" style="position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;'+style+'">'+body+'</div>';
 const nav=(name,links)=>'<div class="nav"><b>'+name+'</b>'+links.split('|').map(t=>'<small>'+t+'</small>').join('')+'<i class="burger"></i></div>';
 const base=(a,b)=>'<div class="base"><small class="mini">'+a+'</small><span class="bar"></span><small class="mini">'+b+'</small></div>';
 const cover=k=>p(k)+'<div class="shade"></div>';
 const label=(s,filled=true)=>'<span class="pill '+(filled?'filled':'')+'">'+s+'</span>';
 const dark=(color='#eeeae4',fg='#161616')=>'--paper:'+color+';--fg:'+fg+';';
 const detail=(k,kicker,name,note,cta,paper='#eeeae4',fg='#191815')=>'<div class="cover" style="background:'+paper+';color:'+fg+'">'+pic(k,320,22,256,316,'round')+txt(29,42,266,'<small class="kicker">'+kicker+'</small><h2 style="margin:30px 0 18px">'+name+'</h2><p>'+note+'</p><div style="margin-top:21px">'+label(cta,false)+'</div>','enter')+'</div>';
 const site=(id,...args)=>registerStory(id,'site',...args);
 site('senda','Senda','Expediciones de montaña','parallax','#e5ff70','#161616','Abre el itinerario sobre una portada de montaña que retrocede más despacio que el texto.',
 cover(7)+nav('△ Senda','Travesías|Diario')+'<div class="central"><div class="enter"><small class="mini">Cordillera Real · Bolivia</small><h1 class="serif" style="font-size:110px;margin:6px 0 12px">Altura</h1>'+label('Ver travesía',false)+'</div></div>'+base('Huayna Potosí','La Paz'),
 detail(7,'La travesía','Cara oeste','Una ruta por la roca y el hielo de la Cordillera Real.','Ver etapas','#e3e6de'),'', 'viajes turismo aventuras parallax naturaleza');
 webFx.senda.asset='revista11.webp';
 site('pulso','Pulso','Moda urbana','unveil','#d8ff55','#102ad2','Revela una campaña de moda como si una cortina se retirara y deja entrar la colección a la derecha.',
 cover(1)+nav('PULSO®','Archivo|Tienda')+txt(24,171,543,'<h1 class="big" style="font-size:118px;letter-spacing:-.1em">NUEVA</h1><div class="cl"><b class="accent">Colección Índigo</b>'+label('Descubrir')+'</div>'),
 '<div class="cover" style="background:#e7e7e2;color:#10100e">'+pic(1,0,0,295,360)+txt(317,39,257,'<small class="kicker">Serie Índigo</small><h2 class="big" style="margin:66px 0 26px;font-size:55px">CAPA<br>AZUL.</h2><p>Rompevientos ultraligero</p><div style="margin-top:20px">'+label('Elegir talla',false)+'</div>')+'</div>','','ecommerce lookbook tienda ropa editorial fashion');
 site('formaCasa','Patio','Estudio de arquitectura','slide','#cfbda5','#e9e5dc','Convierte el índice de proyectos en una ficha arquitectónica con un barrido horizontal.',
 '<div class="cover" style="color:#161410;background:#eeeae0">'+nav('Patio.','Obras|Estudio')+pic(2,21,68,558,225)+txt(23,306,551,'<div class="cl"><h3 class="serif">Casa del pino</h3><small>Residencial · Costa</small></div>')+'</div>',
 cover(2)+nav('Patio.','Proyecto seleccionado')+txt(25,213,543,'<h1 class="serif">Casa del pino</h1><p style="margin-top:9px">Hormigón, luz y paisaje.</p>'),'', 'construccion arquitectura edificios inmobiliaria portfolio');
 site('onda','Onda','Producto de audio','tilt','#dcfd89','#101012','Gira la portada de un producto para presentar sus materiales sin perder de vista el sintetizador.',
 cover(3)+nav('onda.','Sonido|Soporte')+txt(28,92,205,'<h1 class="big" style="font-size:83px">O2</h1><p>Sintetizador analógico</p>')+txt(28,289,180,label('Explorar O2')),
 detail(3,'Diseño de producto','Solo sonido.','Teclas de acción rápida y dos osciladores analógicos.','Ver detalles','#171719','#efefea'),'', 'tecnologia hardware sintetizador ecommerce producto 3d');
 site('petalo','Herbario','Revista botánica','zoom','#ff9852','#0f100f','Acerca la portada y revela el primer artículo de una revista ilustrada.',
 cover(4)+nav('Herbario','Índice|Ediciones')+'<div class="central"><div class="enter"><h1 style="font-size:94px" class="serif italic">Papaver</h1><small>Una lectura sobre la flor y el tiempo</small></div></div>'+base('Botánica','Edición de otoño'),
 '<div class="cover" style="color:#332617;background:#fbf0df">'+pic(4,27,27,215,306,'round')+txt(270,55,294,'<small class="kicker">Ensayo botánico</small><h2 class="serif" style="font-size:49px;margin:25px 0">El gesto de<br>una flor.</h2><p>En la pausa entre dos ráfagas de viento, un pétalo se despliega.</p>')+'</div>','','editorial blog flores tipografía máscara');
 site('brava','Brava','Escuela de surf','rise','#ffec67','#104d52','Encadena un titular deportivo y el calendario de clases con una entrada escalonada.',
 cover(5)+nav('Brava®','Clases|Escuela')+txt(22,127,547,'<h1 class="big" style="font-style:italic;font-size:112px;letter-spacing:-.1em">BRAVA.</h1>'+label('Elegir una clase'))+base('Surf club','Costa sur'),
 '<div class="cover" style="background:#f0f2db;color:#123f44">'+txt(28,34,542,'<h2 class="big">Próximas olas</h2><div style="margin-top:44px">'+['Iniciación','Sesión libre','Técnica'].map((s,i)=>'<div class="rule cl"><small>0'+(7+i)+':00</small><h3>'+s+'</h3>'+label('Reservar',false)+'</div>').join('')+'</div>')+'</div>','','deporte clases escuela horarios servicios');
 site('arcilla','Barro','Cerámica artesanal','slide','#e6c9a2','#ece2d1','Desliza un catálogo de taller desde la pieza protagonista hasta su proceso de fabricación.',
 '<div class="cover" style="background:#efe7d7;color:#382719">'+pic(6,254,0,346,360)+txt(24,24,219,'<small class="kicker">Taller de cerámica</small><h1 class="serif" style="font-size:73px;margin:56px 0 15px">Barro.</h1><p>Piezas de autor<br>hechas a mano.</p><div style="margin-top:45px">'+label('Ver colección',false)+'</div>')+'</div>',
 cover(6)+nav('Barro.','Objetos|Taller')+txt(26,236,543,'<h2 class="serif" style="font-size:63px">Tierra y fuego.</h2><small>Arcilla local · Torno manual · Horno de leña</small>'),'', 'tienda artesania ceramica decoración');
 site('savia','Savia','Cuidado personal','zoom','#e5ecbc','#111914','Pasa de la fotografía de un sérum a la ficha de producto con un acercamiento lento.',
 cover(7)+nav('savia','Origen|Fórmula')+txt(26,131,193,'<h1 class="serif" style="font-size:69px">Savia</h1><p>Ritual diario</p><div style="margin-top:23px">'+label('Ver sérum')+'</div>'),
 detail(7,'Cuidado diario','Hoja verde','Sérum ligero con textura de gel. Frasco de vidrio de 30 ml.','Conocer la fórmula','#eceddc','#202f20'),'', 'belleza cosmetica tienda producto serum');
 site('dunaWeb','Nómada','Guía de viajes','unveil','#ffd0a6','#663020','Abre un reportaje de viaje retirando una máscara lateral sobre el paisaje.',
 cover(8)+nav('Nómada','Lugares|Mapa')+txt(25,94,560,'<small class="mini">Rutas de arena</small><h1 class="serif" style="font-size:93px">Desierto</h1>')+base('Crónica de viaje','Leer historia'),
 detail(8,'Crónica de viaje','Tras la luz','Al amanecer las dunas cambian de forma. Caminamos hasta el borde de la sombra.','Seguir leyendo','#452617','#ffefd8'),'', 'viaje editorial turismo');
 const sun='<div class="swivel" style="width:246px;height:246px;border-radius:50%;background:repeating-conic-gradient(var(--ink) 0 8deg,transparent 8deg 16deg);mask-image:radial-gradient(transparent 22%,#000 23%);-webkit-mask-image:radial-gradient(transparent 22%,#000 23%)"></div>';
 site('estudio','Cauce','Portafolio creativo','tilt','#ff542a','#151517','Pasa de un símbolo en movimiento al archivo de trabajo de un estudio de diseño.',
 nav('Cauce®','Proyectos|Contacto')+txt(332,54,250,sun,'')+txt(23,105,308,'<h1 class="big" style="font-size:68px">Diseño<br>en vivo.</h1>')+base('Estudio creativo','Identidad y web'),
 '<div class="cover" style="background:var(--ink);color:#101010">'+txt(28,40,544,'<h2 class="big">Proyectos</h2><div style="margin-top:40px">'+['Marca','Editorial','Digital'].map((s,i)=>'<div class="rule cl" style="border-color:#191919"><h3>'+s+'</h3><small>'+['Brava','Herbario','Onda'][i]+'</small></div>').join('')+'</div>')+'</div>','','agencia portfolio diseño gráfico');
 site('indice','Índice','Software y datos','rise','#b2fbd9','#101b19','Presenta una aplicación de métricas y abre el panel manteniendo el mismo color de acento.',
 nav('Índice','Producto|Precios')+txt(27,100,283,'<h1 style="font-size:56px">Datos en<br>orden.</h1><div style="margin-top:25px">'+label('Ver el panel')+'</div>')+txt(318,71,249,'<div class="lift" style="border:1px solid #ffffff26;border-radius:19px;background:#ffffff0c;padding:22px"><small class="mini">Actividad</small><h2 style="margin:13px 0">84 %</h2><div style="height:95px;display:flex;gap:9px;align-items:flex-end">'+repeat(8,i=>'<i style="border-radius:5px;width:20px;background:var(--ink);height:'+[31,42,29,51,43,66,60,91][i]+'px"></i>')+'</div></div>',''),
 txt(33,39,530,'<small class="mini">Resumen trimestral</small><h2 style="margin:20px 0">De un vistazo</h2><div class="cl">'+['Visitas','Pedidos','Sesiones'].map((x,i)=>'<div style="padding:22px;background:#ffffff10;width:31%;border-radius:18px"><small>'+x+'</small><h3 class="accent" style="margin:22px 0 10px">'+['6.200','324','1.207'][i]+'</h3><small>Este mes</small></div>').join('')+'</div>'),'', 'saas software app dashboard');
 site('archivo','Archivo','Fotografía de autor','parallax','#ffe5cd','#101010','Desplaza una mesa de fotografías para revelar una imagen seleccionada a pantalla completa.',
 nav('Archivo®','Serie Paisaje')+pic(0,23,87,169,193)+pic(8,212,67,172,224)+pic(5,403,87,169,193)+base('Portafolio','Paisajes'),
 cover(8)+txt(29,243,543,'<h2 class="serif" style="font-size:68px">Arena.</h2>'),'', 'fotografía galería portfolio artístico');

 const block=(id,...args)=>registerStory(id,'section',...args);
 block('menuSitio','Menú de portada','Navegación','unveil','#fff5d6','#151515','Expande la navegación editorial desde la cabecera sin perder el contexto del sitio.',
 cover(8)+nav('Nómada','Menú')+txt(29,212,451,'<h1 class="serif">Destinos.</h1>'),
 '<div class="cover" style="background:var(--ink);color:#2f1709">'+nav('Nómada','Cerrar')+txt(27,83,330,['Viajes','Crónicas','Nosotros'].map(x=>'<h2 class="serif rule">'+x+'</h2>').join(''))+pic(8,390,69,182,266,'round')+'</div>','','menú navegación hamburger cabecera fullscreen');
 block('portadaSitio','Portada editorial','Inicio','zoom','#ffad67','#181512','Convierte la foto de portada en un fondo que ocupa todo el ancho mientras el titular cambia de escala.',pic(4,188,26,227,307)+'<div class="central"><h1 class="serif enter" style="font-size:121px">Peonía</h1></div>'+base('Herbario','Ver portada'),
 cover(4)+txt(27,40,545,'<h1 class="serif">Peonía</h1>')+base('Una historia botánica','Descubrir'),'', 'hero fotografía imagen landing inicial');
 block('galeriaSitio','Tira de proyectos','Proyectos','slide','#ebe1d1','#121313','Desplaza las obras de un portafolio como una tira continua al avanzar por la página.',
 nav('Selección','Paisajes')+pic(5,28,70,311,228)+pic(8,358,70,294,228)+base('Océano','Glaciar'),
 nav('Selección','Paisajes')+pic(8,-54,70,292,228)+pic(0,257,70,319,228)+base('Glaciar','Cordillera'),'', 'galería carrusel slider scroll horizontal');
 block('antesSitio','Antes y después','Comparador','unveil','#f5f2ed','#212020','Muestra la misma fotografía antes y después del tratamiento de color con una máscara desplazable.',
 '<div style="position:absolute;inset:0;filter:grayscale(1) brightness(.73)">'+p(2)+'</div>'+txt(28,290,170,label('Original')),
 p(2)+txt(419,290,166,label('Luz cálida')),' .photo:before{animation:none}', 'comparación foto color filtro');
 block('productoSitio','Ficha de producto','Tienda','tilt','#d1f8bc','#19191b','Gira el producto hacia el lado y da espacio a sus especificaciones técnicas.',
 cover(3)+txt(25,25,235,'<h2 class="big">Velo 8</h2>')+base('Carbono','Ficha técnica'),
 pic(3,0,0,245,360)+txt(273,48,295,'<h2 style="margin:0 0 29px">Detalles</h2>'+['Cuadro · Carbono','Ruedas · 700 C','Transmisión · 12 v.'].map(x=>'<p class="rule">'+x+'</p>').join('')+label('Elegir modelo')),'','ecommerce ficha detalles tienda');
 block('valoresSitio','Cifras destacadas','Resultados','rise','#a5f6db','#102320','Introduce el titular y después las cifras de un informe con entradas escalonadas.',
 txt(38,67,526,'<small class="kicker">En cifras</small><h1 style="margin-top:37px;font-size:65px">Un año de<br>proyectos.</h1>'),
 txt(39,48,522,'<small class="kicker">Resultados del estudio</small><div class="cl" style="margin:67px 0 34px">'+['Obras','Ciudades','Premios'].map((x,i)=>'<div class="lift" style="animation-delay:-'+i+'.2s"><h1 class="accent big">'+[48,12,6][i]+'</h1><p>'+x+'</p></div>').join('')+'</div><p class="rule">Datos de ejemplo</p>'),'','números estadísticas métrica kpi');
 const about=(i)=>'<div class="cover" style="background:var(--ink);color:#301f16">'+pic(i?6:2,i?309:25,24,266,312)+txt(i?28:327,84,231,'<small class="kicker">Sobre nosotros</small><h2 class="serif" style="margin:23px 0">'+(i?'El oficio.':'El taller.')+'</h2><p>'+(i?'Trabajamos la arcilla en pequeñas series y damos forma a cada pieza a mano.':'Un espacio abierto a la luz y a la experimentación.')+'</p>')+'</div>';
 block('sobreSitio','Texto e imagen','Sobre nosotros','parallax','#efdfc6','#ebe0d6','Alterna el lado de la fotografía al avanzar entre los capítulos de una historia de marca.',about(0),about(1),'','historia about equipo');
 const plans=i=>txt(25,33,550,'<div class="cl"><h2>Planes</h2><small class="pill">'+(i?'Anual':'Mensual')+'</small></div><div class="cl" style="margin-top:33px">'+['Base','Equipo','Estudio'].map((s,j)=>'<div class="round" style="padding:19px;width:31%;background:'+(i===j?'var(--ink);color:#141618':'#ffffff13')+'"><small>'+s+'</small><h2 style="margin:23px 0">$'+(i?[8,16,32]:[10,20,40])[j]+'</h2><small>por mes</small><br>'+label('Elegir',false)+'</div>').join('')+'</div>');
 block('planesSitio','Tabla de precios','Suscripciones','rise','#b1f593','#19191b','Anima el cambio de mensual a anual manteniendo alineadas las columnas del plan.',plans(0),plans(1),'','precios planes pricing suscripción');
 const cita=(k,s,nom)=>pic(k,26,26,204,308,'round')+txt(261,61,301,'<small class="kicker accent">Voces del taller</small><h2 class="serif" style="font-size:34px;line-height:1.13;margin:25px 0">«'+s+'»</h2><small>'+nom+'</small>');
 block('resenasSitio','Carrusel de reseñas','Opiniones','slide','#ffbf69','#0c181a','Desliza la fotografía junto con su cita para mantener la relación entre las dos.',
 cita(6,'Las piezas cambian con la luz de la tarde.','Eva · Ceramista'),cita(2,'Una pausa que transforma la manera de mirar.','Teo · Fotógrafo'),'','testimonios reseñas opinión');
 const questions=i=>txt(35,43,524,'<h2 style="margin-bottom:32px">Preguntas frecuentes</h2>'+['¿Cuándo empieza el taller?','¿Necesito experiencia?','¿Qué incluye la reserva?'].map((x,k)=>'<div class="rule"><div class="cl"><b style="font-size:19px">'+x+'</b><span class="accent">'+(k===i?'−':'+')+'</span></div>'+(i===k?'<p style="margin-top:12px;color:#ccc">'+(i?'Puedes participar desde el primer nivel.':'Cada sábado a las diez de la mañana.')+'</p>':'')+'</div>').join(''));
 block('faqSitio','Preguntas frecuentes','Acordeón','rise','#f8ca7a','#141414','Abre una respuesta a la vez y anima la posición de las preguntas inferiores.',questions(0),questions(1),'','faq desplegable dudas');
 block('ctaSitio','Cierre de campaña','Conversión','zoom','#efffac','#161616','Reduce el paisaje para destacar la acción principal sin ocultar su contexto.',
 cover(5)+txt(24,216,551,'<h2 style="font-size:66px">Tu primera ola.</h2>'),detail(5,'Brava · Escuela','¿Listo para empezar?','Elige el horario de tu próxima sesión.','Reservar clase','#182b33','#f9f9f0'),'','cta botón contacto conversión');
 block('footerSitio','Pie de página','Contacto','parallax','#e9abfc','#121416','Descubre el pie de página por debajo del último bloque del portafolio.',pic(1,0,0,300,360)+pic(4,300,0,300,360)+'<div class="central"><h2 class="serif enter">Última serie</h2></div>',
 '<div class="cover" style="background:var(--ink);color:#1f1724">'+txt(27,30,542,'<small class="mini">Disponible para proyectos</small><h1 class="big" style="font-size:104px;letter-spacing:-.09em;margin:46px 0">Hablemos</h1><div class="cl rule"><p>hola@estudio.example</p><small>Estudio · Archivo · Inicio</small></div>')+'</div>','','footer contacto menú final');
}
const broadGroups={all:'Destacados',sites:'Sitios',blocks:'Secciones',fx:'Efectos'};
const broadPath={sites:'sitios',blocks:'secciones',fx:'efectos'};
function webGroup(id){
 const k=methods[id].category;
 if(k==='site')return 'sites';
 if(['section','labBlock','hero','scrolly','galleryFx','shopFx'].includes(k))return 'blocks';
 return 'fx'
}
function broadLabel(id){
 const m=methods[id],d=webFx[id];
 if(!d)return categories[m.category];if(id==='carga9')return 'Dashboard';if(id.startsWith('cristal'))return 'Cristal';
 return d.story?d.sub:categories[m.category];
}
function basicFilters(){
 const web=state.page==='web',subset=web?broadGroups:{all:'Todos',uiGroup:'Interfaz',uxGroup:'Experiencia'};
 const legacy=web&&state.cat!=='all'&&!Object.hasOwn(broadGroups,state.cat);
 const k=legacy?(state.cat==='all'?'all':state.cat==='fresh'?'fresh':state.cat):state.cat;
 const items=legacy?{[k]:k==='all'?'Resultados':k==='fresh'?'Nuevos':categories[k],...subset}:subset;
 filters.innerHTML=Object.entries(items).map(([key,value])=>'<button data-cat="'+key+'" aria-pressed="'+(key===state.cat)+'">'+value+'</button>').join('');
}
function webPlayTitle(id){const d=webFx[id];return d.story?stylesByName[chosenMotion(id)]:(d.css||d.preset)?'CSS':'Canvas'}
function applyStoryChoice(id,key,val){
 const o=storyOptions[id]||(storyOptions[id]={});o[key]=val;
 if(key==='motion'){
  const styleBox=$('.notes .motionNote');if(styleBox){styleBox.textContent=stylesByName[val];$('.notes .lead').textContent=storyLead(id)}
  $$('.notes ol li').forEach((li,i)=>li.textContent=steps9(id)[i]);
  for(const [el,player] of [...players])if(el.dataset.art===id){
    const tag=el.closest('.card')?.querySelector('[data-kind]');if(tag)tag.textContent=stylesByName[val];
    player.dispose?.();players.delete(el);el.shadowRoot?.replaceChildren();paint(el);players.get(el)?.pause?.()
  }
 }
}
function storyInfo(id){
 const d=webFx[id];
 if(!d?.story)return '';
 const labels=storyLabels(id);
 return '<h3>Recorrido</h3><p class="storyTrail"><span>'+html(labels[0])+'</span><span>'+html(labels[1])+'</span></p>'
}
const imagesData={},imagesLoading={};
function assetFile(id){if(id==='filterChip'||id==='wire')return 'autor12.webp';if(scenes[id]?.css?.includes('casos13.webp'))return 'casos13.webp';return webFx[id]?.asset||(webFx[id]?.story?photoURL:'')}
function fileImage(id,inline){
 const source=assetFile(id);
 return inline&&imagesData[source]||(typeof document==='undefined'?source:new URL(source,document.baseURI).href)
}
function loadPhotos(name=photoURL){
 if(!imagesLoading[name]){
  imagesLoading[name]=fetch(name,{cache:'force-cache'}).then(r=>{
   if(!r.ok)throw Error('Imagen no disponible');
   return r.blob()
  }).then(b=>new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onload=()=>{imagesData[name]=reader.result;resolve(reader.result)};
   reader.onerror=reject;reader.readAsDataURL(b)
  })).catch(()=>{delete imagesLoading[name];return ''})
 }
 return imagesLoading[name]
}
function assignPreview(frame,id,value){
 const run=()=>{if(frame.isConnected)frame.srcdoc=previewDoc(id,value)};
 const file=assetFile(id);if(file&&!imagesData[file])loadPhotos(file).then(run);else run()
}
function motionPick(id){
 return '<label class="motionPick"><span>Movimiento</span><select aria-label="Movimiento" id="styleChoice">'+Object.entries(stylesByName).map(([k,n])=>'<option value="'+k+'" '+(k===chosenMotion(id)?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'
}
function configureStory(id,iframe){
 const d=webFx[id];if(!d?.story)return;
 const scr=document.createElement('div');scr.className='timelineCtrl';
 scr.innerHTML='<label for="timelineSeek">Recorrer</label><input id="timelineSeek" type="range" min="0" max="100" value="0" aria-label="Recorrer la animación"><span>Final</span>';
 $('.controlLine').before(scr);
 const track=$('input',scr);
 track.oninput=()=>{iframe.contentWindow.postMessage({seek:+track.value/100},'*')};
 iframe.addEventListener('load',()=>{track.value='0'});
 $('#styleChoice').onchange=e=>{
  applyStoryChoice(id,'motion',e.target.value);
  drawPlay(true);
  $('#styleChoice').focus({preventScroll:true});
 };
}


// Dirección fotográfica de la serie. Cada proyecto usa su propio conjunto y orden de planos.
{
 const gallery={"onda":["estampas11",[2]],"sobreSitio":["estampas11",[3,4]],"portadaSitio":["editorial11",[7]],"menuSitio":["archivo011",[1]],"galeriaSitio":["archivo011",[4,1,2]],"antesSitio":["archivo211",[5]],"productoSitio":["archivo211",[8]],"resenasSitio":["equipo11",[6,3]],"ctaSitio":["archivo011",[0]],"footerSitio":["archivo211",[0,3]],"archivo":["prisma",[3,4,6]]};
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
