// Compilar desde la raíz del proyecto. Los recursos originales se conservan en dist/.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const read=f=>fs.readFileSync('src/'+f,'utf8'),write=(f,v)=>fs.writeFileSync('dist/'+f,v);
const js=f=>read(f+'.js')+'\n',base=js('visual').split('const demoBase=')[0],vis=js('visual').slice(base.length);
const packs9=['focos9','cristal9','patrones9','portadas9'];
const source=['web1','web2','web3','web4','web5','web6','web7','web8','temas','tacto','taller','paseo','esculturas','impresion','opticas','kinetic9','ingenios9','manos9'];
const root=js('catalogo')+js('referencias')+js('scout')+js('fuentes9')+base+js('motor')+js('movimiento')+js('gestos')+js('sitios')+js('vitrina')+js('muestras')+js('mas')+js('indicadores9')+js('series')+js('portales')+js('autor')+js('interacciones')+packs9.map(js).join(';\n')+js('relatos9')+js('rutas9');
const seleccion=['godly22','editorial22','gestos22','ripplix22','space22','productos22'];
const atlas31=JSON.parse(read('estilos31.json'));
const talleres='\nconst atlas31='+JSON.stringify(atlas31)+';\n'+js('secciones31')+js('escenas33')+seleccion.map(js).join('\n')+js('taller12')+js('curados12')+js('universo13')+js('galaxia13')+js('casos13')+js('sala16')+js('turno16');
const generalFiles=['ux','estudio','paleta','secuencias','formularios11','interfaces12','general13'].filter(k=>fs.existsSync('src/'+k+'.js'));
const full=vm.runInNewContext(root+source.map(js).join('\n')+talleres+'\n;({categories,order,webFx,methods,recent,demand,popular,collections,sources,scenes,siteIds,blockIds,scoutLinks})');
const {categories,order,webFx,methods,recent,demand,popular,collections,sources,scenes}=full;
// Una selección compartida para el índice, el buscador y los módulos que se publican.
const retired=Object.values(JSON.parse(read('seleccion12.json'))).join(' ').trim().split(/\s+/);
assert.equal(new Set(retired).size,retired.length);
const oldCount=Object.keys(methods).length;
for(const id of retired){
 assert(methods[id],'Ficha no encontrada '+id);
 delete methods[id];delete webFx[id];delete demand[id];delete scenes[id];
}
for(const group of [order,recent,popular,...Object.values(collections).map(c=>c[2])]){
 const kept=group.filter(k=>methods[k]);
 group.splice(0,group.length,...kept)
}
const keys12=Object.keys(methods);
const archived=new Set(retired);
const valid=k=>!archived.has(k);
const generalScenes=vm.runInNewContext(root+vis+generalFiles.map(js).join(';\n')+';scenes');
assert.equal(oldCount-retired.length,keys12.length);
console.log('Retiradas',retired.length);
console.log('Total',order.length+Object.keys(webFx).length, 'Web',Object.keys(webFx).length,'General',order.length);
for(const id of Object.keys(methods)){const m=methods[id];assert(m.steps.length===3&&m.goal&&m.example&&sources[m.ref],id)}
const json=JSON.stringify;
const decl=entries=>Object.entries(entries).map(([k,v])=>'const '+k+'='+json(v)+';\n').join('');
const tokens=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const keys=m=>{
 const present=new Set(tokens(m.title+' '+m.goal+' '+categories[m.category]));
 return [...new Set(tokens(m.terms))].filter(t=>!present.has(t)).join(' ')
};
// La galería solo necesita los datos que se ven o se pueden buscar.
const subset=lst=>lst.map(id=>{
 const m=methods[id],d=lite[id], row=[id,m.title,m.category,m.goal,keys(m).split(' ').filter(t=>!common.has(t)).join(' ')];
 if(d)row.push(d.color,d.chunk);
 else if(m.fields)row.push(1);
 return row
});
const common=new Set('gsap css html codigo ui'.split(' '));
const grouped={},lite={},inline=[],files={},story9={},baseStories={},cssByPack={};
for(const [id,d] of Object.entries(webFx)){
 if(d.css){if(d.story&&id.endsWith('9')){story9[id]=[d.motion,d.sub];lite[id]={color:d.color,chunk:d.asset==='mundos.webp'?'relatos9':'rutas9',preset:true}}
 if(d.story&&!id.endsWith('9')){
   baseStories[id]=[d.motion,d.sub];
   lite[id]={color:d.color,chunk:'historias',preset:true};
 }
 if(!d.story){
  const src=d.pack||(d.lab?'muestras':'gestos');
  const list=cssByPack[src]??=[];
  // Las fichas de diseño se entregan en grupos breves. No se envían las descartadas.
  const name=src+Math.floor(list.length/7);
  lite[id]={color:d.color,chunk:name,preset:true,asset:d.asset||undefined};
  list.push({id,name});
 }continue;}
 assert.equal(typeof d.draw,'function',id);
 const m=methods[id],name=d.pack||m.category;
 lite[id]={color:d.color,chunk:name};
 (grouped[inline.includes(id)?'first':name]??=[]).push('FX('+json([id,m.category,m.title,d.color,m.terms,m.goal,m.steps.join('~'),m.example]).slice(1,-1)+','+d.draw.toString()+');'+(d.asset?'webFx.'+id+'.draw.artURL=webFx.'+id+'.asset='+(id==='sala16'?'(document.getElementById("tramaSala")?.getAttribute("href")||"archivo16.webp")':json(d.asset))+';':''));
}
const chunk=(name,str)=>{
 new vm.Script(str,{filename:name});
 const file=name+'.'+crypto.createHash('sha256').update(str).digest('hex').slice(0,9)+'.js';
 write(file,str);files[name]=file;
};
for(const f of fs.readdirSync('dist'))if(/^[a-zA-Z0-9]+\.[0-9a-f]{9}\.js$/.test(f))fs.unlinkSync('dist/'+f);
for(const [name,fx] of Object.entries(grouped))if(name!=='first')chunk(name,fx.join('\n'));
const detailed=Object.fromEntries(order.map(id=>[id,methods[id]]));
// Serialización de la versión final de cada diseño, incluidas las correcciones de arte.
for(const list of Object.values(cssByPack)){
 const distinct=[...new Set(list.map(item=>item.name))];
 for(const name of distinct){
  const rows=list.filter(o=>o.name===name).map(({id})=>{
   const d=webFx[id],m=methods[id],s=scenes[id];
   return [id,d.markup,d.style,d.background,d.frames,d.seconds,d.asset||'',!!d.transition,s.tip,m.example,m.steps,m.ref]
  });
  let prefix=rows.length>1?rows[0][2]:'';
  for(const row of rows){let i=0;while(i<prefix.length&&row[2][i]===prefix[i])i++;prefix=prefix.slice(0,i)}
  if(prefix)for(const row of rows)row[2]=row[2].slice(prefix.length);
  chunk(name,'tramaCSS('+json(prefix)+','+json(rows)+');')
 }
}
const dataGeneral=order.map(id=>{
 const d=generalScenes[id];
 return 'D('+json([id,d.bg,d.body,d.css,d.range]).slice(1,-1)+','+(d.js?.toString()||'null')+','+json(d.tip)+');'
});
chunk('general','"use strict";\nObject.assign(methods,'+json(detailed)+');\n'+vis.slice(0,vis.indexOf('const mist='))+'\n'+dataGeneral.join('\n')+'\n'+js('secuencias'));
// Solo se mandan los títulos y movimientos de las portadas antes de que se acerquen al visor.
const siteText=js('sitios');
const startStory=siteText.indexOf('function registerStory(');
const startScreens=siteText.indexOf('\n{\n const p=storyPhoto',startStory);
const endScreens=siteText.indexOf('const broadGroups=');
assert(startStory>0&&startScreens>startStory&&endScreens>startScreens);
const galleryPatch=siteText.indexOf('// Dirección fotográfica');
assert(galleryPatch>endScreens);
const siteRuntime=siteText.slice(0,startScreens)+'\n'+siteText.slice(endScreens,galleryPatch);
chunk('historias','(()=>{const siteIds=[],blockIds=[];\n'+siteText.slice(startStory,endScreens)+siteText.slice(galleryPatch)+js('vitrina')+js('portales')+js('autor')+'})();');
const directory=vm.runInNewContext(js('fuentes22')+';({bases22,seleccion22})');
const inspirationIds=directory.bases22.flatMap(s=>s.ids);
const inspos22=Object.fromEntries(inspirationIds.map(id=>[id,sources[methods[id].ref]]));
assert.deepEqual([...directory.seleccion22].sort(),[...inspirationIds].sort());
assert.deepEqual([...inspirationIds].sort(),Object.keys(webFx).filter(k=>k.endsWith('22')).sort());
for(const s of directory.bases22)for(const id of s.ids)methods[id].terms+=' '+s.name+' inspiracion';
const descubrir=JSON.parse(read('descubrir33.json'));
const practicas35=JSON.parse(read('practicas35.json'));
const fuentes35=Object.entries(practicas35).map(([url,[title]])=>{
 const ref=descubrir.casos.find(r=>r[2]===url);
 const style=atlas31.casos.find(r=>r[4]===url);
 assert(ref||style,'Ejercicio sin referencia '+url);
 return [url,title,ref?ref[1]:style[0],(ref||style)[3]]
});
chunk('ejercicios35',decl({practicas35})+js('documento35'));
chunk('fotos35',decl({fotos35:JSON.parse(read('fotos35.json'))}));
const previews34=JSON.parse(read('vistas34.json'));
chunk('inspiracion',js('fuentes22')+decl({inspos22,previews34,fuentes35,referencesCSS24:read('directorio24.css')})+js('vistas34')+js('estudios35')+js('directorio24')+js('explorar24')+js('inspiracion22'));
chunk('estilos31',decl({atlas31,stylesCSS31:read('estilos31.css')})+js('estilos31'));
const apps33=descubrir.appsExistentes.map(n=>{
 const [name,key,,tip,url]=atlas31.casos.find(r=>r[0]===n&&r[5]==='godly.design');
 return ['apps',name,url,tip,({espacio:'3d',galeria:'fotos',tipografia:'texto',nav:'menu',producto:'fotos',prueba:'entrada',precios:'datos',contacto:'menu',faq:'menu',footer:'texto',hero:'entrada'})[key]||key]
});
chunk('descubrir33',decl({discoverData33:descubrir,apps33,styleDiscover33:read('descubrir33.css')})+js('descubrir33'));
chunk('panel',js('panel'));
chunk('integrar9',js('integrar9'));
for(const k of ['relatos9','rutas9'])chunk(k,js(k));
chunk('cursos',js('aprende'));
const small=decl({canvasPacks:Object.keys(grouped),story9,baseStories,categories,sources:Object.fromEntries(Object.entries(sources).filter(([k])=>!Object.values(full.scoutLinks).includes(k)&&!js('scout').includes("['"+k+"',"))),order,fichas:subset([...order,...Object.keys(lite)]),recent,demand,popular,collections,files});
const unpack=`function tramaCSS(prefix,rows){
 for(const [id,markup,style,background,frames,seconds,asset,transition,tip,example,steps,ref] of rows){
  const d=webFx[id];Object.assign(d,{css:true,markup,style:prefix+style,background,frames,seconds,asset,transition});
  Object.assign(methods[id],{example,steps,ref});cssIds.add(id);
  D(id,'#141414',markup,'','Velocidad|25|220|100|%',null,tip)
 }
}
const methods={};
for(const [id,title,category,goal,terms,flag,chunk] of fichas)methods[id]={id,title,category,goal,terms,fields:flag===1};
`;
const loadLite=`for(const [id,,,,,color,chunk] of fichas)if(chunk)webFx[id]={color,chunk,preset:!canvasPacks.includes(chunk)};
fichas.length=0;
`;
const lazyStory='siteIds.push(...'+json(full.siteIds)+');blockIds.push(...'+json(full.blockIds)+');\n'+
 'for(const [id,[motion,sub]] of Object.entries({...baseStories,...story9}))Object.assign(webFx[id],{motion,sub,preset:true,story:true});\n';
const bundle='"use strict";\n'+small+unpack+js('scout')+base+js('motor')+js('movimiento')+loadLite+siteRuntime+lazyStory+js('carga')+js('premios')+js('indice')+js('recursos')+js('puentes')+js('galeria')+js('prompts')+decl({pasosBase:JSON.parse(read('pasosSitios9.json'))})+js('ayuda9')+js('app')+js('orbita13')+js('umbral9');
// Verificación independiente en cada compilación. También detecta pérdidas al reanudar.
const catalog=vm.runInNewContext(bundle.replace(js('carga'),'').split('const preferStill=')[0]+';({methods,order,motionIDs,motionNames,webFx,collections,alexKeys,alexRepos})');
const uniq=(items,where)=>assert.equal(items.length,new Set(items).size,'Duplicado en '+where);
uniq(catalog.order,'fichas');uniq(catalog.order.map(k=>methods[k].title.toLowerCase().trim()),'títulos');
uniq(catalog.motionNames,'referencias');uniq(catalog.alexRepos,'repositorios');
assert.equal(catalog.motionNames.length,catalog.motionIDs.length);
assert(catalog.alexKeys.every(k=>catalog.collections[k]));
for(const [k,[name,,ids]] of Object.entries(catalog.collections)){
 assert(ids.length,'Colección vacía '+k);uniq(ids,name);for(const id of ids)assert(catalog.methods[id],k+' / '+id)
}
for(const [id,obj] of Object.entries(catalog.webFx))assert(obj.story||files[obj.chunk],id);
const uniqueScenes=Object.entries(webFx).map(([id,d])=>d.css?d.markup+d.style:d.draw.toString());
uniq(uniqueScenes,'escenas');
const normalized=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
uniq(catalog.order.map(id=>normalized(methods[id].title)),'nombres');
uniq(catalog.order.map(id=>normalized(methods[id].goal)),'objetivos');
uniq(Object.values(webFx).filter(d=>d.css).map(d=>normalized(d.markup)),'composición HTML');
uniq(Object.values(webFx).filter(d=>d.draw).map(d=>d.draw.toString().replace(/\s|\/\/[^\n]*/g,'')),'dibujos');

uniq(order.map(id=>{assert(generalScenes[id],id);return JSON.stringify(generalScenes[id],(key,v)=>['id','tip'].includes(key)?undefined:v)}),'vistas generales');
const detail=vm.runInNewContext(bundle.replace(js('carga'),'').split('const preferStill=')[0]+';({librariesUI,premios,scouts,scoutOrder,webIds,generalIds,awardList,webGroup,originals,motionLink,linksFromX,reelCredits})');
uniq(detail.librariesUI.map(e=>e[0]),'bibliotecas');
uniq(detail.premios.map(e=>e[1]),'sitios premiados');
assert.deepStrictEqual([...detail.scoutOrder].sort(),[...detail.scouts].flatMap(r=>r.slice(5,7)).sort());
for(const id of detail.webIds)assert(categories[methods[id].category],id);

assert.equal(Object.keys(story9).length,22);assert.equal(Object.keys(baseStories).length+Object.keys(story9).length,full.siteIds.length+full.blockIds.length);assert.equal(catalog.order.length,keys12.length);assert.equal(detail.webIds.length,Object.keys(webFx).length);assert.deepStrictEqual([...catalog.order].sort(),keys12.sort());
assert.equal(catalog.collections.scout[2].length,20);assert.equal(catalog.collections.premios[2].length,detail.premios.length);
console.log('Premiados',catalog.collections.premios[2].length,'Tool Scout',catalog.collections.scout[2].length);
chunk('trama',bundle);
write('style.css',read('style.css').replaceAll('Inter.woff2','Trama.woff2')+'\n'+read('galeria.css')+'\n'+read('temas.css').trimEnd()+'\n'+read('sitios.css').trimEnd()+'\n'+read('amplia.css').trimEnd()+'\n'+read('limpio9.css').trimEnd()+'\n'+read('inspiracion22.css').trimEnd()+'\n');
write('index.html',read('index.html').replace('{{entrada11}}',()=>js('sala16')+js('apertura11')).replaceAll('{{totalWeb}}',Object.keys(webFx).length).replaceAll('Inter.woff2','Trama.woff2').replace(/<script defer src="catalogo\.js">[\s\S]*?<link rel="stylesheet" href="galeria\.css">/,'<script defer src="'+files.trama+'"></script>'));
const size=f=>fs.statSync('dist/'+f).size;
console.log('Inicial', ['index.html','marca.svg','Trama.woff2','style.css',files.trama].reduce((n,f)=>n+size(f),0),'bytes. General',size(files.general),'bytes. Bloques',Object.keys(files).length);
{
 const sala="data:image/webp;base64,"+fs.readFileSync('dist/archivo16.webp').toString('base64');
 const font="data:font/woff2;base64,"+fs.readFileSync('dist/Trama.woff2').toString('base64');
 const file=`<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Apertura de Trama</title>
<style>body{margin:0;background:#101115;color:#f3f4fb;font-family:Inter,Arial,sans-serif}main{display:grid;place-items:center;min-height:100vh;text-align:center;background:radial-gradient(ellipse at top,#201f23,#070708 70%)}h1{font-size:clamp(3.4rem,11vw,9rem);line-height:1;letter-spacing:-.07em;margin:0 0 .43em}a{color:#101115;background:#f3eee8;font-weight:600;border-radius:100px;display:inline-block;padding:.92em 1.5em;text-decoration:none}a:hover{background:#ffd5a0}</style>
</head><body>
<script>
/* Cambia el nombre entre comillas y reemplaza el contenido de main por tu página.
   El diálogo se retira solo. Si tu animación depende de la entrada, usa entrada.then(...).
   La imagen reúne puertas, sala, quince escenas y operador. Implementación original de Trama. */
const marca = 'Trama.';
${js('sala16')}
${js('apertura11')}

const imagen = ${JSON.stringify(sala)};
if(window.FontFace){const fuente = new FontFace('Inter','url(${font})',{weight:'100 900'});document.fonts.add(fuente);}
const entrada = aperturaTrama(imagen,marca);
document.addEventListener("DOMContentLoaded",()=>{document.querySelector("main h1").textContent=marca});
</script>
<main><div><h1>Trama.</h1><a href="https://trama-uiux.rarefoal32.chatgpt.site/#web" rel="noreferrer">Explorar la galería ↗</a></div></main>
</body></html>`;
 new vm.Script(file.split('<script>')[1].split('</script>')[0]);
 write('Trama-apertura.html',file);
}

// Índice para personas y herramientas de mantenimiento. No se envía al iniciar la web.
{
 const agenda=vm.runInNewContext(js('aprende').split('function lessonSample(')[0]+';({lessonsData,lessonOrder})');
 const repos=vm.runInNewContext(js('carga').split('const stateChunks=')[0]+';motionSources');
 const projects=[...new Set([...repos.map(r=>r[2]),...catalog.alexRepos,...detail.linksFromX])];
 const indicados=[...detail.webIds,...detail.generalIds];
 assert.deepStrictEqual([...indicados].sort(),[...catalog.order].sort());
 const fichas=indicados.map(id=>{
  const m=methods[id],fx=webFx[id],key=m.ref,area=fx?'web':'general';
  const archivo=fx?.asset||(fx?.story?'proyectos.webp':generalScenes[id]?.css.match(/[\w-]+\.webp/)?.[0]);
  if(archivo)assert(fs.existsSync('dist/'+archivo),id+' / '+archivo);
  return {id,area,titulo:m.title,ruta:'#metodo/'+id,grupo:fx?detail.webGroup(id):m.fields?'ux':'ui',
   categoria:categories[m.category],tipo:fx?fx.css?'CSS':'Canvas':m.fields?'Plantilla UX':'UI interactiva',
   objetivo:m.goal,pasos:m.steps,ejemplo:m.example,campos:m.fields,imagen:archivo||undefined,
   fuente:sources[key][1],credito:detail.reelCredits[id]||undefined,
   inspiracion:inspos22[id]?.[1]||(detail.originals[id]?detail.motionLink(id):undefined),premio:detail.awardList[id]};
 });
 const referencias=Array.from(new Map(Object.values(sources).map(([nombre,url])=>[url,{nombre,url}])).values());
 const contenido={
  formato:1,totales:{fichas:fichas.length,web:detail.webIds.length,general:detail.generalIds.length,
   sitios:fichas.filter(f=>f.grupo==='sites').length,secciones:fichas.filter(f=>f.grupo==='blocks').length,
   efectos:fichas.filter(f=>f.grupo==='fx').length,cursos:agenda.lessonOrder.length},
  cursos:agenda.lessonOrder.map(id=>({id,ruta:'#curso/'+id,...agenda.lessonsData[id]})),
  estilos:atlas31,descubrir,vistas:previews34,ejercicios:fuentes35,
  sitiosReferencia:vm.runInNewContext(js('directorio24')+';makeIndex24(bases22,librariesUI,sources,awardList)',{bases22:directory.bases22,librariesUI:detail.librariesUI,sources,awardList:detail.awardList}),
  inspiracion:directory.bases22,fichas,colecciones:Object.entries(catalog.collections).map(([id,[nombre,objetivo,ids]])=>({id,nombre,objetivo,ids})),
  referencias,github:projects.map(k=>'https://github.com/'+k)
 };
 fs.writeFileSync('catalogo.json',JSON.stringify(contenido,null,2)+'\n');
 console.log('Catálogo',contenido.totales);
}
