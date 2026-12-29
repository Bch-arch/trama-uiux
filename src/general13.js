
// Casos animados independientes a 600 × 360.
const shot13=(n,cls='')=>`<span class="photo13 ${cls}" style="--x:${[.55,50,99.45][n%3]}%;--y:${[.55,50,99.45][Math.floor(n/3)]}%"></span>`;
const skin13=`.demo13{height:360px;width:600px;position:relative;overflow:hidden;isolation:isolate;letter-spacing:-.04em;font:500 21px/1.24 Inter,Arial,sans-serif}
 .demo13 h2{font-size:41px;line-height:1.03;letter-spacing:-.06em;font-weight:570}.demo13 em{font:400 46px/.98 Georgia,serif;letter-spacing:-.055em}
 .demo13 small{font:500 15px/1.27 Inter,Arial,sans-serif;letter-spacing:-.01em}.demo13 .tag{font:500 14px/1.16 monospace;letter-spacing:.05em;text-transform:uppercase}
 .demo13 .line13{display:flex;justify-content:space-between;align-items:center}.demo13 .pop{animation:arrival 6s cubic-bezier(.3,.02,.12,.99) var(--d,0s) infinite both}.demo13 .grow{transform-origin:left;animation:flow13 6s cubic-bezier(.3,.02,.12,.99) var(--d,0s) infinite both}
 @keyframes arrival{0%,100%{opacity:.1;translate:0 14px}19%,86%{opacity:1;translate:0 0}}@keyframes flow13{0%,100%{scale:.04 1}38%,83%{scale:1}}
 .photo13{position:absolute;inset:0;overflow:hidden;display:block;container-type:size}.photo13:before{content:'';position:absolute;inset:0;background:url("casos13.webp") var(--x) var(--y)/306% 306% no-repeat}
 @supports(width:1cqw){.photo13:before{inset:auto;top:50%;left:50%;width:max(100cqw,150cqh);height:max(100cqh,66.6667cqw);translate:-50% -50%}}
 .photo13:after{content:'';position:absolute;inset:0;background:var(--shade,transparent)}
 @media(prefers-reduced-motion:reduce){.demo13 *,.demo13 *:before,.demo13 *:after{animation:none!important}}`;
function case13(id,bg,fg,body,css){
 D(id,bg,`<section class="demo13">${body}</section>`,(body.includes('photo13')?skin13:skin13.slice(0,skin13.indexOf('.photo13'))+skin13.slice(skin13.indexOf('@media')))+`.demo13{color:${fg}}`+css)
}
case13('prototype','#1c221f','#fff',
 `${shot13(0)}<div class="hotel"><div class="line13"><small class="tag">Salar &nbsp; / &nbsp; Hotel</small><small>Altiplano</small></div><em>Casa de tierra</em>
 <div class="reserva"><div class="cal"><small>Llegada en mayo</small><div>${[16,17,18,19,20].map(n=>`<b>${n}</b>`).join('')}</div></div><div class="done"><div><small>Tu estancia</small><strong>18 — 20 mayo</strong></div><strong>2 noches</strong></div></div></div>`,
 `.photo13{--shade:linear-gradient(#20100588,transparent 32%,#130500a8)}.photo13:before{animation:zoom 7.2s infinite alternate ease-in-out}
 .hotel{position:absolute;inset:25px 27px}.hotel em{position:absolute;left:0;bottom:125px;font-size:65px}.reserva{position:absolute;inset:auto 0 0;height:106px;border-radius:18px;overflow:hidden;background:#fffaf2eb;backdrop-filter:blur(15px);color:#291706}.cal,.done{position:absolute;inset:0;animation:dates 7.2s ease-in-out infinite;padding:10px 21px}.cal>div,.done{display:flex;align-items:center;justify-content:space-between}.cal b{padding:10px 22px;border-radius:38px;font-size:24px}.cal b:nth-child(3){animation:pick 7.2s infinite}.done{animation-name:result;opacity:0}.done strong{display:block;font-size:30px;font-weight:530}.done>strong{font:italic 36px Georgia}.reserva small{font-size:17px}
 @keyframes zoom{to{scale:1.13}}@keyframes pick{0%,18%,91%,100%{color:inherit;background:transparent}26%,85%{color:white;background:#442410}}@keyframes dates{0%,36%,95%,100%{transform:none;opacity:1}48%,82%{transform:translateY(-100%);opacity:0}}@keyframes result{0%,37%,95%,100%{opacity:0;transform:translateY(100%)}49%,82%{opacity:1;transform:none}}`);
const voice13=Array.from({length:74},(_,i)=>`<i style="height:${8+Math.round(Math.abs(Math.sin(i*.23)*26+Math.sin(i*2.5)*19))}px"></i>`).join('');
case13('interview','#111610','#fafaf1',
 `${shot13(4)}<div class="tape"><div class="line13"><small class="tag">Sesión 03</small><small>03:21 – 03:36</small></div><blockquote>“Solo vi cuánto<br>costaba el envío<br><span>al pagar.</span>”</blockquote><div class="audio">${voice13}</div><small>¿En qué paso buscaste el precio?</small></div>`,
 `.photo13{left:29%;--shade:linear-gradient(90deg,#111610 0%,#111610b0 19%,transparent 65%),linear-gradient(0deg,#171a14dc,transparent 50%)}.tape{position:absolute;inset:26px 28px}.tape>div:first-of-type{padding-bottom:14px;border-bottom:1px solid #fff5}.tape>small{font-size:17px}.tape blockquote{margin:27px 0 16px;font:400 43px/.98 Georgia;letter-spacing:-.045em}
 .tape blockquote span{color:#dbffbd;border-bottom:1px solid}.audio{height:56px;display:flex;gap:3px;align-items:center;position:relative;margin:6px 0}.audio i{flex:1;background:#dcfda7;border-radius:4px}.audio:after{content:'';position:absolute;inset:0 0 0 34%;backdrop-filter:grayscale(1) brightness(.67);border-left:2px solid white;animation:track 7s linear infinite}
 @keyframes track{0%,100%{left:1%}88%,94%{left:99%}}`);
case13('ab','#f2f0eb','#1d1c1b',
 `${shot13(3)}<div class="test"><small class="tag">Inicio del pago</small><h2>Studio Pro</h2>${[['A · Comprar','6,5 %',65],['B · Continuar al pago','8,8 %',88]].map(([k,s,n],i)=>`<div class="line13"><span>${k}</span><b>${s}</b></div><div class="abbar"><i class="grow" style="width:${n}%;--d:${i*.22}s"></i></div>`).join('')}<small>1.000 visitas por variante</small></div>`,
 `.photo13{right:53%}.photo13:before{animation:slow 7s ease infinite alternate}.test{position:absolute;inset:32px 25px 20px 51%}.test h2{margin-top:14px;letter-spacing:-.076em;font-size:50px}.test .line13{font-size:17px;margin-top:32px}.test b{font-size:20px}.abbar{height:9px;background:#19190915;border-radius:5px;overflow:hidden;margin-top:10px}.abbar i{display:block;height:100%;background:#484542;border-radius:inherit}.abbar:last-of-type i{background:#be480c}.test>small:last-child{display:block;margin-top:30px}@keyframes slow{to{scale:1.09}}`);


case13('heat','#17352e','#fff',
 `${shot13(1)}<div class="coast"><small class="tag">Estancias &nbsp; / &nbsp; Pacífico</small><em>Costa Norte</em><div class="booking">${['Llegada','Salida','Huéspedes'].map((s,i)=>`<div><small>${s}</small><b>${['16 mayo','18 mayo','2 adultos'][i]}</b></div>`).join('')}<strong>Buscar</strong><i></i><i></i><i></i></div></div>`,
 `.photo13{--shade:linear-gradient(120deg,#0515089c,transparent)}.coast{position:absolute;inset:30px 24px}.coast em{display:block;font-size:75px;margin-top:16px}.booking{position:absolute;inset:auto 0 0;display:grid;grid-template-columns:repeat(4,1fr);background:#f9f6eb;color:#193d32;border-radius:10px}.booking>div{padding:16px}.booking>div+div{border-left:1px solid #1925192d}.booking b{display:block;font-size:19px;margin-top:6px}.booking strong{display:grid;place-items:center;background:#163f30;color:white;border-radius:0 10px 10px 0}.booking i{position:absolute;left:122px;top:-39px;width:170px;height:170px;background:radial-gradient(#fa2e17cb,#ff871ab5 14%,#ffec2b9c 23%,#2bffc674 39%,#1462fb6e 52%,transparent 71%);animation:press 5.7s ease-in-out infinite}
 .booking i+i{left:396px;animation-delay:-1.8s;scale:.68}.booking i:last-child{left:0;scale:.46;animation-delay:-2.7s}
 @keyframes press{0%,100%{transform:scale(.12);opacity:.13}42%,76%{transform:scale(1);opacity:.95}}`);
case13('wire','#f4f2ed','#20201e',
 `<div class="pair"><div class="sketch"><div class="shape"></div><div><small>Producto</small><h2>Modelo</h2><p>Precio</p><div class="swatches"><b></b><b></b><b></b></div><strong>Acción principal</strong></div></div>
 <div class="finished"><div>${shot13(8)}</div><div><small class="tag">Forma &nbsp; / &nbsp; 04</small><em>Oliva</em><p>Bs 1.280</p><div class="swatches"><b></b><b></b><b></b></div><strong>Añadir al carrito</strong></div></div></div><i class="sweep"></i>`,
 `.pair>div{position:absolute;inset:0;display:grid;grid-template-columns:56% 44%}.pair>div>div:first-child{position:relative;overflow:hidden}.pair>div>div+div{display:flex;flex-direction:column;justify-content:center;gap:21px;padding:26px}.pair em{font-size:62px}.swatches{display:flex;gap:10px}.swatches b{width:28px;height:28px;border-radius:50%;border:1px solid #999}.finished .swatches b{background:#586038}.finished .swatches b+b{background:#bc9d84}.finished .swatches b+b+b{background:#29251e}.pair strong{color:white;background:#25241f;text-align:center;padding:16px 4px;border-radius:5px;font-size:17px}
 .sketch{font:18px monospace;color:#616878;background:#e9ecef}.sketch .shape{border:1px dashed #989eab;margin:20px;background:linear-gradient(to right top,transparent 49.7%,#989eab 50%,transparent 50.3%),linear-gradient(to left top,transparent 49.7%,#989eab 50%,transparent 50.3%)}.sketch strong{background:#d3d7dd;color:#353941}.finished{clip-path:inset(0 0 0 0);animation:wire13 7s cubic-bezier(.7,0,.25,1) infinite;background:#f4f3eb}
 .sweep{position:absolute;top:0;bottom:0;width:2px;background:#171827aa;animation:rule13 7s cubic-bezier(.7,0,.25,1) infinite}
 @keyframes wire13{0%,12%,100%{clip-path:inset(0 100% 0 0)}49%,78%{clip-path:inset(0)}}@keyframes rule13{0%,12%,100%{left:0}49%,78%{left:100%}}`);
scenes.wire.css=scenes.wire.css.replaceAll('casos13.webp','autor12.webp');
case13('journey','#15221f','#fefff8',
 `${shot13(2)}<div class="journey"><small class="tag">Reserva de habitación</small><h2>Un cargo inesperado</h2>
 <svg viewBox="0 0 530 147" fill="none"><path stroke="#fff5" d="M4 34H525M4 74H525M4 114H525" stroke-dasharray="3 7"/><path d="M12 72C74 72 100 22 168 22S286 120 348 120S439 54 515 54" pathLength="1" stroke="#f7d598" stroke-width="4"/><g fill="#ffeece">${[[12,72],[168,22],[348,120],[515,54]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g></svg>
 <div class="line13"><small>Buscar</small><small>Elegir</small><small>Ver el total</small><small>Confirmar</small></div></div>`,
 `.photo13{--shade:linear-gradient(0deg,#070703fb,#100c07a1 72%,#25140666)}.journey{position:absolute;inset:30px}.journey h2{font:400 47px Georgia;letter-spacing:-.05em;margin:10px 0 21px}.journey small{font-size:17px}.journey svg{width:100%;margin-bottom:15px}.journey path+path{stroke-dasharray:1;animation:line13 6.5s ease infinite}.journey circle:nth-child(3){animation:alarm13 6.5s ease infinite;fill:#ffa46f;transform-box:fill-box;transform-origin:center}
 @keyframes line13{0%,100%{stroke-dashoffset:1}65%,90%{stroke-dashoffset:0}}@keyframes alarm13{0%,36%,71%,100%{scale:1}49%,59%{scale:1.9}}`);
case13('heuristic','#151515','#f7f7f7',
 `${shot13(8)}<div class="edit"><div class="line13"><small>✕ &nbsp; Salir</small><small>Amapola.raw</small><small>Guardar</small></div><div class="prevent"><h2>¿Guardar los cambios?</h2><p>Si salís ahora, se perderán tus ajustes.</p><div class="line13"><small>Descartar</small><small>Volver</small><b>Guardar</b></div></div></div>`,
 `.photo13{--shade:linear-gradient(#000a,transparent)}.edit{position:absolute;inset:22px 25px}.edit small{font-size:17px}.prevent{position:absolute;top:80px;left:60px;right:60px;padding:24px;background:#151515e8;border:1px solid #ffffff4d;border-radius:18px;backdrop-filter:blur(13px);box-shadow:0 18px 50px #0005;animation:ask 6s cubic-bezier(.2,.7,.14,1) infinite}.prevent h2{font-size:32px}.prevent p{margin:14px 0 27px;font-size:18px;color:#ddd}.prevent b{padding:11px 20px;background:#f5f4f2;color:#101010;border-radius:23px;font-size:17px}.prevent small:first-child{color:#ffaba1}@keyframes ask{0%,14%,100%{opacity:0;transform:translateY(28px) scale(.92)}28%,85%{opacity:1;transform:none}}`);
case13('usability','#e2e6ea','#232628',
 `<div class="file"><small class="tag">Tarea · 01:42</small><h2>Encontrá tu última factura.</h2><div class="board"><div class="nav13">Pedidos<br>Mi cuenta<br>Facturas</div><div class="invoice"><small>Factura de noviembre</small><b>Bs 274,00</b><span>Descargar PDF</span></div><span class="arrow13">↖</span></div><small class="pop">Tras dos intentos en Pedidos, necesitó una pista.</small></div>`,
 `.file{padding:24px 27px}.file h2{font-size:35px;margin:9px 0 22px}.board{display:flex;background:#fff;border-radius:14px;overflow:hidden;position:relative;margin-bottom:15px;box-shadow:0 5px 20px #1122550a}.nav13{background:#222834;color:#ecf0f4;line-height:2.25;padding:14px 26px;font-size:19px;width:198px}.invoice{padding:19px 28px;display:grid;gap:9px}.invoice b{font-size:33px}.invoice span{background:#304e9a;color:white;padding:9px 22px;border-radius:8px;font-size:17px}.arrow13{position:absolute;top:32px;left:87px;font:700 37px/1 Arial;color:#c6ed8f;text-shadow:0 1px 4px #0007;animation:find 7s ease infinite}
 @keyframes find{0%,100%{transform:translate(180px,10px)}18%,29%{transform:translate(0,-15px)}38%{transform:translate(52px,8px)}43%{transform:translate(0,-15px)}55%{transform:translate(17px,32px)}68%{transform:translate(3px,72px)}81%,89%{transform:translate(240px,84px)}}`);


case13('sorting','#16182a','#f1f3fb',
 `<div class="sort"><small class="tag">12 personas · Clasificación</small><h2>¿Dónde va «Devoluciones»?</h2><div class="shelf">${['Pedidos','Ayuda','Cuenta'].map((k,i)=>`<div><b>${[8,3,1][i]}</b><span>${k}</span></div>`).join('')}</div>${Array.from({length:12},(_,i)=>`<i style="--j:${i};--g:${i<8?0:i<11?1:2};--h:${i<8?i:i<11?i-8:0}"></i>`).join('')}</div>`,
 `.sort{padding:26px 27px}.sort h2{font-size:36px;margin-top:14px}.shelf{position:absolute;inset:126px 27px 28px;display:flex;gap:12px}.shelf>div{flex:1;display:flex;justify-content:space-between;align-items:end;padding:14px 19px;background:#ffffff0c;border:1px solid #fff2;border-radius:12px}.shelf b{font-size:36px;line-height:1}.sort i{position:absolute;top:116px;left:calc(61px + 186px*var(--g));width:106px;height:60px;background:linear-gradient(125deg,#e7edff,#8ea3f0);box-shadow:0 5px 13px #080b2954;border-radius:6px;border:1px solid #ffffff70;transform:translateY(calc(19px + 10px*var(--h)));animation:deal 6.5s cubic-bezier(.65,0,.18,1) infinite both;animation-delay:calc(var(--j)*.125s)}.sort i:nth-last-child(-n+4){background:linear-gradient(120deg,#ccdf9f,#a5d1c2)}.sort i:last-child{background:#e9ceb2}
 @keyframes deal{0%,100%{opacity:0;transform:translate(calc(186px - 186px*var(--g)),-23px) rotate(-15deg)}18%,76%{opacity:1;transform:translateY(calc(19px + 10px*var(--h)))}}`);
case13('funnel','#111716','#edfff9',
 `<div class="conv"><div class="line13"><h2>Del producto al pago</h2><small>1.250 sesiones</small></div><div class="chart">${['Ficha','Carrito','Pago','Compra'].map((s,i)=>`<div><b>${['1.250','713','350','275'][i]}</b><i style="--h:${[149,85,42,33][i]}px;--d:${i*.16}s"></i><small>${s}</small></div>`).join('')}</div><span class="line13"><small>Mayor pérdida relativa</small><b>Carrito a pago &nbsp; −50,9 %</b></span></div>`,
 `.conv{padding:28px}.conv h2{font-size:32px}.chart{display:flex;gap:9px;height:218px;align-items:end;margin-bottom:14px}.chart>div{flex:1}.chart i{height:var(--h);display:block;margin:7px 0;background:linear-gradient(180deg,#affadb,#335345);border-radius:6px 6px 0 0;transform-origin:bottom;animation:bars13 6s ease-out var(--d) infinite both}.chart>div:nth-child(3) i{background:linear-gradient(#f4b688,#835139)}.conv>span{border-top:1px solid #fff3;padding-top:12px;color:#faebd7;font-size:18px}@keyframes bars13{0%,100%{scale:1 .12}26%,80%{scale:1}}`);
case13('system','#edeae1','#21221f',
 `${shot13(6)}<div class="sys"><small class="tag">Tienda · Sistema</small><em>Lente miel</em><div class="spec"><small>Altura 48 px</small><small>Radio 24 px</small></div>
 <div class="ctl"><span>Añadir a la bolsa</span><i></i><b>Añadido ✓</b></div>
 <div class="states"><small>Foco</small><small>Espera</small><small>Confirmación</small></div></div>`,
 `.photo13{left:54%}.sys{position:absolute;inset:38px 50% 38px 24px}.sys em{font-size:50px;display:block;margin:22px 0 44px}.spec,.states{display:flex;justify-content:space-between}.spec{padding-bottom:10px;border-bottom:1px solid #988776}.ctl{display:grid;place-items:center;position:relative;height:48px;color:white;background:#1d231f;border-radius:24px;margin:15px 0;font-size:18px;animation:focus13 6s ease infinite}.ctl>*{position:absolute}.ctl span{animation:cta13 6s infinite}.ctl i{width:22px;height:22px;border-radius:50%;border:2px solid #fff4;border-top-color:#fff;opacity:0;animation:busy13 6s infinite linear}.ctl b{font-weight:500;opacity:0;animation:added13 6s infinite}.states{color:#4c463d;font-size:14px}
 @keyframes focus13{0%,28%{outline:2px solid #9d5410;outline-offset:4px}33%,100%{outline:2px solid transparent}}@keyframes cta13{0%,28%,98%,100%{opacity:1}33%,92%{opacity:0}}@keyframes busy13{0%,29%,64%,100%{opacity:0}35%,59%{opacity:1}100%{rotate:4turn}}@keyframes added13{0%,63%,99%,100%{opacity:0}67%,92%{opacity:1}}`);
case13('click','#162332','#fffcf5',
 `<div class="ticket13"><small class="tag">Primer clic &nbsp; / &nbsp; Cambiar asiento</small><div class="rail13"><div class="line13"><div><small>EXPRESO SUR &nbsp; / &nbsp; 04</small><h2>La Paz → Oruro</h2><span>Viernes 18 &nbsp; · &nbsp; 07:40</span></div><em>03</em></div>
 <div class="choices13">${['Trayecto','Pasajero','Asiento · 8A'].map((s,i)=>`<div>${s}${(i<2?[[61,70]]:[[26,27],[35,42],[48,56],[52,80],[65,25],[73,62]]).map(([x,y],n)=>`<i style="left:${x}%;top:${y}%;--d:${(i+n)*.21}s"></i>`).join('')}</div>`).join('')}</div></div><small>6 de 8 personas eligieron «Asiento» en su primer intento.</small></div>`,
 `.ticket13{padding:24px 30px}.rail13{background:#fffdf7;color:#152635;margin:19px 0;border-radius:15px;overflow:hidden}.rail13>.line13{padding:19px 26px}.rail13 h2{margin:8px 0;font-size:38px}.rail13 em{font-size:63px;border-left:2px dashed #ccc;padding:12px 18px 12px 40px}.rail13 span{font-size:18px}.choices13{display:flex;background:#dce7eb;border-top:1px solid #bbb}.choices13>div{position:relative;text-align:center;padding:20px 0;flex:1}.choices13 div+div{border-left:1px solid #9996}.choices13 i{position:absolute;translate:-50% -50%;border:2px solid #fff;background:#ff4d1a;border-radius:50%;width:16px;height:16px;animation:tap13 5s var(--d) infinite both}
 @keyframes tap13{0%,100%{opacity:.12;scale:.5}15%{box-shadow:0 0 0 10px #fc653847;opacity:1;scale:1.25}25%,65%{scale:1;opacity:.88;box-shadow:0 0 0 1px #fa6d4300}80%{opacity:.2}}`);


// Los controles usan los mismos eventos al previsualizar, abrir y exportar la ficha.
function layout13(id,html,css,bg){
 const s=scenes[id];s.body=html(s.body);s.css+='\n'+(s.body.includes('photo13')?skin13.slice(skin13.indexOf('.photo13')):'')+css;
 if(bg)s.bg=bg
}
layout13('filterChip',s=>s,`.project{width:600px;height:360px;border:none;padding:25px 26px;background:#edebe5}.project h2{font-size:42px}.project .count{font-size:16px}.project header small{font-size:13px}.project .filters button{font-size:16px;padding:7px 16px;border-radius:26px}.result{grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:10px}.result .tile{height:108px;position:relative;overflow:hidden}.result.single .tile{background-size:321% 1085%;background-position:2% 50%}.result article{animation:show13 .4s both}.result b{font-size:17px}.result small{font-size:15px}@keyframes show13{from{transform:translateY(7px);opacity:.2}}`);
layout13('steps',s=>shot13(5)+s.replace('TALLER CASA ABIERTA · INSCRIPCIÓN','TALLER DE CERÁMICA'),`.photo13{right:59%}.enroll{position:absolute;inset:0 0 0 auto;width:59%;border:none;background:#f2eee6;color:#271712;display:flex;flex-direction:column;justify-content:center}.enroll header>small,.enroll .col>small{font:500 14px monospace;letter-spacing:.04em;color:#664330}.enroll .col{gap:14px}.enroll b{font:400 28px/1.05 Georgia;letter-spacing:-.045em}.enroll .row button{font-size:16px;padding:10px 16px;border-color:#a59580;border-radius:100px}.enroll .row .btn,.progress i{background:#66391e;border-color:#66391e}.enroll p{font-size:14px;line-height:1.24;color:#5c4c42}.enroll .col select{font-size:16px;border-color:#ccc1b5}.progress{margin-block:16px 19px}`, '#f2eee6');
layout13('contrast',s=>s.replace('GUÍA DE MARCA / COLOR 04','CONTRASTE').replace('Accesibilidad','WCAG AA · Texto normal').replace('TEXTO DE INTERFAZ','INTER').replace('Tu próxima entrega<br>llega el jueves.','Texto de muestra'),`.contrast{width:600px;height:360px;padding:28px;background:#fff;border:none}.contrast header small,.contrast header span,.contrast .sample small,.score>span{font:500 15px monospace;letter-spacing:0;color:#48484a}.contrast .sample{padding-block:16px}.sample strong{font:550 115px/.93 Inter,Arial;letter-spacing:-.09em}.sample p{font-size:17px}.score{padding:19px;min-width:231px;background:#eceef0;border:none;border-radius:12px}.score b{font:530 38px/1.3 Inter,Arial;letter-spacing:-.065em}.contrast footer label,.contrast footer output{font-size:17px}.contrast footer input{accent-color:#313133}`, '#fff');
layout13('drag',s=>shot13(7)+s.replace('RADIO RÍO · COLA DE EMISIÓN','RADIO RÍO  ·  FM 96.3').replace('<p>Reordena la secuencia antes de salir al aire.</p>',''),`.photo13{right:62%;--shade:linear-gradient(90deg,#15141300 63%,#131416)}.playlist{position:absolute;inset:0 0 0 auto;padding:30px 21px 15px 10px;width:386px;border:0;box-shadow:none;background:#131416;color:#fbf4df}.playlist header small{font:500 14px monospace;letter-spacing:.07em;color:#f5b872}.playlist h2{font:500 34px/1.3 Inter,Arial;letter-spacing:-.05em}.queue,.queue .row{border-color:#ffffff26}.queue .row{gap:6px;padding:10px 0}.queue .row:hover,.queue .row:focus-within{background:#fff1}.playlist .track b{font-size:16px}.queue .time,.playlist .track small,.playlist .announce,.queue .handle{color:#bdb9b3;font-size:14px}.queue button{width:34px;height:34px;border-radius:50%;border:1px solid #fffa;color:#fff}.announce{margin-top:14px}.queue button:disabled{opacity:.3}`, '#131416');
layout13('bulkPick',s=>s.replace('ARCHIVO DEL EQUIPO','ESTUDIO   /   SELECCIÓN').replace('Entregables','Campaña de abril').replace('Seleccionar los tres archivos','Seleccionar el álbum').replace('Acciones para selección','3 fotografías').replace(/<div class="rows">.*?<\/div><footer>/,`<div class="rows">${['Pétalo','Lente','Vinilo'].map((name,i)=>`<label class="file"><input type="checkbox" ${i===0?'checked':''}>${shot13([8,6,7][i])}<span>${name}</span></label>`).join('')}</div><footer>`),
 `.files{width:600px;height:360px;background:#181616;color:#fff6f0;border:none;padding:20px 26px}.files header{border-color:#ffffff30}.files h2{font:400 35px/1.1 Georgia;letter-spacing:-.04em}.files header small,.files .selection,.files footer{color:#e6d9d5;font-size:15px}.files input{accent-color:#b13c2e}.files .rows{display:flex;gap:10px;border:none}.files .file{width:176px;height:156px;position:relative;display:block;overflow:hidden;border:1px solid #fff2;border-radius:8px}.file .photo13{--shade:linear-gradient(0deg,#160908ae,transparent 35%)}.file input{position:absolute;top:8px;right:8px;z-index:3;width:22px;height:22px}.file>span:last-child{position:absolute;bottom:11px;left:11px;z-index:2;font-size:18px}.file input:not(:checked)+span{opacity:.54;scale:1.07}.file input:checked+span{outline:2px solid #facaaf;outline-offset:-2px}.file .photo13{transition:opacity .38s,scale .38s}.files footer button{padding:9px 18px;background:#f5ebdf;color:#2e1507;border-radius:36px}`, '#181616');

// Ejemplo autocontenido para formularios que cruzan zonas horarias.
D('encuentro13','#192129',`<section class="turno">
 ${shot13(1)}
 <header><span>Revisión de diseño</span><span>30 min</span></header>
 <div class="cities" aria-live="polite" aria-atomic="true">
 ${['La Paz','Madrid'].map(city=>`<div><h2>${city}</h2><time></time><small></small></div>`).join('')}
 </div>
 <footer><label for="zona">Hora en La Paz</label><span class="same"></span>
 <input class="zone-slider" id="zona" type="range" min="0" max="24" step="1" value="18"></footer>
</section>`,skin13.slice(skin13.indexOf('.photo13'))+`
.turno{width:600px;height:360px;padding:24px 30px;color:#fff;position:relative;isolation:isolate;letter-spacing:-.03em}
.photo13{z-index:-2;--shade:linear-gradient(180deg,#0e1a2599,transparent 50%,#101820da),linear-gradient(95deg,#2219159c,#0e203faf)}
.photo13:before{filter:saturate(.6) brightness(.84)}
.turno:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,#ee80282e,#04102282);opacity:var(--night,.2);transition:opacity .3s}
.turno header,.turno footer{display:flex;align-items:center;justify-content:space-between;font-size:18px}
.turno header span:last-child{border:1px solid #fff8;border-radius:28px;padding:3px 15px;font-size:16px}
.cities{display:grid;grid-template-columns:1fr 1fr;margin:29px 0 26px}
.cities>div+div{border-left:1px solid #fffa;padding-left:35px}
.cities h2{font:400 29px/1.15 Georgia,serif;letter-spacing:-.04em}
.cities time{display:block;font-size:83px;font-weight:500;line-height:1.1;letter-spacing:-.072em;font-variant-numeric:tabular-nums}
.cities small{font-size:18px;text-transform:capitalize}
.turno footer{flex-wrap:wrap;border-top:1px solid #fff6;padding-top:15px}
.turno .same{color:#ffefbc;font-weight:600}
.zone-slider{width:100%;height:39px;margin:4px 0 0;accent-color:#ffe5ae;touch-action:pan-y}
.zone-slider:focus-visible{outline:2px solid white;outline-offset:0}
@media(prefers-reduced-motion:reduce){.turno:before{transition:none}}`,'',($,$$)=>{
 const slider=$('.zone-slider'), hours=$$('time'), dates=$$('.cities small');
 const formats=['America/La_Paz','Europe/Madrid'].map(timeZone=>new Intl.DateTimeFormat('es-ES',{
  timeZone,weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
 }));
 function show(){
  const at=new Date(Date.UTC(2027,4,16,12,Number(slider.value)*30));
  const labels=formats.map((format,i)=>{
   const v=Object.fromEntries(format.formatToParts(at).map(p=>[p.type,p.value]));
   hours[i].dateTime=at.toISOString();
   hours[i].textContent=v.hour+':'+v.minute;
   dates[i].textContent=v.weekday+' '+v.day+' '+v.month;
   return dates[i].textContent
  });
  $('.same').textContent=labels[0]===labels[1]?'Mismo día':'Madrid · día siguiente';
  slider.setAttribute('aria-valuetext',hours[0].textContent+' en La Paz, '+hours[1].textContent+' en Madrid, '+$('.same').textContent);
  $('.turno').style.setProperty('--night',slider.value/24)
 }
 slider.oninput=show;show()
},'Mové la hora de La Paz hasta las 18:00. Fijate en la fecha de Madrid.');

