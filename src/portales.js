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
