"use strict";
const graphite='#181818';
const studioPanel=`.deck{background:#242424;color:#f5f5f5;border:1.5px solid #ffffff15;border-radius:22px;box-shadow:0 10px 30px #0003;padding:26px}.deck p,.deck small{color:#bfbfbf}.deck .btn{color:#151515;background:#efefef;font-size:19px}.scene :focus-visible{outline:3px solid white;outline-offset:3px}`;
// Una sola superficie por efecto. El código también funciona al copiarlo como HTML independiente.
function drawField($,$$,surface){
 const el=$('canvas'),stage=$('.scene'),ctx=el.getContext('2d');
 const globe=el.hasAttribute('data-orb');
 const atRest=matchMedia('(prefers-reduced-motion: reduce)');
 const anchor=surface||stage;
 const dpi=surface?.8:Math.min(1.5,window.devicePixelRatio||1);
 el.width=600*dpi;el.height=360*dpi;ctx.scale(dpi,dpi);
 let x=0,y=0,frame=0;
 function draw(){
   const v=Number(getComputedStyle(stage).getPropertyValue('--v'));
   ctx.clearRect(0,0,600,360);ctx.fillStyle='#fff';
   if(!globe){
     for(let row=0;row<34;row+=surface?2:1){
       const p=row/33;
       for(let col=-2;col<=106;col+=surface?2:1){
         const u=col/104;const offset=6.2*u+p*1.86+x*1.25;
         const z=(.5+.5*Math.cos(6.5*u-2.7*p+.52+x));
         const sx=u*600;
         let sy=181+Math.sin(offset+.8)*v*.91+(p-.5)*109+Math.sin(12.6*u-2.1*p+1.5+x)*v*.34;
         sy+=y*64*Math.exp(-((u-.5-x*.36)**2)/.062);
         const k=(.19+.81*Math.pow(z,1.3))*(.45+.55*Math.sin(Math.PI*p));
         ctx.globalAlpha=.14+.85*k;ctx.beginPath();
         ctx.arc(sx,sy,(surface?1.48:1)*(.55+k*1.83),0,Math.PI*2);ctx.fill();
       }
     }
   }else{
     const glyphs='.:+=*o0#@';
     ctx.font='bold 10px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
     const r=v;
     for(let iy=-22;iy<=22;iy++)for(let ix=-34;ix<=34;ix++){
       const a=ix*8.4/r,b=iy*8.4/r,t=1-a*a-b*b;
       if(t<0)continue;
       const z=Math.sqrt(t),lon=Math.atan2(a,z)+x*2.3,lat=Math.asin(b)+y*.7;
       const shade=(Math.sin(5*lon+Math.sin(4*lat+lon))+Math.sin(10*lat+2*lon)+Math.cos(3*lon-6*lat)+Math.sin(7*lon-5*lat))*.125+.5;
       const light=.23+.58*(.5+(-a-b+z)*.26)+.24*shade;
       ctx.globalAlpha=Math.min(1,light*(shade>.47?1.22:.56));
       ctx.fillText(glyphs[Math.max(0,Math.min(8,Math.floor(shade*9)))],300+a*r,180+b*r);
     }
   }
 }
 function refresh(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}
 function move(e){
   if(atRest.matches)return;
   const r=el.getBoundingClientRect();
   x=Math.min(1,Math.max(-1,2*(e.clientX-r.left)/r.width-1));
   y=Math.min(1,Math.max(-1,2*(e.clientY-r.top)/r.height-1));
   refresh();
 }
 anchor.addEventListener('pointermove',move,{passive:true});
 anchor.addEventListener('pointerdown',move,{passive:true});
 anchor.addEventListener('pointerleave',()=>{x=0;y=0;refresh()});
 if(!surface){
   el.onkeydown=e=>{if(e.key==='ArrowLeft')x-=.12;else if(e.key==='ArrowRight')x+=.12;else if(e.key==='ArrowUp')y-=.12;else if(e.key==='ArrowDown')y+=.12;else return;e.preventDefault();refresh()};
   new MutationObserver(refresh).observe(stage,{attributes:true,attributeFilter:['style']});
 }
 draw();
 if(surface)return time=>{x=.55*Math.cos(time*1.18);y=.49*Math.sin(time*1.5);draw()};
}
const fieldStyle='canvas{display:block;width:600px;height:360px;outline-offset:-5px;touch-action:pan-y}canvas:focus-visible{outline:3px solid white;outline-offset:-5px}';
D('wave',graphite,'<canvas tabindex="0" aria-label="Onda de puntos. Usa las flechas para cambiar su forma."></canvas>',fieldStyle,'Amplitud|8|100|68|px',drawField,'Mueve el puntero o el dedo sobre la onda. También puedes enfocarla y usar las flechas.');
D('ascii','radial-gradient(ellipse at 49% 45%,#2458fc,#0a46de 65%,#093bc5)','<canvas data-orb tabindex="0" aria-label="Esfera de caracteres. Usa las flechas para girar."></canvas>',fieldStyle,'Radio|65|175|148|px',drawField,'Desliza el dedo sobre la esfera o usa las flechas para cambiar su orientación.');
D('reveal',graphite,`<button aria-label="Menos ruido. Más intención. Repetir animación"><span aria-hidden="true">${['Menos','ruido.','Más','intención.'].map((s,i)=>`<i style="--i:${i}">${s}</i>${i===1?'<br>':i===3?'':' '}`).join('')}<em></em></span></button>`,`
button{white-space:nowrap;color:#f6f6f6;text-align:left;font-size:57px;font-weight:560;line-height:1.07;letter-spacing:-.068em}
i{display:inline-block;font-style:normal}i:nth-of-type(3){color:#bcbcbc}i:nth-of-type(4){color:#a2a2a2}
em{display:inline-block;width:3px;height:.86em;background:#fff;vertical-align:baseline;margin-left:6px;transform:translateY(3px)}
@keyframes stepIn{0%{opacity:0;filter:blur(9px);transform:translateY(10px)}100%{opacity:1;filter:blur(0);transform:none}}
button.play i,:host(:hover) button:not(.ready) i{animation:stepIn .42s ease-out backwards;animation-delay:calc(var(--v)*var(--i)*1ms)}
button.play em,:host(:hover) button:not(.ready) em{animation:stepIn .29s backwards calc(var(--v)*4ms)}
button:focus-visible{outline:2px solid white;outline-offset:16px}`,'Pausa entre palabras|50|520|145|ms',function($){
 const b=$('button');
 const replay=()=>{b.classList.remove('play');void b.offsetWidth;b.classList.add('play')};
 b.classList.add('ready');b.onclick=replay;replay()
},'Pulsa la frase para repetir la animación con la pausa elegida.');
D('halo',graphite,`<button aria-pressed="false"><span>${icon('star',27)} <b>Reservar lugar</b></span></button>`,`
button{border-radius:60px;background:radial-gradient(circle calc(var(--v)*1px) at var(--x,32%) var(--y,4%),#fff,#9a9a9a 31%,#3b3b3b 88%);padding:2px;box-shadow:0 9px 30px #0006;color:#f4f4f4}
span{display:flex;align-items:center;gap:13px;border-radius:inherit;padding:25px 41px;background:radial-gradient(ellipse at var(--x,32%) var(--y,4%),#404040 0,#222 60%);font-size:27px}
button:focus-visible{outline:3px solid #eee;outline-offset:6px}button[aria-pressed=true] span{background:white;color:#121212}`,'Radio del brillo|40|320|159|px',function($){
 const b=$('button');
 b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',100*(e.clientX-r.left)/r.width+'%');b.style.setProperty('--y',100*(e.clientY-r.top)/r.height+'%')};
 b.onclick=()=>{const on=b.getAttribute('aria-pressed')==='false';b.setAttribute('aria-pressed',String(on));$('b').textContent=on?'Lugar reservado':'Reservar lugar'};
},'Pasa el cursor por el borde o pulsa el botón para probar la confirmación.');
D('maskText','#131313','<h2>Órbita</h2>',`
h2{color:#f5f5f5;font:bold 154px/1.23 Arial,sans-serif;letter-spacing:-.095em;padding-right:15px}
@supports (background-clip:text){h2{background:repeating-linear-gradient(calc(var(--v)*1deg),#fff,#aeaeae 19px,#555 31px,#eee 53px,#fff 64px,#818181 74px,#fafafa 86px);color:transparent;background-clip:text}}
@media (forced-colors:active){h2{color:CanvasText;background:none}}`,'Ángulo|0|180|127|°');
D('lens',graphite,`<div tabindex="0" aria-label="Lupa. Usa las flechas para moverla."><b>Forma</b><span aria-hidden="true">Forma</span></div>`,`
.scene div{width:530px;height:287px;display:grid;place-items:center;position:relative;color:white;touch-action:pan-y}
b,span{position:absolute;font:italic 600 159px Georgia,serif;letter-spacing:-12px}
span{width:100%;height:100%;font-size:260px;letter-spacing:-19px;display:grid;place-items:center;background:#eee;color:#181818;clip-path:circle(calc(var(--v)*1px) at var(--x,65%) var(--y,48%));overflow:hidden}
span i{font-style:inherit;white-space:nowrap;position:absolute;left:50%;top:50%;transform:translate(calc(-50% + var(--dx,0px)),calc(-50% + var(--dy,0px)))}
.scene div:focus-visible{outline:2px solid white}
`,'Radio de lupa|32|130|86|px',function($){
 const holder=$('div[tabindex]'),zoom=$('span');let x=.65,y=.48;
 const text=document.createElement('i');text.textContent=zoom.textContent;zoom.replaceChildren(text);
 function change(){
   x=Math.min(.98,Math.max(.02,x));y=Math.min(.98,Math.max(.02,y));
   holder.style.setProperty('--x',x*100+'%');holder.style.setProperty('--y',y*100+'%');
   holder.style.setProperty('--dx',(0.5-x)*530*.635+'px');holder.style.setProperty('--dy',(0.5-y)*287*.635+'px');
 }
 holder.onpointerdown=holder.onpointermove=e=>{let r=holder.getBoundingClientRect();x=(e.clientX-r.left)/r.width;y=(e.clientY-r.top)/r.height;change()};
 holder.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();x+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*.06;y+=(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*.08;change()};change()
},'Toca las letras o enfoca la imagen y mueve la lupa con las flechas.');

function horizon(i){
 const sky=['#6b7a94','#d5946f','#61978e'][i],base=['#263241','#402a29','#243937'][i],light=['#e2e9f5','#ffe5b9','#c9e4db'][i];
 return `<svg aria-hidden="true" viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="sky${i}" x2="0" y2="1"><stop stop-color="${base}"/><stop offset=".44" stop-color="${sky}"/><stop offset=".67" stop-color="${light}"/><stop offset=".96" stop-color="${base}"/></linearGradient></defs>
 <path fill="url(#sky${i})" d="M0 0H300V360H0Z"/>${repeat(44,k=>`<circle cx="${(k*71)%298}" cy="${(k*107)%127}" r="${k%5?.55:1.2}" fill="white" opacity=".75"/>`)}
 <circle cx="${[82,160,215][i]}" cy="${[105,122,99][i]}" r="${[36,55,26][i]}" fill="#fffcec"/>
 ${repeat(5,k=>`<path d="M-5 250 ${repeat(75,n=>`L${n*4.2} ${Math.round(168+34*k+22*Math.sin(n*.13+i*9+k*2)+13*Math.cos(n*.08+i*4+k)+6*Math.sin(n*.38+k)+3.6*Math.cos(n*2.3))} `)} V370H-5Z" fill="${k===4?'#0e1318':base}" opacity="${.25+k*.185}"/>`)}</svg>`;
}
const photoNames=['Luna baja','Última luz','Niebla'];
D('lightbox',graphite,`<section>${photoNames.map((name,i)=>`<button aria-label="Ampliar ${name}">${horizon(i)}</button>`).join('')}</section>
<dialog aria-labelledby="caption"><header><b id="caption"></b><button aria-label="Cerrar ampliación">${icon('close',24)}</button></header><div></div></dialog>`,`
section{display:flex;gap:calc(var(--v)*1px)}
section button{display:block;width:142px;height:184px;overflow:hidden;border-radius:14px;box-shadow:0 12px 26px #0004;transition:transform .3s}
section button:hover{transform:translateY(-8px)}section svg,dialog div svg{display:block;width:100%;height:100%}
dialog{border:none;border-radius:16px;background:#242424;color:#fff;padding:10px 14px;max-height:96dvh;overflow:hidden}
dialog::backdrop{background:#000c}dialog header{display:flex;justify-content:space-between;align-items:center;gap:15px;font-size:clamp(12px,4vw,20px);height:13dvh}
dialog div{height:64dvh;width:min(73vw,64dvh);border-radius:8px;overflow:hidden}
button:focus-visible{outline:2px solid white;outline-offset:4px}
`,'Separación|4|36|14|px',function($,$$){
 const d=$('dialog');$$('section button').forEach((el,i)=>el.onclick=()=>{
 $('dialog div').replaceChildren(el.firstChild.cloneNode(true));$('b').textContent=el.getAttribute('aria-label').replace('Ampliar ','');d.showModal();
 });$('header button').onclick=()=>d.close()
},'Amplía un paisaje y vuelve a la galería con el cierre o la tecla Escape.');
D('landing',graphite,`<section><div><small>ESTUDIO SONORO</small><h2>Tu próxima<br>sesión.</h2><button>Ver sesiones</button></div><article hidden><h3>Sesiones</h3><p>01 &nbsp; Eco</p><p>02 &nbsp; Ritmo</p><p>03 &nbsp; Ciudad</p><button>Volver</button></article><div aria-hidden="true" class="vinyl"></div></section>`,`
section{overflow:hidden;background:#f0eee8;width:480px;height:258px;padding:32px 30px;border-radius:13px;position:relative}
section>*{z-index:1;position:relative}small{font-size:12px;font-weight:700;letter-spacing:.16em}h2{font-size:45px;line-height:1;letter-spacing:-.065em;margin:13px 0 26px}
section button{color:#fff;background:#161616;padding:10px 17px;font-size:16px;border-radius:40px}
.vinyl{position:absolute;z-index:0;left:54%;top:0;background:radial-gradient(circle,#151515 2%,#f35839 2% 24%,transparent 24%),repeating-radial-gradient(circle,#0000 0 2px,#0006 3px 4px),conic-gradient(from 60deg,#111,#555,#111,#333,#111);height:calc(1px*var(--v));width:calc(1px*var(--v));border-radius:100%;transform:translateY(129px) translateY(-50%);box-shadow:0 10px 22px #0004}
article h3{margin-bottom:7px}article p{margin:5px 0;font-size:20px}article button{margin-top:10px}`,'Tamaño del disco|145|355|287|px',function($,$$){
 const toggle=()=>{const intro=$('section>div'),list=$('article');intro.hidden=!intro.hidden;list.hidden=!intro.hidden;$(list.hidden?'section>div button':'article button').focus({preventScroll:true})};$$('button').forEach(b=>b.onclick=toggle)
},'Abre la lista de sesiones y vuelve a la portada.');
D('lazy',graphite,`<section tabindex="0" aria-label="Paisajes con carga diferida">${photoNames.map((name,i)=>`<article><div class="frame">${i===0?horizon(i):'<template>'+horizon(i)+'</template>'}</div><b>${name}</b><small>${i?'En espera':'Lista'}</small></article>`).join('')}</section>`,`
section{width:405px;height:258px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#555 #222;color:#eee;border-radius:18px;background:#222}
article{margin:16px;padding-bottom:12px}b{font-size:19px}small{float:right;color:#cacaca}.frame{background:#353535;height:173px;border-radius:12px;overflow:hidden;margin-bottom:10px}
.frame svg{width:100%;height:100%;display:block}section:focus-visible{outline:2px solid white}`,'',function($,$$){
 const load=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const t=e.target.querySelector('template');if(t){t.replaceWith(t.content.cloneNode(true));e.target.nextElementSibling.nextElementSibling.textContent='Lista'}load.unobserve(e.target)}}),{root:$('section')});
 $$('.frame').forEach(el=>load.observe(el));
},'Desplázate dentro del panel. Las ilustraciones siguientes se insertan al entrar en la zona visible.');
D('infinite',graphite,`<section class="deck"><label><input type="checkbox" checked> Carga automática</label><div tabindex="0" role="region" aria-label="Lista de lecturas"><ol><li>Ritmo tipográfico</li><li>Iconos y formas</li><li>Diseño editorial</li><li>Sesiones remotas</li></ol><button>Ver más</button></div><small role="status">4 de 12 lecturas</small></section>`,studioPanel+`
.deck{width:397px}label{font-size:18px;display:flex;align-items:center;gap:7px}input{width:18px;height:18px;accent-color:white}
.deck div{height:171px;scrollbar-color:#777 #222;overflow:auto;overscroll-behavior:contain;margin:15px 0;scrollbar-width:thin;background:#1a1a1a;border-radius:14px;padding:7px 14px}
ol{margin:0;padding:0 0 0 29px;font-size:20px}li{padding:7px 1px}li::marker{color:#959595}button{padding:12px 6px;text-decoration:underline;font-size:18px}
`,'',function($){
 const list=['Entrevistas','Diseño móvil','Pruebas rápidas','Claridad','Color y contraste','Comunidades','Métricas','Próximos pasos'];
 let i=0;
 function add(){for(let n=0;n<4&&i<list.length;n++){let item=document.createElement('li');item.textContent=list[i++];$('ol').append(item)}$('small').textContent=(4+i)+' de 12 lecturas';if(i===8){$('button').disabled=true;$('button').textContent='Fin de la lista';observer.disconnect()}}
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&$('input').checked)add()},{root:$('section div')});observer.observe($('button'));
 $('input').onchange=()=>{if(!i||i<8){observer.disconnect();if($('input').checked)observer.observe($('button'))}};
 $('button').onclick=add
},'Desplázate por las lecturas o desactiva la carga automática para añadirlas a mano.');
D('lost',graphite,`<section><div><b>404</b><p>No encontramos esta página.</p><button class="btn">Ir al catálogo</button></div><div hidden><h2>Catálogo</h2><p>Portadas · Carteles · Tipografías</p><button class="btn">Repetir ejemplo</button></div></section>`,`
section{text-align:center;color:#eee}b{display:block;line-height:1;font-size:calc(1px*var(--v));font-weight:600;letter-spacing:-.11em;padding-right:.11em}
p{margin:16px 0 22px;font-size:22px;color:#ccc}.btn{background:white;color:#161616;border-radius:38px;font-size:18px}
`,'Tamaño del aviso|60|165|128|px',function($,$$){
 const views=$$('section div');$$('button').forEach((b,i)=>b.onclick=()=>{views[i].hidden=true;views[1-i].hidden=false;views[1-i].querySelector('button').focus({preventScroll:true})})
},'Prueba la salida al catálogo de ejemplo. Esta demostración solo muestra la interfaz.');
D('mega',graphite,`<nav class="deck" aria-label="Escuela"><button class="head" aria-expanded="true" aria-controls="links">Recursos ${icon('down',22)}</button><div id="links">${['Aprender','Practicar'].map((t,i)=>`<section><b>${t}</b>${(i?['Retos','Plantillas','Ejercicios']:['Cursos','Guías','Talleres']).map(n=>'<button>'+n+'</button>').join('')}</section>`).join('')}</div><p role="status"></p></nav>`,studioPanel+`
.deck{width:410px;padding:20px 27px}.head{display:flex;gap:18px;align-items:center;font-size:24px;font-weight:600}.head[aria-expanded=false] svg{transform:rotate(-90deg)}
#links{display:grid;grid-template-columns:1fr 1fr;gap:calc(1px*var(--v));margin-top:13px;padding:15px 0 3px;border-top:1px solid #444}
section button{display:block;font-size:19px;padding:5px 0}section button:hover{text-decoration:underline}section b{display:block;font-size:17px;color:#aaa;margin:0 0 7px}p:not(:empty){margin-top:15px}`,'Entre columnas|8|90|45|px',function($,$$){
 const root=$('.head'),links=$('#links');
 const change=v=>{links.hidden=!v;root.setAttribute('aria-expanded',String(v));if(v)$('p').textContent='';else root.focus({preventScroll:true})};
 root.onclick=()=>change(links.hidden);
 $$('section button').forEach(b=>b.onclick=()=>{change(false);$('p').textContent='Sección elegida · '+b.textContent});
 document.onkeydown=e=>{if(e.key==='Escape')change(false)};
},'Selecciona una sección y pulsa «Recursos» para volver a explorar el menú.');
D('sticky',graphite,`<div class="guide" tabindex="0" role="region" aria-label="Guía de viaje"><nav>${['Ruta','Equipo','Clima'].map((n,i)=>`<button aria-pressed="${i===0}">${n}</button>`).join('')}</nav>${['Ruta de montaña','Equipo de senderismo','Clima de la zona'].map((t,i)=>`<section><h3>${t}</h3><div>${horizon(i)}</div></section>`).join('')}</div>`,`
.guide{width:404px;height:282px;overflow-y:auto;overscroll-behavior:contain;background:#232323;border:1px solid #333;color:white;border-radius:17px;scrollbar-width:thin;scrollbar-color:#777 #222;position:relative}
nav{position:sticky;top:0;background:#303030;padding:10px 12px;display:flex;justify-content:space-evenly}
button{font-size:18px;border-radius:28px;padding:7px 14px;color:#ccc}
[aria-pressed=true]{background:#eee;color:#111}
section{padding:16px 20px 23px}h3{font-size:22px;margin-bottom:13px}section div{height:153px;border-radius:11px;overflow:hidden}svg{width:100%;height:100%}
`,'',function($,$$){
 const root=$('.guide'),nav=$('nav'),tabs=$$('button'),sections=$$('section');
 function show(i){tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))}
 tabs.forEach((b,i)=>b.onclick=()=>{root.scrollTop=sections[i].offsetTop-nav.offsetHeight;show(i)});
 root.onscroll=()=>{let pos=0;sections.forEach((s,i)=>{if(s.offsetTop<=root.scrollTop+nav.offsetHeight+45)pos=i});show(pos)};
},'Desplázate dentro de la guía o elige una sección. La barra permanece visible.');
D('upload',graphite,`<section class="deck"><label for="pick">${icon('paper',44)}<b>Elegir imagen</b><small>JPG o PNG · hasta 5 MB</small></label><input id="pick" type="file" accept="image/jpeg,image/png"><p role="status"></p><button hidden>Quitar selección</button></section>`,studioPanel+`
.deck{width:387px;position:relative;text-align:center}label{border:2px dashed #737373;border-radius:calc(1px*var(--v));display:grid;justify-items:center;gap:9px;padding:24px;cursor:pointer}
input{position:absolute;clip-path:inset(50%);width:1px;height:1px}section:has(input:focus-visible) label{border-color:white}
p{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}p:not(:empty){margin-top:12px}button{font-size:17px;text-decoration:underline;margin-top:9px}`,'Radio|0|50|15|px',function($){
 const input=$('input'),message=$('p'),reset=$('button');
 input.onchange=()=>{
  const file=input.files[0];if(!file)return;
  const ok=['image/png','image/jpeg'].includes(file.type)&&file.size<=5000000;
  message.textContent=ok?file.name+' · '+Math.ceil(file.size/1000)+' KB':'Elige un JPG o PNG de hasta 5 MB.';
  reset.hidden=!ok;if(!ok)input.value='';
 };
 reset.onclick=()=>{input.value='';message.textContent='';reset.hidden=true;input.focus({preventScroll:true})}
},'El selector solo lee el nombre, el tipo y el tamaño. El archivo permanece en tu dispositivo.');
D('signup',graphite,`<form class="deck col" novalidate><h3>Cartas de diseño</h3><p>Un método nuevo cada viernes.</p><label>Correo electrónico<input type="email" placeholder="nombre@ejemplo.com" autocomplete="off" required></label><small role="status"></small><button class="btn">Suscribirme</button></form>`,studioPanel+`
.deck{width:385px;gap:10px}.deck p{font-size:18px}.deck label{font-size:17px;margin-top:5px}.deck input[type=email]{display:block;margin-top:7px;background:#171717;border-color:#515151;color:white;font-size:19px}.deck .btn{border-radius:calc(1px*var(--v))}small:empty{display:none}.deck button{padding:12px 17px}`,'Radio del botón|0|35|25|px',function($){
 const form=$('form'),input=$('input'),msg=$('small');
 form.onsubmit=e=>{
 e.preventDefault();
 if(input.disabled){input.disabled=false;$('label').hidden=false;msg.textContent='';$('button').textContent='Suscribirme';input.focus({preventScroll:true});return}
 if(!input.validity.valid){msg.textContent='Completa el correo, por ejemplo hola@trama.test.';input.focus({preventScroll:true});return}
 msg.textContent='En una suscripción real, ahora confirmarías tu correo. Este ejemplo no envía datos.';
 input.disabled=true;$('label').hidden=true;$('button').textContent='Corregir dirección'
 }
},'Usa un correo de ejemplo. La suscripción es simulada.');


// Referencias visuales para los cinco ejercicios de investigación y evaluación.
D('hmw',graphite,`<div class="idea"><i></i><article><small>IDEACIÓN &nbsp; / &nbsp; 01</small><strong>¿Cómo<br>podríamos<span>…</span>?</strong><p>Que un regalo llegue a tiempo</p></article></div>`,`
.idea{position:relative;transform:rotate(-6deg);transition:transform .32s}
.idea i,.idea article{display:block;width:264px;height:222px;border-radius:5px 5px 31px 5px;box-shadow:5px 10px 18px #0004}
.idea i{position:absolute;background:#575757;transform:rotate(19deg) translate(13px,-2px);z-index:-1}
.idea article{padding:24px;color:#181818;background:linear-gradient(170deg,#ddd 4%,#f6f6f6 20%,#f3f3f3 80%,#ccc)}
.idea small{font-size:13px;letter-spacing:.1em}
.idea strong{display:block;margin:20px 0 21px;font-size:34px;letter-spacing:-.05em;line-height:1}
.idea p{font-size:16px;border-top:1px solid #999;padding-top:10px;letter-spacing:-.03em}
:host(:hover) .idea{transform:rotate(0deg) translateY(-4px)}
`);
D('jobs',graphite,`<div class="deck task">${[['clock','Cuando','salgo tarde del trabajo,'],['nav','quiero','resolver la cena de camino,'],['home','para','llegar a casa y descansar.']].map(([ic,k,t])=>`<div>${icon(ic,29)} <p><b>${k}</b> ${t}</p></div>`).join('')}</div>`,studioPanel+`
.task{width:440px;padding:11px 26px}
.task>div{display:flex;align-items:center;gap:16px;padding:20px 0;font-size:21px}
.task>div+div{border-top:1px solid #454545}
.task b{color:white}.task svg{color:#ebebeb;flex-shrink:0}
`);
D('ease',graphite,`<section class="deck scale"><b>¿Qué tan fácil fue esta tarea?</b><div>${repeat(7,i=>`<span>${i+1}</span>`)}</div><footer>Muy difícil<small>Muy fácil</small></footer></section>`,studioPanel+`
.scale{width:482px;text-align:center;padding:32px 28px}
.scale b{font-size:25px}
.scale div,.scale footer{display:flex;align-items:center;justify-content:space-between}
.scale div{margin:27px 0 12px}.scale span{width:49px;height:49px;border-radius:50%;display:grid;place-items:center;background:#383838;border:1px solid #4a4a4a;color:#ddd}
.scale span:nth-child(2){background:#fff;color:#121212;box-shadow:0 0 0 3px #222,0 0 0 4px #fff}
.scale footer,.scale footer small{color:#ccc;font-size:17px}
`);
D('walk',graphite,`<section class="path">${[['paper','Recibo'],['form','Escanear'],['check','Listo']].map(([ic,t])=>`<div><span>${icon(ic,42)}</span><b>${t}</b></div>`).join('')}${pointer('#181818',58)}</section>`,`
.path{position:relative;display:flex;gap:77px;color:#acacac}.path:before{content:"";height:0;position:absolute;inset:44px 50px auto;border-top:2px dashed #666;z-index:-1}
.path div{text-align:center;width:98px}.path span{display:grid;place-items:center;width:90px;height:90px;background:#282828;border:1px solid #444;border-radius:25px;margin:0 auto 16px}
.path div:nth-child(2){color:white}.path div:nth-child(2) span{background:white;color:#171717;box-shadow:0 0 0 4px #181818,0 0 0 5px #aaa}
.path svg.cursor{position:absolute;left:250px;top:58px;transition:transform .25s}
:host(:hover) .cursor{transform:translate(-14px,-20px)}
`);
D('pref',graphite,`<div class="duo"><div><em>A</em>Aa</div><div><em>B</em>Aa<span>${icon('check',24)}</span></div></div>`,`
.duo{display:flex;gap:21px}.duo>div{width:195px;height:217px;display:grid;place-items:center;position:relative;border-radius:15px;font:500 88px/1 Georgia,serif;letter-spacing:-.09em;color:#eaeaea;border:1px solid #494949;background:#252525}.duo>div+div{font:600 79px/1 Inter,Arial,sans-serif;letter-spacing:-.08em;outline:3px solid #fff;outline-offset:4px}
.duo em{position:absolute;left:16px;top:15px;font:500 16px Inter,Arial,sans-serif;color:#bebebe}
.duo span{width:35px;height:35px;position:absolute;right:12px;bottom:13px;border-radius:50%;background:white;display:grid;place-items:center;color:#161616}
`);
