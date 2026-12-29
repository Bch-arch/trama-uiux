(()=>{const siteIds=[],blockIds=[];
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

"use strict";
{
 const f=(k,css='inset:0',cl='')=>'<div class="f '+cl+'" style="'+css+'">'+storyPhoto(k)+'</div>';
 const hero=(brand,meta,word,cta)=>`<div class="fila"><b>${brand}</b><small>${meta}</small><strong>↗</strong></div><div class="texto enter"><h1>${word}</h1><span>${cta}　↗</span></div>`;
 const info=(no,title,sub)=>`<div class="ficha enter"><small>${no}</small><h2>${title}</h2><p>${sub}</p><i>↗</i></div>`;
 const base=`.pan .f{position:absolute;overflow:hidden}.pan .fila{position:absolute;inset:20px 25px auto;display:flex;align-items:center;justify-content:space-between;z-index:3}.fila b{font-size:23px}.fila small,.ficha small{letter-spacing:.075em;font:13px monospace}.texto{position:absolute;inset:auto 27px 35px;z-index:2}.texto h1{font-size:72px;line-height:.92;letter-spacing:-.072em;font-weight:600}.texto span{margin-top:22px;width:max-content;border-radius:33px;font:17px Arial;letter-spacing:-.03em;background:var(--ink);color:#111;padding:12px 20px}.pan.second{background:#f5f3ef;color:#19191b}.ficha{position:absolute;inset:0 0 0 53%;padding:50px 22px 40px;display:flex;flex-direction:column;justify-content:center}.ficha h2{margin:15px 0 14px;font-size:44px}.ficha p{font-size:17px;line-height:1.36}.ficha>i{margin-top:19px;font-size:25px}.fo{inset:16px 48% 16px 16px;border-radius:12px}.pan .velo{position:absolute;inset:0;background:linear-gradient(0deg,#0008,transparent 85%)}`;
 function add(id,title,sub,motion,ink,bg,goal,a,b,css,ref='motionIn'){
  registerStory(id,'site',title,sub,motion,ink,bg,goal,a,b,base+css,'portada animada campaña '+sources[ref][0]);
  methods[id].ref=ref;webFx[id].duration=6.8;
 }
 const veil='<div class="velo"></div>';
 add('cumbre','Cumbre','Paisaje por planos','parallax','#d5fe53','#111','Separa la línea de montañas del cielo y acerca el relieve antes de revelar el itinerario.',
 f(3)+f(3,'inset:0','pico')+veil+hero('Norte®','ANDES　/　4.870 M','Por encima<br>del ruido.','Ver la ruta'),
 f(7,'','fo')+info('TRAVESÍA 02','Cruzar<br>la puna.','Siete días a pie entre los valles secos y las dunas del altiplano.'),
 `.pico{clip-path:polygon(0 62%,24% 29%,45% 53%,70% 21%,100% 60%,100% 100%,0 100%);animation:relieve var(--time) ease-in-out infinite}.texto h1{font-size:65px}@keyframes relieve{0%,100%{transform:translateY(15%) scale(1.08)}30%,74%{transform:translateY(0) scale(1.01)}}`);
 add('galeriaCompra','Edición','Obra y compra','tilt','#ffb874','#35322a','Traslada una obra desde el catálogo hasta la ficha de compra y deja el precio junto a la imagen.',
 f(3,'inset:0')+veil+f(5,'top:51px;right:62px;width:206px;height:256px','lienzo')+hero('OBRA','SERIE NUMERADA','Botánica','Explorar'),
 f(5,'','fo lienzo')+info('03 / 50','Amapola','Papel de algodón · 40 × 60 cm<br>Edición firmada<br><br><b>85 USD　　Añadir +</b>'),
 `.lienzo{border:10px solid #fffcf3;box-shadow:0 18px 31px #210f0766}.first .lienzo{animation:marco var(--time) ease-in-out infinite}.texto h1{font:italic 69px Georgia;letter-spacing:-.06em}@keyframes marco{0%,100%{transform:rotate(9deg) translateY(11px)}34%,77%{transform:rotate(-4deg) translateY(-8px)}}`);
 const telefono=(k,txt,i)=>f(k,'--k:'+i+';left:'+(301+i*85)+'px','cel')+'<small class="lbl" style="left:'+(315+i*85)+'px">'+txt+'</small>';
 add('taza','Tueste','Aplicación en tres pantallas','slide','#ffcf86','#572f25','Despliega tres pantallas de una tienda y cambia a la vista de pedido con un desplazamiento lateral.',
 telefono(7,'',0)+telefono(4,'',1)+telefono(5,'',2)+hero('Tueste.','CAFÉ DE ALTURA','Pide a<br>tu ritmo.','Ver la app'),
 f(5,'','fo')+info('TU PEDIDO','Café en<br>camino.','Un solo gesto para elegir tu mezcla y programar la entrega.'),
 `.cel{width:119px;height:234px;top:70px;border:5px solid #191717;border-radius:21px;box-shadow:0 12px 23px #21060566;animation:app var(--time) cubic-bezier(.22,.8,.23,1) calc(var(--k)*.095s) infinite both}.cel:before,.cel:after{position:absolute;z-index:2;content:'';top:6px;left:34px;height:10px;width:40px;background:#111;border-radius:8px}.cel:after{content:'+  Añadir';top:auto;bottom:11px;left:8px;width:92px;height:27px;font:13px/27px Arial;background:#fff;color:#111;border-radius:12px;text-align:center}.texto h1{font-size:61px}@keyframes app{0%,100%{transform:translate(calc((1 - var(--k))*80px),85px) rotate(22deg)}27%,76%{transform:translateX(-16px) translateY(calc(var(--k)*-11px)) rotate(calc((var(--k) - 1)*11deg))}}`);
 add('clubFlor','Flora','Suscripción con pétalos','rise','#ffdeac','#170d1b','Abre una flor en el centro de la portada y convierte la invitación en una respuesta de suscripción.',
 f(4)+veil+hero('Flora®','CARTAS DE TEMPORADA','Una flor<br>cada lunes.','Suscribirme'),
 f(4,'','fo')+info('LISTA DE CORREO','Ya estás<br>dentro.','Recibirás tu primera carta el lunes. Puedes salir de la lista cuando quieras.'),
 `.first .f{animation:florece var(--time) ease-in-out infinite}.texto h1{font:italic 66px/.94 Georgia;letter-spacing:-.06em}.second .fo{border-radius:50% 50% 5px 5px}@keyframes florece{0%,100%{transform:rotate(-17deg) scale(1.8)}39%,80%{transform:rotate(7deg) scale(1.2)}}`);
 add('boletinSur','Costa','Formulario sobre el paisaje','unveil','#daff56','#12393e','Haz aparecer la invitación al boletín sobre una ola y muestra la confirmación en la misma posición.',
 f(1)+veil+hero('SUR /','NOTAS DE VIAJE','Sal al mar.','tu@correo.com　　　　　'),
 f(1)+veil+hero('SUR /','NOTAS DE VIAJE','¡Buen viaje!','Suscripción confirmada'),
 `.second{color:white!important}.texto span{animation:sus var(--time) cubic-bezier(.15,.95,.23,1.4) infinite both}.first .texto span{background:white;color:#333}@keyframes sus{0%,100%{transform:scale(.79) translateY(22px)}16%,79%{transform:scale(1) translateY(0)}}`);
 add('auricular','Frecuencia','Producto y especificaciones','zoom','#d6efc8','#111','Acerca el producto y revela las cifras de autonomía con barras que crecen a distinta velocidad.',
 f(0)+veil+hero('Frecuencia®','MODELO 02','Sin ruido.','Ver rendimiento'),
 f(0,'','fo')+info('BATERÍA','48 horas.','Reproducción<i class="med"></i>Con cancelación<i class="med alt"></i>'),
 `.pan.second{background:#151517;color:#fff}.pan .med{display:block;height:11px;background:var(--ink);border-radius:20px;margin:9px 0 18px;animation:carga var(--time) ease-in-out infinite;transform-origin:left}.med.alt{width:68%}@keyframes carga{0%,43%,100%{transform:scaleX(.07)}64%,83%{transform:scaleX(1)}}`);
 webFx.galeriaCompra.asset='estampas11.webp';
 for(const id of ['cumbre','auricular','taza','boletinSur','clubFlor'])webFx[id].asset='revista11.webp';
 const latest=siteIds.splice(-6);siteIds.splice(2,0,latest[0],latest[2],latest[1]);siteIds.splice(9,0,...latest.slice(3))
}

"use strict";
{
 const photo=k=>'<div class="photo" style="--px:'+([.53,50,99.47][k%3])+'%;--py:'+([.53,50,99.47][Math.floor(k/3)])+'%"></div>';
 const nav=(brand,meta)=>`<header class="nav"><b>${brand}</b><small>${meta}</small><i>↗</i></header>`;
 const add=(id,name,sub,motion,accent,bg,goal,a,b,css,asset=false)=>{registerStory(id,'site',name,sub,motion,accent,bg,goal,a,b,`.pan{font-family:Arial,sans-serif}.pan .photo:before{animation:slowDrift 8s ease-in-out infinite alternate}@keyframes slowDrift{to{transform:scale(1.14) translate(1%,-1%)}}.pan .nav{position:absolute;left:25px;right:25px;top:19px;z-index:4;display:flex;align-items:center;justify-content:space-between}.pan .nav b{font-size:19px;letter-spacing:-.05em}.pan .nav small{font:11px monospace;letter-spacing:.09em}.pan .nav i{font-style:normal;font-size:20px}.pan .foot{position:absolute;bottom:20px;left:25px;right:25px;display:flex;justify-content:space-between;align-items:end;z-index:3}.pan .foot small{font:11px monospace;letter-spacing:.06em}.pan .big{font-size:86px;line-height:.78;letter-spacing:-.068em;font-weight:800}.pan .sub{font:13px monospace;letter-spacing:.06em;text-transform:uppercase}.pan .photo{position:absolute;inset:0}.pan .photo:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#0008,transparent 57%)}.pan .detail{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:35px 28px}.pan .detail h2{font-size:49px;line-height:.92;letter-spacing:-.075em;margin:12px 0}.pan .detail p{font:15px/1.4 Arial;max-width:255px}.pan .tag{font:11px monospace;letter-spacing:.07em;text-transform:uppercase}.pan .rule{height:1px;background:currentColor;opacity:.35;margin:18px 0;width:100%}.pan .spin{animation:spin 18s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`+css,'portada editorial estudio interacción '+name);if(asset)webFx[id].asset='estudio.webp';webFx[id].duration=7.4};
 add('altitudAutor','Altitud','Crónica de ascenso','parallax','#ff5b24','#101113','Una crónica de montaña cambia de imagen mientras una ruta SVG dibuja el ascenso y la cota continúa animada.',
 photo(0)+nav('ALTITUD / 07','CUADERNO DE CAMPO')+'<div class="shade"></div><svg class="route" viewBox="0 0 600 360"><path d="M42 277 C114 243 132 176 205 202 S298 278 349 192 435 156 547 65"/></svg><div class="elev">4 812 <small>M</small></div><div class="foot"><div><div class="big">Sobre<br>la línea.</div><small>ASCENSO NORTE　/　DÍA 06</small></div><span class="sub">56° 04′ N<br>91° 31′ E</span></div>',
 photo(0)+nav('ALTITUD / 07','BITÁCORA')+'<div class="detail"><small class="tag">TRAMO 06　·　AMANECER</small><h2>El aire se<br>vuelve breve.</h2><p>La última arista aparece naranja antes que el valle. Un paso más, luego otro: el mapa se vuelve horizonte.</p><div class="rule"></div><small class="tag">DISTANCIA　12,4 KM　 /　 DESNIVEL　+980 M</small></div><div class="foot"><small>01 — 06　　● ○ ○ ○</small><small>ABRIR DIARIO ↗</small></div>',
 `.first{color:#fff}.first .route{position:absolute;inset:0;width:100%;height:100%;z-index:2;fill:none;stroke:#ff612e;stroke-width:2}.route path{stroke-dasharray:650;stroke-dashoffset:650;animation:trace 7.4s ease-in-out infinite}.elev{position:absolute;right:28px;top:83px;z-index:2;color:white;font:800 25px monospace}.elev small{font-size:11px}.first .big{font-size:76px}.first .foot{animation:riseText 7.4s ease-in-out infinite}@keyframes trace{0%,8%{stroke-dashoffset:650}53%,100%{stroke-dashoffset:0}}@keyframes riseText{0%,100%{transform:translateY(5px)}45%,75%{transform:translateY(0)}}.second{background:#171719;color:#f3eee8}.second .detail{padding-right:185px}.second .detail:after{content:'4 812 m';position:absolute;right:24px;top:50%;font:700 14px monospace;writing-mode:vertical-rl;color:#ff5b24}`);
 add('especimenAutor','Tipo / 04','Fundición tipográfica','slide','#e7ff42','#f3f2ed','Un espécimen tipográfico enorme se transforma en una ficha de glifos con movimiento constante en ambas vistas.',
 nav('T / F','VARIABLE DISPLAY')+'<div class="spec"><div class="letter">Aa</div><div class="axis">WEIGHT <b>438</b>　↗</div></div><div class="foot"><div><div class="sub">FAMILIA 04　/　LATIN</div><div class="big">Morrow</div></div><small>DESLIZA PARA VER GLIFOS ↘</small></div>',
 nav('T / F','GLYPH INDEX')+'<div class="glyphs">'+['Aa','Bb','Cc','Dd','Ee','Ff','Gg','Hh','012','&!?'].map((v,i)=>`<div style="--i:${i}">${v}<small>${String(i+1).padStart(2,'0')}</small></div>`).join('')+'</div><div class="foot"><div><div class="sub">MORROW VARIABLE</div><div class="big">438 / 900</div></div><small>10 GLYPHS　·　42 LANGUAGES</small></div>',
 `.first{background:#f3f2ed;color:#171717}.first .spec{position:absolute;inset:68px 24px 90px;border:1px solid #17171722;display:grid;place-items:center;overflow:hidden}.letter{font-size:250px;font-weight:500;letter-spacing:-.065em;line-height:1;animation:fontShift 7.4s ease-in-out infinite}.axis{position:absolute;bottom:12px;left:14px;font:10px monospace;letter-spacing:.07em}.axis b{display:inline-block;animation:weight 7.4s ease-in-out infinite}@keyframes fontShift{0%,100%{font-weight:300;transform:scaleX(.9)}45%,75%{font-weight:900;transform:scaleX(1.02)}}@keyframes weight{50%{transform:translateX(31px)}}.first .foot{background:#f3f2ed}.first .big{font-size:50px}.second{background:#171717;color:#f2f0eb}.second .glyphs{position:absolute;left:26px;right:26px;top:67px;bottom:90px;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(2,1fr);border-top:1px solid #ffffff44;border-left:1px solid #ffffff44}.glyphs>div{position:relative;border-right:1px solid #ffffff44;border-bottom:1px solid #ffffff44;display:grid;place-items:center;font-size:32px;animation:glyphPulse 2.6s ease-in-out calc(var(--i)*-.18s) infinite alternate}.glyphs small{position:absolute;top:6px;left:7px;font:9px monospace;color:#d8ff42}@keyframes glyphPulse{to{transform:translateY(-3px);color:#d8ff42}}.second .big{font-size:46px}`);
 add('orbitaAutor','Órbita','Cámara compacta','zoom','#b0c0b5','#e8e7e5','Una cámara compacta pasa de la vista de producto al detalle del objetivo.',
 photo(2)+nav('ÓRBITA','CÁMARA / 01')+'<div class="brackets"></div><div class="foot"><div><div class="sub">CAPTURA TODO.</div><div class="big">Pocket<br>Light.</div></div><small>18.4 MP　·　4K</small></div>',
 nav('ÓRBITA','PRECISIÓN / 01')+'<div class="detail"><small class="tag">ÓPTICA ASFÉRICA　/　01</small><h2>Pequeña<br>por fuera.</h2><p>Un cuerpo de aluminio pulido, lente luminosa y control directo en la palma.</p><div class="rule"></div><small class="tag">F/1.8　·　24–70 MM　·　218 G</small></div><div class="lensDetail">'+photo(2)+'</div><div class="foot"><small>VER ESPECIFICACIONES ↗</small><small>01 / 04</small></div>',
 `.pan{background:#efefee;color:#171817}.pan .nav,.pan .foot{color:#141613}.first .photo{inset:0 -60px 0 130px;mask-image:linear-gradient(90deg,transparent,#000 25%);-webkit-mask-image:linear-gradient(90deg,transparent,#000 25%)}.first .photo:after{display:none}.first .big{font-size:68px}.first .foot .sub{color:#455047}.first .brackets{position:absolute;inset:89px 59px 76px auto;width:205px;background:linear-gradient(white,white) left top/20px 2px,linear-gradient(white,white) left top/2px 20px,linear-gradient(white,white) right bottom/20px 2px,linear-gradient(white,white) right bottom/2px 20px;background-repeat:no-repeat;animation:focusCamera 3s ease-in-out infinite}@keyframes focusCamera{50%{transform:scale(.78)}}.second .lensDetail{position:absolute;right:20px;top:62px;width:236px;height:236px;border-radius:50%;overflow:hidden;box-shadow:0 15px 30px #1114}.lensDetail .photo{inset:-74% -45% -48% -85%}.second .detail{padding-right:225px}.second .detail h2{font-size:48px}`);webFx.orbitaAutor.asset='editorial11.webp';

 add('tableroAutor','Tablero','Temporada de velocidad','unveil','#d9ff32','#111315','Una composición deportiva de franjas y dorsal enorme da paso a resultados con telemetría animada.',
 photo(1)+nav('TABLERO / RACE','RUTA　/　06')+'<div class="stripes"></div><div class="number">08</div><div class="tele">+0.082<br><small>SECTOR 02</small></div><div class="foot"><div><div class="sub">FULL THROTTLE / NO. 08</div><div class="big">All<br>focus.</div></div><small>LIVE TIMING　●</small></div>',
 nav('TABLERO / RACE','OFFICIAL CLASSIFICATION')+'<div class="results"><div class="resHead">POS <span>DRIVER</span><b>TIME</b></div>'+[['01','A. MORENO','1:32.048'],['02','J. PARK','+0.082'],['03','L. COSTA','+0.314'],['04','R. KIM','+0.621']].map((r,i)=>`<div class="res" style="--i:${i}"><strong>${r[0]}</strong><b>${r[1]}</b><small>${r[2]}</small></div>`).join('')+'</div><div class="foot"><small>RACE DATA　/　LAP 48 OF 52</small><small>SESSION COMPLETE ↗</small></div>',
 `.first{color:#f4f2ed}.first .photo:after{background:linear-gradient(90deg,#0005,#0001 70%),linear-gradient(0deg,#0009,transparent 65%)}.stripes{position:absolute;left:250px;top:0;bottom:0;width:320px;transform:skew(-17deg);background:repeating-linear-gradient(90deg,transparent 0 18px,#d9ff32 18px 24px,transparent 24px 42px);opacity:.9;animation:stripes 4s ease-in-out infinite alternate}.number{position:absolute;right:28px;top:64px;font:900 178px/1 Arial;letter-spacing:-.065em;color:#d9ff32;mix-blend-mode:screen;animation:number 3.7s ease-in-out infinite alternate}.tele{position:absolute;right:25px;bottom:115px;z-index:2;font:700 19px monospace;text-align:right}.tele small{font-size:9px;letter-spacing:.1em}@keyframes stripes{to{transform:skew(-17deg) translateX(-24px)}}@keyframes number{to{transform:translateY(8px) scale(.97)}}.first .big{font-size:66px}.second{background:#141719;color:#f3f2eb}.second .results{position:absolute;top:84px;left:27px;right:27px}.resHead,.res{display:grid;grid-template-columns:45px 1fr 95px;align-items:center}.resHead{padding:8px 0;border-bottom:1px solid #ffffff55;font:10px monospace;letter-spacing:.08em}.resHead span{grid-column:2}.resHead b{text-align:right}.res{height:47px;border-bottom:1px solid #ffffff25;animation:rowIn 3.2s ease-in-out calc(var(--i)*.17s) infinite alternate}.res strong{color:#d9ff32;font:600 12px monospace}.res b{font-size:15px;letter-spacing:.02em}.res small{text-align:right;font:11px monospace;color:#bdc4bd}@keyframes rowIn{to{transform:translateX(5px);color:#d9ff32}}.second .foot{color:#d9ff32}` ,true);
 add('cocinaAutor','Cosecha','Comida honesta, cada día','rise','#f2db63','#f5f0e3','La cámara recorre el plato y da paso al menú de temporada con los precios alineados.',
 photo(2)+nav('COSECHA','COCINA DE TEMPORADA')+'<div class="cut">Come<br>verde.</div><div class="foot"><div class="sub">MENÚ DEL DÍA　/　HECHO AQUÍ</div><small>PLANT BASED　↗</small></div>',
 nav('COSECHA','MENÚ / 05 JUN')+'<div class="menu"><div class="tag">HOY EN LA MESA</div><h2>Fresco,<br>sin prisa.</h2><div class="item"><span>01　Tazón de estación</span><b>12</b></div><div class="item"><span>02　Pan de hierbas</span><b>6</b></div><div class="item"><span>03　Jugo prensado</span><b>5</b></div><p>Vegetales cercanos · aceite de oliva · limón</p></div><div class="stamp">€<br><b>23</b></div><div class="foot"><small>MENÚ COMPLETO ↗</small><small>COCINADO CON CUIDADO</small></div>',
 `.first{background:#141a0c;color:#fffce9}.first .photo:after{background:linear-gradient(90deg,#0011005c,transparent 80%)}.cut{position:absolute;left:24px;bottom:72px;font:italic 74px/.84 Georgia;letter-spacing:-.065em;color:#f2f2c7;animation:cutMove 4.2s ease-in-out infinite alternate}.first .foot{z-index:3;color:#fffce9}.first .nav i{color:#dbcc9e}@keyframes cutMove{to{transform:translateX(7px)}}.second{background:#f5f0e3;color:#1e2923}.second .menu{position:absolute;left:27px;right:80px;top:76px}.second .menu h2{font-size:52px;margin:8px 0 16px}.second .item{display:flex;justify-content:space-between;border-top:1px solid #26392b55;padding:9px 0;font:13px Arial}.second .item b{font:12px monospace;color:#bb603f}.second .menu p{font:11px monospace;margin-top:12px;color:#697466}.stamp{position:absolute;right:19px;top:158px;width:54px;height:54px;border:1px solid #c96842;border-radius:50%;display:grid;place-content:center;text-align:center;color:#b95f40;font:11px monospace;animation:spin 16s linear infinite}.stamp b{font-size:17px}.second .foot{color:#36503a}`);
 webFx.cocinaAutor.asset='revista11.webp';
}

// Dirección fotográfica de la serie. Cada proyecto usa su propio conjunto y orden de planos.
{
 const gallery={"altitudAutor":["archivo011",[2]],"tableroAutor":["editorial11",[6]]};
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

})();