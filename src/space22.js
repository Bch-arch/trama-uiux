'use strict';
{
 const add=(id,category,title,ink,terms,goal,steps,example,bg,html,css,source,url)=>{
  sources[id]=[source,url];
  cssMotion(id,category,title,ink,terms+' '+source,goal,steps,example,bg,'<div class="piece">'+html+'</div>',base+css,'0%,100%{opacity:1}',5.4);
  webFx[id].pack='spaceui';methods[id].ref=id;
 };

 const cycle=(items,markup)=>items.map((v,i)=>'<div class="turn t'+i+'">'+markup(...v)+'</div>').join('');
 const tabs=(items,markup)=>items.map((v,i)=>'<button data-choice="'+i+'" class="t'+i+'">'+markup(...v)+'</button>').join('');
 const base=`.piece{width:600px;height:360px;position:relative;overflow:hidden;font:14px/1.15 Arial,sans-serif;letter-spacing:-.025em;padding:25px 28px;--accent:#181922;--selected:white}
 .piece :is(h2,h3,p){margin:0}.piece button{appearance:none;padding:0;font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;cursor:pointer}
 .piece button:focus-visible{outline:2px solid #4691fc;outline-offset:1px}.piece small{font:10px/1.25 monospace;letter-spacing:.05em}.piece header,.edge{display:flex;align-items:center;justify-content:space-between}
 .piece h2{font:400 37px/1.1 Georgia,serif;letter-spacing:-.055em}.piece h3{font-size:19px;letter-spacing:-.05em}
 .turn{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .24s,transform .36s;transform:translateY(7px)}
 .t0{--lag:-.8s}.t1{--lag:-6.8s}.t2{--lag:-3.8s}
 .piece:not([data-active]) .turn{animation:turn 9s ease-out var(--lag) infinite}
 .piece:not([data-active]) button{animation:tab 9s ease-in-out var(--lag) infinite}
 .piece[data-active="0"] .t0.turn,.piece[data-active="1"] .t1.turn,.piece[data-active="2"] .t2.turn{opacity:1;transform:none}
 .piece button[aria-pressed=true]{color:var(--selected);background:var(--accent)}
 @keyframes turn{0%,37%,100%{opacity:0;transform:translateY(8px)}5%,31%{opacity:1;transform:none}35%{opacity:0;transform:translateY(-5px)}}
 @keyframes tab{0%,37%,100%{background:transparent;color:inherit}4%,31%{background:var(--accent);color:var(--selected)}}
 `;
 const stats=[['Almacenamiento',68,'34,2 GB','50 GB','15,8 GB disponibles'],['Automatizaciones',62,'1.240','2.000','760 ejecuciones libres'],['Miembros',90,'18','20','2 puestos libres']];
 add('pulsoEquipo22','dataFx','Consumo del equipo','#8ee8c4','equipo consumo recursos capacidad almacenamiento uso panel indicadores filtros','Permite localizar qué recurso se acerca a su límite y comparar el consumo del equipo en una sola vista.','Compara almacenamiento, automatizaciones y miembros desde el mismo panel.~Muestra el límite junto al uso actual y deja un margen visible hasta el umbral.~Cambia el detalle seleccionado sin ocultar el resumen del equipo.','Una persona administradora revisa el consumo antes de ampliar la capacidad del espacio de trabajo.','#101b1a',
 `<header><b><i>n.</i> estudio norte</b><small>OPERACIONES　 /　 30 DÍAS</small></header>
 <h2>Consumo del equipo</h2><nav>${tabs(stats,(label,pc,n)=>'<small>'+label+'</small><b>'+n+'</b>')}</nav>
 <section>${cycle(stats,(label,pc,n,total,free)=>'<div class="edge"><h3>'+label+'</h3><b>'+pc+'%</b></div><div class="track"><i style="--pc:'+pc+'%"></i></div><div class="edge"><span>'+free+'</span><span>'+n+' de '+total+'</span></div>')}</section>`,
 `.piece{background:radial-gradient(ellipse at top right,#213933,#091313 75%);color:#f1fffa;--accent:#a2efd0;--selected:#0e2420}
 header{color:#c1dad0}header i{border-radius:7px;padding:5px 8px;background:#a2efd0;color:#112523;margin-right:7px;font:700 18px Georgia}
 .piece h2{margin:24px 0 16px}nav{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
 .piece button{border:1px solid #b8efde38;border-radius:10px;padding:13px;text-align:left}
 .piece button small{font:13px Arial;letter-spacing:-.02em}button b{display:block;margin-top:7px;font-size:23px;letter-spacing:-.05em}
 section{position:relative;height:109px;margin-top:12px;border-radius:12px;background:#ffffff0b;border:1px solid #bbeedd26}.turn{padding:15px 17px}
 .track{height:10px;margin:14px 0;background:#80979136;border-radius:6px}.track i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#539c89,#a9f6d6);width:var(--pc);transform-origin:left}
 .piece:not([data-active]) .track i{animation:load 9s cubic-bezier(.16,.75,.22,1) var(--lag) infinite}
 .edge span{font-size:13px;color:#c4d8d4}@keyframes load{0%{transform:scaleX(.15)}15%,100%{transform:none}}`,
 'Shadcn Space · Dashboard Shell','https://shadcnspace.com/blocks/dashboard-ui/dashboard-shell');
 const plans=[['Faro Studio','Equipo','Activo','18 jun','128','8 personas'],['Plano','Pro','Activo','24 jun','36','3 personas'],['Nube','Negocio','Revisar','02 jul','84','6 personas']];
 add('tablaPlanes22','dataFx','Suscripciones activas','#ea9a7b','tabla suscripciones detalle renovaciones equipo facturación fila seleccionable','Ayuda a revisar el estado y la próxima renovación de cada servicio desde una tabla con detalle contextual.','Ordena servicios por estado y fecha de renovación en columnas legibles.~Selecciona una fila para destacar el plan y abrir su resumen lateral.~Mantén el importe y la próxima fecha a la vista antes de gestionar el servicio.','Una responsable de operaciones comprueba las suscripciones del equipo y detecta la siguiente renovación.','#f1eee8',
 `<header><h2>Suscripciones</h2><small>3 SERVICIOS　 /　 248 € AL MES</small></header>
 <div class="layout"><nav><small><span>SERVICIO</span><span>PLAN</span></small>${tabs(plans,(name,plan)=>'<i>'+name[0]+'</i><b>'+name+'</b><span>'+plan+'</span>')}</nav>
 <aside>${cycle(plans,(name,plan,status,date,price,people)=>'<div class="edge"><small>'+status.toUpperCase()+'</small><span>↗</span></div><h3>'+name+'</h3><strong>'+price+' €</strong> / mes<p>'+plan+' · '+people+'</p><div class="edge"><span>Renueva</span><b>'+date+'</b></div>')}</aside></div>`,
 `.piece{background:#f1eee8;color:#292920;--accent:#272720;--selected:#fffef8}.layout{display:grid;grid-template-columns:1.3fr 1fr;gap:19px;margin-top:27px}
 nav>small{display:flex;justify-content:space-between;padding-right:39px;color:#656556;margin:4px 0 12px 8px}.piece button{height:60px;border-radius:9px;align-items:center;width:100%;display:grid;grid-template-columns:40px 1fr 58px;padding:0 11px;text-align:left;font-size:16px}
 button span{font-size:13px}button i{display:grid;place-items:center;font:17px Georgia;border-radius:8px;width:30px;height:30px;color:#233125;background:#b9d5b0}.t1 i{background:#f3b896}.t2 i{background:#c5cdea}
 aside{border:1px solid #dedbd3;position:relative;background:#fffef9;border-radius:13px;height:224px;font-size:13px;box-shadow:0 9px 24px #2221}
 .turn{padding:18px}.turn small{color:#2c6742;background:#dcebdc;border-radius:12px;padding:4px 8px}.t2 small{color:#944721;background:#fde5cf}.turn h3{margin:13px 0 4px;font-size:21px}.turn strong{font:39px Georgia;letter-spacing:-.04em}.turn p{color:#6c6c65;margin:4px 0 18px}.edge:last-child{border-top:1px solid #dfdfd6;padding-top:12px}`,
 'Shadcn Space · Data Tables / TanStack Table','https://shadcnspace.com/blog/build-data-tables-using-shadcn-ui-tanstack-table');
 const send=[['Correo','Correo del cliente','hola@example.com','Se adjunta el PDF.'],['Portal','Acceso privado','Estudio norte / 041','Solo lo verá el cliente.'],['Descarga','Archivo PDF','Factura-041.pdf','Se guarda en tu equipo.']];
 add('envioFactura22','microFx','Entrega de factura','#dfa5f2','factura entrega canal correo portal descarga método envío selector grupo botones','Ayuda a elegir cómo entregar una factura y deja claro el destino y el formato antes de confirmarla.','Presenta los canales de entrega como opciones visibles en un grupo compacto.~Actualiza el resumen con el destino y el tipo de archivo de la opción elegida.~Mantén el importe y el estado de preparación constantes durante el cambio.','Una persona de administración prepara una factura para compartirla por el canal preferido del cliente.','#ebe8f4',
 `<header><b>estudio norte.</b><small>VISTA PREVIA　 /　 F–041</small></header>
 <article><div><small>FACTURA PREPARADA</small><h2>Una entrega<br>sin sorpresas.</h2><p>Revisa el destino antes de compartir el documento.</p><strong>1.248,00 €</strong></div>
 <aside><h3>Entrega de factura</h3><nav>${tabs(send,n=>n)}</nav><section>${cycle(send,(n,label,text,tip)=>'<small>'+label.toUpperCase()+'</small><b>'+text+'</b><p>'+tip+'</p>')}</section>
 <div class="edge"><span>✓　Documento listo</span><b>PDF</b></div></aside></article>`,
 `.piece{background:linear-gradient(130deg,#efecfa,#d8cfec);color:#292138;--accent:#442e60;--selected:white}header b{font-size:18px;letter-spacing:-.06em}
 article{display:grid;grid-template-columns:1fr 290px;gap:14px;align-items:center;margin-top:26px}.piece h2{font-size:40px;margin:11px 0;line-height:.96}
 article p{color:#665c75;line-height:1.38;font-size:14px;max-width:210px}
 article strong{display:block;font:25px Georgia;letter-spacing:-.04em;border-top:1px solid #34245030;padding-top:11px;margin-top:18px}
 aside{background:#ffffffed;box-shadow:0 14px 26px #42296518;border-radius:15px;padding:18px}nav{display:flex;background:#eae6f2;padding:4px;gap:2px;border-radius:9px;margin:14px 0}
 .piece button{flex:1;font:13px Arial;border-radius:6px;height:30px}section{position:relative;height:92px}.turn{padding:6px 2px}.turn b{display:block;font-size:17px;margin:6px 0 5px}.edge{border-top:1px solid #e6e1ea;padding-top:11px;font-size:13px;color:#4a3764}`,
 'Shadcn Space · Button Group','https://shadcnspace.com/components/button-group');
}
