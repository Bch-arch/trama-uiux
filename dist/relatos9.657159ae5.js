
'use strict';
{
 const p=(k,x=0,y=0,w=600,h=360,cls='')=>`<div class="photo ${cls}" style="inset:${y}px auto auto ${x}px;width:${w}px;height:${h}px;--px:${[.55,50,99.45][k%3]}%;--py:${[.55,50,99.45][Math.floor(k/3)]}%"></div>`;
 const txt=(x,y,s,str,c='#fff',cls='')=>`<h2 class="${cls}" style="position:absolute;left:${x}px;top:${y}px;font-size:${s}px;color:${c};line-height:.92">${str}</h2>`;
 const tag=(x,y,str,c='#fff')=>`<small class="mini" style="position:absolute;left:${x}px;top:${y}px;color:${c}">${str}</small>`;
 const shade='<div class="shade"></div>', paper='#f3ede0',K='#231e1b',M='#7effb5',s='<div class="hud">01 &nbsp; ━━━ &nbsp; 02</div>';
 const nav=(label,end)=>`<div class="head9"><b>${label}</b><small>${end}</small></div>`;
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 function make(id,name,sub,move,ink,bg,goal,a,b,css,steps){
  registerStory(id,'site',name,sub,move,ink,bg,goal,a,b,
  `.head9{position:absolute;display:flex;justify-content:space-between;align-items:center;inset:18px 23px auto;font-size:21px}.head9 small{font:11px monospace;letter-spacing:.05em}.hud{position:absolute;left:219px;width:162px;text-align:center;bottom:20px;background:#101211b0;border:1px solid #ffffff6b;border-radius:44px;backdrop-filter:blur(12px);color:#fff;font:13px monospace;padding:10px}.pan h2{font-family:Arial,sans-serif;font-weight:700;letter-spacing:-.069em}.pan .serif{font-family:Georgia,serif;font-weight:400;letter-spacing:-.062em}.wake{animation:travel9 5.4s ease-in-out infinite alternate}.slow{animation:riseUp9 4.5s ease-in-out infinite alternate}@keyframes travel9{to{transform:scale(1.22) translateX(-3%)}}@keyframes riseUp9{to{transform:translateY(-23px)}}`+css,'samana studio inmersivo cine storytelling scroll 3D');
  webFx[id].asset='mundos.webp';methods[id].ref=['ritual9','prado9','carmesi9'].includes(id)?'postSamana':['hola9'].includes(id)?'samana9':'samWorks';
  methods[id].steps=steps.split('~');webFx[id].personal=true
 }
 make('prado9','Jardín flotante','Paralaje con pétalos','parallax','#ffdae7','#2b504a','Conserva el control inferior en el mismo punto mientras atraviesas dos profundidades.',
 p(0)+txt(138,111,107,'Edén', '#115942','serif enter')+repeat(9,i=>`<i class="petal" style="--i:${i};left:${11+68*i}px"></i>`)+s,
 p(0,0,0,600,360,'wake')+shade+txt(27,64,78,'Un lugar<br>para volver.',K,'serif enter')+s,
 '.petal{position:absolute;top:-24px;width:24px;height:15px;border-radius:100% 20%;background:linear-gradient(35deg,#ce6c89,#ffd6f0);animation:petal9 4.7s linear calc(var(--i)*-.57s) infinite}.petal:nth-child(odd){width:13px;height:8px;animation-duration:6.2s}@keyframes petal9{to{transform:translate(-76px,422px) rotate(490deg)}}',
 'Deja el paisaje detrás de un título centrado.~Anima cada pétalo con un retraso de −0,57 s.~Repite el control .hud en la misma posición en las dos vistas.');
 make('ritual9','Trazo en la marea','Máscara de trazo','zoom','#daffca','#0c5e60','Dibuja un círculo sobre el agua y úsalo como acceso a otro entorno.',
 p(2)+shade+`<svg style="position:absolute;inset:0" viewBox="0 0 600 360"><path pathLength="1" d="M306 267 C178 286 201 90 303 78 S421 249 315 267" stroke="white" fill="none" stroke-width="4"/></svg>`+tag(251,167,'TRAZA UN CERO')+s,
 p(0)+txt(106,120,90,'Después',K,'serif enter')+s,
 '.first path{stroke-dasharray:1;animation:traza9 var(--time) cubic-bezier(.5,.05,.2,1) infinite}@keyframes traza9{0%,100%{stroke-dashoffset:1}31%,76%{stroke-dashoffset:0}}.second .photo{animation:oval9 var(--time) ease infinite}@keyframes oval9{0%,33%,100%{clip-path:circle(10%)}54%,82%{clip-path:circle(80%)}}',
 'Sitúa un trazado SVG sobre la imagen de mar.~Usa pathLength de 1 y anima stroke-dashoffset de 1 a 0.~Abre la escena siguiente con clip-path de 10 a 80 %.');
 make('carmesi9','Acto rojo','Telón y tipografía','unveil','#ffb5a1','#350102','Usa el telón como corte de una frase a la siguiente, sin desplazar el texto.',
 p(1,0,0,600,360,'wake')+nav('ACTO I','TEATRO   /   07')+txt(105,108,101,'Gesto.',paper,'serif enter')+s,
 p(1,0,-190,600,720,'slow')+shade+txt(26,181,75,'Un acto<br>de luz',paper,'serif enter')+tag(457,314,'RESERVAR  +'),
 '.first:after,.first:before{content:"";position:absolute;inset:0 60% 0 0;z-index:3;background:repeating-linear-gradient(90deg,#45040b,#c4131e 24px,#510612 51px);animation:telon var(--time) ease-in-out infinite}.first:after{left:60%;right:0;--dir:1}.first:before{--dir:-1}@keyframes telon{0%,100%{transform:translateX(calc(24% * var(--dir)))}30%,73%{transform:translateX(calc(104% * var(--dir)))}}',
 'Crea dos cortinas con el degradado de .first.~Mueve las mitades en direcciones contrarias con --dir.~Conserva la silueta como eje del segundo plano.');
 make('hola9','Saludos en cadena','Introducción multilingüe','rise','#d9ffdb','#07080b','Alterna saludos en cuatro idiomas antes de presentar el nombre del estudio.',
 ['Hola','Ciao','Salut','Olá'].map((word,i)=>`<h2 class="hello9" style="--i:${i}">${word}</h2>`).join('')+'<div class="avance"></div>',
 p(8)+shade+txt(27,228,87,'Nival®',paper,'enter')+nav('N / 01','ESTUDIO DE DISEÑO'),
 '.hello9{position:absolute;inset:121px 0 auto;text-align:center;font-size:98px!important;animation:h911 2.8s steps(1) infinite;animation-delay:calc(-.7s * var(--i))}@keyframes h911{0%,24.99%{opacity:1}25%,100%{opacity:0}}.avance{position:absolute;left:233px;right:233px;height:2px;bottom:40px;background:#fff3}.avance:after{content:"";display:block;height:2px;background:var(--ink);transform-origin:left;animation:line911 var(--time) linear infinite}@keyframes line911{0%{transform:scaleX(0)}36%,100%{transform:scaleX(1)}}',
 'Superpón cuatro palabras en el mismo contenedor.~Alterna su visibilidad cada 700 ms con steps(1).~Revela el estudio con una subida suave al terminar la barra.');
 make('origami9','Arista de papel','Volumen plegado','tilt','#d69250','#f0e6d8','Presenta una pieza de cerámica como un catálogo de pliegues.',
 p(3,175,0,425,360)+txt(21,85,86,'Plie<br>gue.',K,'serif enter')+tag(25,303,'PORCELANA  /  01',K),
 p(3,20,21,241,318)+txt(289,65,57,'Una<br>arista.',K,'serif')+tag(293,222,'ALTURA    280 MM',K)+tag(293,255,'BASE      120 MM',K)+'<i class="ruler"></i>',
 '.ruler{position:absolute;left:271px;top:25px;width:8px;height:307px;background:repeating-linear-gradient(0deg,#272019 0 1px,transparent 1px 9px);transform-origin:bottom;animation:regla 3s ease infinite alternate}@keyframes regla{from{transform:scaleY(.15)}}',
 'Separa el titular del objeto con espacio vacío.~Aplica perspectiva al giro de ambas caras.~Anima scaleY en .ruler para medir la altura desde la base.');
 make('nigiri9','Cinco bocados','Carta de autor','slide','#f48d53','#111',
 'Desliza la carta para ver cómo se compone un menú por estaciones.',
 p(4)+shade+nav('Maki.','MENÚ DE INVIERNO')+txt(22,236,88,'Bocado',paper,'serif enter')+tag(511,310,'01 / 05'),
 txt(23,30,39,'La secuencia',paper,'serif')+p(4,328,0,272,360)+['Arroz','Salmón','Sésamo','Huevas','Yuzu'].map((x,i)=>`<b class="dish" style="--i:${i}">0${i+1} &nbsp; ${x}</b>`).join(''),
 '.dish{position:absolute;top:calc(99px + var(--i)*47px);left:26px;width:265px;border-top:1px solid #fff3;padding-top:8px;animation:plate 3s ease-in-out calc(var(--i)*-.3s) infinite alternate}@keyframes plate{to{color:var(--ink);transform:translateX(21px)}}',
 'Ancla la foto y deja una columna libre para la carta.~Asigna su posición a cada plato con --i.~Desplaza y colorea cada fila con 0,3 s de diferencia.');

 make('pigmento9','Tono sobre tono','Cosmética interactiva','zoom','#b4352d','#f0d3cc','Aísla el producto en un círculo y deja que el color invada la vista de detalle.',
 p(5,181,0,419,360,'pig9')+tag(23,25,'03   /   COLOR',K)+txt(21,135,81,'Blush',K,'serif enter')+tag(27,309,'BASE + COLOR',K),
 p(5,0,0,300,360)+txt(327,70,60,'Rosa<br>té.',K,'serif')+repeat(4,i=>'<i class="sw9" style="left:'+(333+i*56)+'px;background:'+['#f1a090','#d4897c','#b45440','#903a29'][i]+';animation-delay:-'+i*.7+'s"></i>')+tag(334,308,'SELECCIONA UN TONO',K),
 '.sw9{position:absolute;top:240px;width:38px;height:38px;border-radius:50%;animation:sel9 2.8s infinite}@keyframes sel9{15%{box-shadow:0 0 0 3px #eee4dd,0 0 0 4px #222;transform:translateY(-8px)}}.pig9{animation:pig9 3s ease-in-out infinite alternate}@keyframes pig9{0%{clip-path:circle(39%)}to{clip-path:circle(72%)}}',
 'Enmarca la foto en un círculo con clip-path.~Amplía el radio del 39 % al 72 %.~Resalta cada muestra con un borde y un salto de 8 px.');
 make('levante9','Levante','Villas sobre el mar','parallax','#f8d397','#23231e','Desciende desde una postal de la villa a una planta con puntos de interés.',
 p(6)+shade+nav('LEVANTE','SUITES   /   RESERVAS')+txt(47,122,112,'La isla',paper,'serif enter')+s,
 p(6,0,0,343,360,'wake')+txt(370,72,58,'Villa<br>nº 3',paper,'serif enter')+tag(375,247,'TERRAZA SUR')+tag(375,285,'180 M²   /   4 PAX')+'<i class="pin9"></i>',
 '.pin9{position:absolute;left:131px;top:175px;background:white;border:4px solid #826f4e;width:21px;height:21px;border-radius:50%}.pin9:after{content:"";position:absolute;inset:-5px;border:1px solid white;border-radius:50%;animation:point9 2s ease infinite}@keyframes point9{to{opacity:0;transform:scale(2.7)}}',
 'Llena la primera vista con la foto y una capa de sombra.~Desplaza el plano más lejano a menor velocidad.~Expande el anillo de .pin9 sobre la terraza.');
 make('eje9','Eje vertical','Arquitectura y estructura','unveil','#9fcfff','#e3e0d9','Dos volúmenes suben a ritmos diferentes para construir una fachada.',
 '<div class="cropL">'+p(7)+'</div><div class="cropR">'+p(7)+'</div>'+txt(26,222,115,'Eje.',paper,'enter')+nav('E / 08','OBRA NUEVA'),
 txt(20,31,60,'Cota 48',K)+p(7,282,0,318,360)+tag(23,132,'HORMIGÓN ARMADO',K)+tag(23,161,'NÚCLEO DOBLE',K)+txt(19,276,53,'+128 m',K,'slow'),
 '.cropL,.cropR{position:absolute;inset:0;animation:sube9 3.8s cubic-bezier(.32,.07,.2,1) infinite alternate;clip-path:inset(0 50% 0 0)}.cropR{clip-path:inset(0 0 0 50%);animation-delay:-2.1s}@keyframes sube9{from{transform:translateY(19%) scale(1.04)}to{transform:translateY(0)}}',
 'Duplica la fotografía a tamaño completo.~Corta cada mitad con inset y retrasa la derecha 2,1 s.~Abre la ficha técnica desde el borde izquierdo.');
 make('cueva9','Interior azul','Túnel de hielo','zoom','#a1f9ff','#071b32','Una cámara atraviesa un túnel y encuentra una salida de luz sobre el mar.',
 p(8,0,0,600,360,'tunnel9')+shade+nav('INTERIOR','CAPÍTULO 01')+txt(24,221,81,'Bajo cero',paper,'serif enter')+tag(29,311,'HIELO   /   −08 °C'),
 p(2)+shade+txt(25,75,96,'Deshielo',paper,'serif enter')+tag(28,289,'CAPÍTULO 02   /   MAREA'),
 '.tunnel9{transform-origin:50% 61%;animation:travelCold var(--time) ease-in-out infinite}@keyframes travelCold{0%,100%{transform:scale(1)}50%,78%{transform:scale(2.25);filter:brightness(1.32)}}',
 'Fija transform-origin en la salida luminosa de la cueva.~Acerca la foto hasta 2,25 veces su tamaño.~Cruza las dos vistas mientras sube el brillo.');
}

