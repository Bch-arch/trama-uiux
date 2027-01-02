'use strict';
document.head.append(Object.assign(document.createElement('style'),{textContent:styleDiscover33}));
const sections33=discoverData33.secciones, keys33=Object.keys(sections33);
const references33=[...discoverData33.casos,...apps33].map(([group,name,url,tip,kind],id)=>{
 const host=new URL(url).hostname.replace(/^www\./,'');
 const technique=sections33[kind]||sections33[group];
 const terms=fold([name,host,tip,technique[0],sections33[group][0],group,kind].join(' '));
 return {group,name,url,tip,kind,host,id,terms};
});
const group33=k=>references33.filter(r=>keys33.indexOf(k)<14?r.group===k:r.kind===k);
const discoverView33=k=>'#descubrir'+(k==='trending'?'':'/'+k);
// Los enlaces de atribución se abren sólo al visitar la fuente.
const practice33=r=>{
 const byGroup={hero:'veloz33',og:'eco33',logos:'sello33',iconos:'prisma33',footer:'cierre33',cta:'esencia33',ofertas:'tirada33'};
 return byGroup[r.group]||(sections33[r.kind]||sections33[r.group])[2][0]
};
function brief33(r){
 const sample=methods[practice33(r)];
 return 'Diseña una interfaz para mi proyecto. Categoría de referencia · '+sections33[r.group][0]+'. Estudia «'+r.name+'» ('+r.url+') y usa textos e imágenes propios. '+r.tip+
 ' Para la interacción, toma como ejercicio «'+sample.title+'» de Trama. '+sample.goal+
 ' Entrega HTML semántico, CSS y JavaScript con GSAP para la entrada y la salida.'+
 (r.kind==='scroll'?' Vincula ScrollTrigger al avance de lectura, con scroll suave opcional en escritorio y desplazamiento nativo en móvil.':' Prioriza transform y opacity. Si añades scroll suave, conserva el desplazamiento nativo en móvil.')+
 ' Incluye una alternativa con movimiento reducido, control táctil y teclado, y detén la animación fuera de pantalla. Comprueba lectura y encuadre a 320, 390 y 1366 px.'
}
function highlights33(){
 const ranks=new Map(first34.map((i,n)=>[i,n]));
 const rank=r=>ranks.get(imageIndex34.get(r.url)?.i)??100;
 const streams=['websites','hero','posts','plantillas','apps','cta','footer','og','recursos','herramientas','logos','iconos','ofertas'].map(group33);
 const list=[];
 for(let i=0;;i++){
  const row=streams.map(s=>s[i]).filter(Boolean);if(!row.length)break;
  list.push(...row);
 }
 return list.sort((a,b)=>rank(a)-rank(b))
}
const first34=Array.from({length:16},(_,i)=>i);
// Ambos módulos se descargan en paralelo. Espera al primer render para ordenar.
let trending33;
function renderDiscover33(){
 const results=$('#discover33'),key=owns(sections33,state.source)?state.source:'trending';
 const [name,,examples]=sections33[key],index=keys33.indexOf(key),front=key==='trending';
 const terms=fold(state.query).split(' ').filter(Boolean),match=t=>terms.every(x=>t.includes(x));
 const hits=(front?(trending33||(trending33=highlights33())):group33(key)).filter(r=>match(r.terms));
 const pool=front?[...new Set([...examples,...primicias33])]:examples;
 const demos=pool.filter(id=>{const m=methods[id];return match(fold([m.title,m.terms,m.goal].join(' ')))});
 const mode=!!state.demos34;
 const channel=k=>[discoverView33(k),({cta:'Botones y CTA',og:'Imágenes OG'})[k]||sections33[k][0],k];
 const lab=state.source==='ejercicios',practices=lab?studies35.filter(r=>match(r.terms)):[];
 intro34(lab?'Ejercicios':name,lab?practices.length:mode?demos.length:hits.length,lab?'Buscar ejercicios…':mode?'Buscar demos…':front?'Buscar referencias…':'Buscar en esta sección…');
 $('#count').title=lab?'Ejercicios con código':mode?'Demos de Trama':'Referencias';
 const sections=[['',[...keys33.slice(0,3).map(channel),['#descubrir/ejercicios','Ejercicios','play']]],['',keys33.slice(3,10).map(channel)],['',keys33.slice(10,14).map(channel)],['Por técnica',motion34,true],['',[[library34[0][0],'Más sitios','grid'],['#inspiracion','Inspiración','layers']]]];
 const ctl='<button class="switch34" id="showDemo34" aria-pressed="'+mode+'">'+icon(mode?'grid':'play',16)+(mode?'Ver referencias':'Ver '+pool.length+' demos')+'</button>';
 menu34(sections,lab?'#descubrir/ejercicios':discoverView33(key),lab?'':ctl);
 if(lab){print34(results,practices,'entry33');return}
 if(index<14){
  const s=bases22[0].links[index];
  $('.rail34',$('#inspire22')).insertAdjacentHTML('beforeend','<div>'+link34(s.url,'Ver en Godly','source34')+'</div>');
 }
 $('#showDemo34').onclick=()=>{state.demos34=!mode;state.query=q.value='';state.limit31=12;render();$('#showDemo34').focus({preventScroll:true})};
 results.replaceChildren();
 if(mode&&demos.length){samples34(demos);return}
 const actions={posts:'Leer tutorial',ofertas:'Ver requisitos',recursos:'Ver GitHub'};
 print34(results,mode?[]:hits.map(r=>({...r,sub:front?({cta:'CTA',og:'Imágenes OG',footer:'Pies de página',iconos:'Iconos'})[r.group]||sections33[r.group][0]:r.host,practice:practice33(r),prompt:()=>brief33(r),action:actions[r.group]||'Ver original'})),'entry33')
}
