
'use strict';
// Ejecutar en la raíz. Solo los archivos del manifiesto público pueden exportarse.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const required = [
  'portada.jpg','galeria.jpg','ejercicios.jpg','CLOUDFLARE.md','CONTRIBUTING.md','wrangler.jsonc','.node-version','README.md','AGENTS.md','SECURITY.md','.gitignore','package.json',
  'build.cjs','catalogo.json','scripts/verificar.cjs','scripts/exportar.cjs'
];
const patterns = [
  /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/,
  /\b(?:gh[opsru]_[a-zA-Z0-9]{20,}|github_pat_[a-zA-Z0-9_]{20,}|sk-(?:proj-)?[\w-]{25,}|AKIA[A-Z0-9]{16}|AIza[\w-]{35}|xox[bpars]-[\w-]{16,})/,
  /(?:password|passwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token)\s*['"]?\s*[:=]\s*['"][^'"\r\n]{8,}['"]/i,
  /https?:\/\/[^\s/@"']+:[^\s/@"']+@/,
  /(?:appgprj_[a-zA-Z0-9]+|git\.chatgpt-team\.site|\/workspace\/scratch\/|\/home\/agent\/|\/mnt\/data\/)/,
  /\b(?:authorization\s*:\s*bearer|x-api-key:)\s+[a-z0-9_.=-]{12,}/i
];
function filesForRelease(){
  const files=required.slice();
  for(const dir of ['src','dist','scripts']){
    const here=fs.lstatSync(dir);
    assert(here.isDirectory()&&!here.isSymbolicLink(),dir);
    const rule=dir==='src'?/^[\w-]+\.(?:css|js|html|json)$/:
      /^(?:_headers|index\.html|Trama-apertura\.html|Trama\.woff2|marca\.svg|Inter-OFL\.txt|style\.css|[\w-]+\.webp|[\w-]+\.[0-9a-f]{9}\.js)$/;
    for(const name of fs.readdirSync(dir).sort()){
      const file=dir+'/'+name;
      if(dir==='scripts'){assert(required.includes(file),'Revisar '+file);continue}
      assert(rule.test(name),'Archivo imprevisto en la entrega: '+file);
      files.push(file);
    }
  }
  return files;
}
function verify({strict=false}={}){
  const files=filesForRelease();
  if(strict){
    const allow=new Set(files.map(p=>p.split('/')[0]));
    for(const p of fs.readdirSync('.'))assert(allow.has(p),'Ruta adicional en la copia: '+p);
  }
  const has=pathName=>assert(files.includes(pathName),'Falta '+pathName);
  const read=p=>fs.readFileSync(p,'utf8');
  for(const f of files){
    const st=fs.lstatSync(f);
    assert(st.isFile()&&!st.isSymbolicLink()&&st.size>0,'Archivo vacío o indirecto: '+f);
    const s=read(f);
    for(const [n,re] of patterns.entries()){
      assert(!re.test(s),`Revisar posible dato privado en ${f} (regla ${n+1})`);
    }
    if(f.endsWith('.json'))JSON.parse(s);
    if(/^dist\/.*\.js$/.test(f))new vm.Script(s,{filename:f});
    if(f.startsWith('dist/')&&/\.(html|js)$/.test(f)){
      assert(!/allow-same-origin|allow-top-navigation|allow-popups|allow-forms|unsafe-eval/i.test(s),'Permisos inesperados: '+f);
      for(const match of s.matchAll(/<iframe\b[^>]*>/gi)){
        assert(match[0].includes('sandbox="allow-scripts"'),'Revisar iframe en '+f);
      }
      for(const match of s.matchAll(/<a\s[^>]*target="_blank"[^>]*>/g)){
        assert(match[0].includes('rel="noopener noreferrer"'),'Enlace sin aislamiento en '+f);
      }
    }
  }
  for (const image of ['portada.jpg','galeria.jpg','ejercicios.jpg']) {
    const data=fs.readFileSync(image);
    assert(data[0]===255&&data[1]===216&&data[2]===255,'Falta la imagen de '+image);
    assert(read('README.md').includes('('+image+')]('),'Verificar el enlace de '+image);
  }
  assert.equal(JSON.parse(read('wrangler.jsonc')).pages_build_output_dir,'./dist');
  const index=read('dist/index.html');
  for(const policy of ["base-uri 'none'","object-src 'none'","form-action 'none'","connect-src 'self'","script-src 'self'",'name="referrer" content="no-referrer"'])assert(index.includes(policy),policy);
  for(const f of ['index.html','style.css','Trama-apertura.html','Inter-OFL.txt','Trama.woff2','marca.svg','origen13.webp','casos13.webp','archivo16.webp','movil16.webp'])has('dist/'+f);
  has('dist/_headers');
  const headers=read('dist/_headers');
  for(const key of ['/*','X-Content-Type-Options: nosniff','Referrer-Policy: no-referrer','camera=()','microphone=()','geolocation=()', "frame-ancestors 'self'"])assert(headers.includes(key),key);
  for(const key of ["worker-src 'none'","img-src 'self' data: blob:","media-src 'none'","font-src 'self' data:"])assert(index.includes(key),key);
  const entrada=read('dist/Trama-apertura.html');
  const plano=read('src/sala16.js').trim();
  for (const doc of [index,entrada]){
    assert(doc.includes(plano),'El HTML y la escena de la sala no están sincronizados');
    assert(doc.includes('prefers-reduced-motion')&&doc.includes('foto.onerror=end'),'Faltan las salidas de la entrada');
    for(const [,src] of doc.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(src);
  }
  const desktop=fs.readFileSync('dist/archivo16.webp');
  const mobile=fs.readFileSync('dist/movil16.webp');
  for(const img of [desktop,mobile])assert.equal(img.toString('ascii',8,12),'WEBP');
  assert(mobile.length<desktop.length,'La versión móvil de la sala debe ser más ligera');
  assert(entrada.includes(desktop.toString('base64')),'La descarga necesita la sala integrada');
  assert(!index.includes('data:image/webp;base64,'),'La página debe elegir la imagen según el ancho');
  // La primera descarga escoge una sola textura. Probar también equipos modestos
  // y conexiones limitadas con una pantalla de escritorio.
  const preload=index.match(/<script>([\s\S]*?)<\/script>/)[1];
  for(const [width,height,dpr,connection,expected] of [
    [390,844,3,{},'archivo16.webp'],[844,390,3,{},'archivo16.webp'],
    [375,667,2,{},'archivo16.webp'],[1366,768,1,{},'archivo16.webp'],
    [390,844,3,{saveData:true},'archivo16.webp'],[360,640,1,{},'movil16.webp'],
    [1024,600,1,{effectiveType:'2g'},'movil16.webp'],[1440,900,2,{},'archivo16.webp']
  ]){
    const images=[];
    vm.runInNewContext(preload,{
      document:{createElement:()=>({}),head:{append:link=>images.push(link.href)}},
      innerWidth:width,innerHeight:height,window:{devicePixelRatio:dpr},
      navigator:{hardwareConcurrency:2,deviceMemory:2,connection}
    });
    assert.deepEqual(images,[expected],'Revisar precarga a '+width+' px y '+dpr+'×');
  }
  // El rendimiento del equipo nunca debe disminuir la resolución de la vista.
  const motor=read('src/motor.js');
  for(const mini of [true,false])for(const lite of [true,false]){
    const ctx={setTransform(){},save(){},restore(){},fillRect(){}};
    const canvas={clientWidth:360,getContext:()=>ctx};
    const create=vm.runInNewContext(motor.slice(motor.indexOf('function createMotion('),motor.indexOf('function runWeb('))+';createMotion',{window:{devicePixelRatio:3}});
    const p=create(canvas,()=>{},'#fff',100,mini,lite);
    assert.equal(canvas.width,1080);assert.equal(canvas.height,648);
    p.resize(400);assert.equal(canvas.width,1200);assert.equal(canvas.height,720);
    p.dispose();assert.equal(canvas.width,1);
  }
  // Probar la apertura en teléfono, escritorio y las dos rutas de salida.
  // No se ofrece requestAnimationFrame. La sala solo puede dibujarse al montar.
  for(const [width,height,dpr,quiet,fail] of [
    [390,844,3,false,false],[1366,768,1,false,false],[360,640,1,false,false],
    [390,844,3,true,false],[390,844,3,false,true]
  ]){
    let img,calls=0,still=0,closed=false;
    const noop=()=>{},animations=[],surfaces=[],timers=[],classes=new Set();
    const root={style:{overflow:'auto'},classList:{add:k=>classes.add(k),remove:k=>classes.delete(k)}};
    function element(tag){
      const el={
        style:{cssText:''},clientWidth:width,clientHeight:height,
        append:noop,remove:noop,replaceChildren:noop,setAttribute:noop,showModal:noop,
        close(){closed=true},
        getContext(){
          return new Proxy({canvas:el,createLinearGradient:()=>({addColorStop:noop}),drawImage(){calls++}},
            {get:(o,k)=>o[k]??noop});
        },
        animate(frames,opts){
          const a={frames,...opts,cancel(){a.cancelled=true}};
          animations.push(a);
          return a;
        }
      };
      if(tag==='canvas')surfaces.push(el);
      return el;
    }
    const hd=width*dpr>900||height*dpr>900;
    const test={
      document:{documentElement:root,createElement:element,createTextNode:noop,head:{append:noop},body:{prepend:noop}},
      performance:{now:()=>10},window:{devicePixelRatio:dpr},Path2D:class{},
      matchMedia:()=>({matches:quiet}),Image:class{constructor(){img=this;this.naturalWidth=hd?1672:1120;this.naturalHeight=hd?3344:2011}},
      setTimeout(f,ms){timers.push({f,ms});return timers.length},clearTimeout:noop,
      addEventListener:noop,removeEventListener:noop,camaraTrama(){still++}
    };
    vm.runInNewContext(read('src/apertura11.js')+';aperturaTrama("archivo16.webp")',test);
    assert(classes.has('intro13')&&root.style.overflow==='hidden');
    if(fail)img.onerror();
    else{
      img.onload();
      if(quiet){
        assert.equal(still,1);assert.equal(animations.length,0);
        assert.equal(surfaces[0].width,1170);assert.equal(surfaces[0].height,2532);
        timers.find(t=>t.ms===760).f();
      }else{
        assert(calls>=30&&calls<60&&animations.length>25,'Revisar la preparación de los planos');
        assert(surfaces.some(el=>el.width===1672&&el.height===1450));
        for(const a of animations){
          let prev=0;
          for(const f of a.frames){
            assert(Object.keys(f).every(key=>['offset','easing','transform','opacity'].includes(key)));
            assert(!/NaN|Infinity/.test(f.transform));
            if(f.offset!==undefined){assert(f.offset>=prev&&f.offset<=1);prev=f.offset}
          }
        }
        const draws=calls;
        const events=animations.filter(a=>a.onfinish).sort((a,b)=>a.delay+a.duration-b.delay-b.duration);
        const last=events.pop();
        assert(last.delay+last.duration<=4500);
        for(const a of events)a.onfinish();
        assert(!classes.has('intro13')&&!closed);
        last.onfinish();
        assert.equal(calls,draws);assert(animations.every(a=>a.cancelled));
      }
    }
    assert(closed&&classes.has('siteVisible13')&&!classes.has('intro13'));
    assert(surfaces.every(s=>s.width===1&&s.height===1));assert.equal(root.style.overflow,'auto');
  }
  const scripts=files.filter(p=>/^dist\/.*\.js$/.test(p));
  const main=scripts.find(p=>p.startsWith('dist/trama.'));
  assert(main&&index.includes(path.basename(main)),'Falta el archivo de inicio');
  const code=read(main);
  assert.doesNotMatch(code,/\.\.\.\$\(['"]dialog['"]\)/,'Para iterar por los diálogos, selecciona la lista completa');
  const chunks=JSON.parse(code.match(/^const files=(\{.*\});$/m)[1]);
  for(const filename of Object.values(chunks))has('dist/'+filename);
  assert.equal(scripts.length,Object.keys(chunks).length+1,'Quedaron bloques anteriores');
  for(const [file,key] of [['src/umbral9.js','gsap'],['src/umbral9.js','lenis'],['src/puentes.js','motion'],['src/aprende.js','gsap'],['src/integrar9.js','gsap'],['src/integrar9.js','lenis']]){
    const ver=read(file).match(new RegExp(key+'@\\d+\\.\\d+\\.\\d+/dist/'))?.[0];
    assert(ver&&index.includes('https://cdn.jsdelivr.net/npm/'+ver),'Revisar versión de '+key+' en '+file);
  }
  const {totales,fichas,colecciones,cursos,referencias,github,inspiracion,sitiosReferencia,estilos,descubrir,vistas}=JSON.parse(read('catalogo.json'));
  const ids=new Set(fichas.map(f=>f.id));
  const entries24=Object.values(sitiosReferencia).flat();
  const safe24=url=>{const u=new URL(url);assert(u.protocol==='https:'&&!u.username&&!u.password,'URL externa inválida');return u.href.replace(/\/$/,'')};
  assert.equal(new Set(entries24.map(s=>safe24(s.url))).size,entries24.length,'URL principal repetida');
  assert.equal(new Set(entries24.map(s=>s.name.toLowerCase().trim())).size,entries24.length,'Nombre repetido');
  const links24=new Set([...fichas.map(x=>'#metodo/'+x.id),...colecciones.map(x=>'#coleccion/'+x.id),...inspiracion.map(x=>'#inspiracion/'+x.id),...Object.keys(sitiosReferencia).map(k=>'#inspiracion/'+k)]);
  for(const item of entries24){
    assert(item.name&&item.tip);
    const links=item.links||[];
    assert.equal(new Set(links.map(l=>safe24(l.url))).size,links.length,item.name);
    if(item.local)assert(links24.has(item.local.url),item.local.url);
  }
  for(const s of inspiracion)assert.deepEqual(sitiosReferencia.sitios.find(t=>t.name===s.name)?.links,s.links);
  assert.equal(sitiosReferencia.premiados.length,fichas.filter(f=>f.premio).length);
  assert(sitiosReferencia.proyectos.filter(s=>s.links.some(l=>l.url.startsWith('https://godly.design/website/'))).length>=12);
  console.log('Referencias únicas',entries24.length);
  const canonical31=u=>safe24(u).split('#')[0].replace('https://www.','https://').replace(/\/$/,'');
  const targets34=new Set([...entries24.map(s=>s.url),...estilos.casos.map(row=>row[4]),...descubrir.casos.map(r=>r[2])]);
  const seen34=new Set();
  assert.deepEqual(vistas,JSON.parse(read('src/vistas34.json')));
  for(const [url,host,kind] of vistas){
    const id=canonical31(url).toLowerCase();
    assert(targets34.has(url)&&!seen34.has(id),'Miniatura fuera del catálogo o repetida '+url);
    assert(/^[a-z0-9.-]+[.][a-z]{2,}$/.test(host)&&Number.isInteger(kind)&&kind>=0&&kind<7,url);
    seen34.add(id)
  }
  for(const item of entries24)assert(seen34.has(canonical31(item.url).toLowerCase()),'Falta vista del directorio '+item.name);
  assert.equal(seen34.size,targets34.size,'Faltan vistas previas');
  const labs35=JSON.parse(read('src/practicas35.json'));
  const fotos35=JSON.parse(read('src/fotos35.json'));
  const docs35=vm.runInNewContext(read('src/documento35.js')+'\ndocumento35');
  const exercises=JSON.parse(read('catalogo.json')).ejercicios;
  assert.deepEqual(Object.keys(labs35),exercises.map(r=>r[0]));
  assert.deepEqual(new Set(Object.keys(labs35)),new Set(vistas.filter(r=>r[2]===6).map(r=>r[0])));
  const labels35=new Set(),distinct35=new Set(),used35=new Set();
  for(const [url,data] of Object.entries(labs35)){
    const [title,markup,css,js]=data;
    assert(title&&!labels35.has(title)&&!distinct35.has(markup+css+js),'Ejercicio repetido '+url);
    labels35.add(title);distinct35.add(markup+css+js);
    for(const [,key] of css.matchAll(/@(\w+)@/g)){
      assert(/^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(fotos35[key]),'Foto sin incluir '+key);
      used35.add(key)
    }
    const code=docs35(data,fotos35);
    assert(code.includes("default-src 'none'")&&code.includes('prefers-reduced-motion'),'Revisa '+url);
    assert(!/(?:https?:\/\/(?!www\.w3\.org\/2000\/svg)|<iframe\b|<form\b|\b(?:fetch|eval|WebSocket|XMLHttpRequest|localStorage|sessionStorage)\b)/i.test(code),'Dependencia inesperada '+url);
    assert.equal(code.split('<script>').length,2);
    new vm.Script(code.split('<script>')[1].split('</script>')[0],{filename:title});
  }
  assert.equal(used35.size,Object.keys(fotos35).length,'Sobran fotos en los ejercicios');
  console.log('Ejercicios autónomos con código',distinct35.size);
  const count34=Math.ceil(vistas.length/8);
  assert.equal(fs.readdirSync('dist').filter(n=>/^vistas34-[0-9]+\.webp$/.test(n)).length,count34);
  for(let i=0;i<count34;i++){
    const file='dist/vistas34-'+i+'.webp';has(file);
    const b=fs.readFileSync(file);
    assert(b.toString('ascii',8,16)==='WEBPVP8 '&&b.readUInt16LE(26)===2496&&b.readUInt16LE(28)===780,'Revisa el formato WebP y el tamaño de '+file);
  }
  console.log('Vistas previas',seen34.size,'de',targets34.size,'referencias en',count34,'láminas');
  const seen31=new Set(entries24.flatMap(r=>[r.url,...(r.links||[]).map(l=>l.url)]).map(canonical31));
  const checkURL31=(url,host)=>{
    const norm=canonical31(url);
    assert(!seen31.has(norm),'Enlace repetido '+norm);seen31.add(norm);
    assert.equal(new URL(url).hostname.replace(/^www[.]/,''),host);assert(estilos.fuentes[host]);
  };
  assert(Number.isInteger(estilos.nuevos)&&estilos.nuevos>0&&estilos.nuevos<=estilos.casos.length);
  const demos31=new Set(),titles31=new Set(),tips31=new Set();
  for(const [key,t] of Object.entries(estilos.temas)){
    assert(ids.has(t.demo)&&!demos31.has(t.demo));
    demos31.add(t.demo);
    assert(t.related.every(x=>ids.has(x))&&t.links.length>=3);
    assert(estilos.casos.some(c=>c[1]===key&&(!t.origen||t.origen===c[4])));
    for(const [,url,host] of t.links)checkURL31(url,host);
  }
  for(const [title,key,style,tip,url,host] of estilos.casos){
    const t=title.toLowerCase().trim();
    assert(t&&!titles31.has(t)&&estilos.temas[key]&&style&&tip.length>28,title);titles31.add(t);
    assert(!tips31.has(tip),title);tips31.add(tip);
    checkURL31(url,host)
  }
  console.log('Estilos',demos31.size,'demos,',titles31.size,'casos,',seen31.size,'destinos en ambos módulos');
  const grupos33=Object.keys(descubrir.secciones);
  assert.deepEqual(grupos33.slice(0,14),'trending websites posts herramientas recursos ofertas plantillas apps iconos logos og hero cta footer'.split(' '));
  const unicos33=new Set([...seen31,...github.map(canonical31)].map(u=>u.toLowerCase()));
  const nombres33=new Set();
  for(const [group,name,url,tip,tech] of descubrir.casos){
    const key=canonical31(url).toLowerCase(),title=name.toLowerCase().trim();
    assert(!unicos33.has(key)&&!nombres33.has(title)&&!tips31.has(tip),'Duplicado en Descubrir '+name);
    assert(grupos33.slice(1,14).includes(group)&&grupos33.slice(14).includes(tech)&&tip.length>35,name);
    unicos33.add(key);seen31.add(key);nombres33.add(title);tips31.add(tip);
  }
  for(const [key,[name,desc,demos]] of Object.entries(descubrir.secciones)){
    assert(name&&desc&&demos.length===3&&new Set(demos).size===3&&demos.every(id=>ids.has(id)),key);
    assert(key==='trending'||descubrir.casos.some(r=>r[0]===key||r[4]===key),key);
  }
  assert.equal(new Set(descubrir.appsExistentes).size,descubrir.appsExistentes.length);
  for(const n of descubrir.appsExistentes)assert(!nombres33.has(n.toLowerCase())&&estilos.casos.some(r=>r[0]===n&&r[5]==='godly.design'),n);
  console.log('Descubrir',grupos33.length,'secciones,',nombres33.size,'nuevas referencias,',seen31.size,'destinos únicos en los tres módulos');
  const featured=inspiracion.flatMap(s=>s.ids);
  const directories=inspiracion.flatMap(s=>s.links.map(l=>l.url));
  assert.equal(new Set(inspiracion.map(s=>s.id)).size,inspiracion.length);
  assert.equal(new Set(directories).size,directories.length);
  assert.deepEqual(inspiracion.find(s=>s.id==='godly').links.slice(0,3).map(l=>l.label),['Trending','Websites','Posts']);
  assert.deepEqual([...featured].sort(),fichas.filter(f=>f.id.endsWith('22')).map(f=>f.id).sort());
  const inlineSources=Object.values(JSON.parse(code.match(/^const sources=(\{.*\});$/m)[1])).map(r=>r[1]);
  for(const id of featured){
    const card=fichas.find(f=>f.id===id);
    assert(card.fuente===card.inspiracion&&inlineSources.includes(card.fuente),'Fuente ausente del inspector de '+id);
  }
  assert(ids.has('sala16')&&ids.has('universo13'));
  assert(code.includes('#metodo/sala16')&&code.includes('Trama-apertura.html'));
  assert.equal(ids.size,totales.fichas);
  assert.equal(fichas.length,ids.size);
  assert.equal(totales.fichas,totales.web+totales.general);
  assert.equal(totales.web,totales.sitios+totales.secciones+totales.efectos);
  const urls=new Set(referencias.map(r=>r.url));
  assert.equal(urls.size,referencias.length);
  for(const url of [...urls,...github,...directories]){const target=new URL(url);assert(target.protocol==='https:'&&!target.username&&!target.password)}
  for(const f of fichas){
    assert(f.titulo&&f.objetivo&&f.ejemplo&&f.pasos.length===3&&urls.has(f.fuente)&&f.ruta==='#metodo/'+f.id,f.id);
    if(f.imagen)has('dist/'+f.imagen);
  }
  for(const c of colecciones)assert(c.ids.every(id=>ids.has(id)),c.id);
  assert.deepEqual(cursos.map(c=>c.ruta),['#curso/gsap','#curso/scroll','#curso/3d']);
  // Genera vistas y descargas de cada curso con y sin la imagen en memoria.
  const photoURL='proyectos.webp',location=new URL('https://trama.example/');
  const imagesData={[photoURL]:'data:image/webp;base64,'+fs.readFileSync('dist/'+photoURL).toString('base64')};
  const deps=read('src/puentes.js').split("let engine=")[0];
  const {integridadTrama,scriptTrama}=vm.runInNewContext(deps+';({integridadTrama,scriptTrama})');
  assert.equal(Object.keys(integridadTrama).length,6);
  assert.throws(()=>scriptTrama('https://otro.example/externo.js'),/sin verificar/);
  for(const [src,digest] of Object.entries(integridadTrama)){
    assert(/^sha384-[A-Za-z0-9+/]{64}$/.test(digest));
    assert(index.includes(src.slice(0,src.lastIndexOf('/')+1)));
    const tag=scriptTrama(src);
    for(const value of ['crossorigin="anonymous"','referrerpolicy="no-referrer"','integrity="'+digest+'"'])assert(tag.includes(value));
  }
  assert(code.includes('tag.integrity=huellaTrama(src)'));
  const kit=vm.runInNewContext(deps+read('dist/'+chunks.integrar9)+';utilidades9',{location});
  const sample=kit(['letras','scroll','plano','vidrio']);
  assert.equal((sample.match(/integrity="sha384-/g)||[]).length,3);
  const lessonSample=vm.runInNewContext(deps+read('dist/'+chunks.cursos)+';lessonSample',
    {photoURL,location,imagesData,URL,document:{baseURI:location.href}});
  for(const curso of cursos){
    for(const [preview,embed] of [[true,false],[false,true],[false,false]]){
      const html=lessonSample(curso.id,curso.value,preview,embed);
      assert(html.includes('<title>'+curso.subtitle+'</title>'));
      if(curso.id==='scroll')assert(html.includes((preview||embed)?imagesData[photoURL]:new URL(photoURL,location).href));
      assert.equal((html.match(/integrity="sha384-/g)||[]).length,preview||curso.id==='3d'?0:curso.id==='scroll'?3:1);
      const inline=html.match(/<script>([\s\S]*?)<\/script>/);
      assert(inline,curso.id);
      new vm.Script(inline[1],{filename:curso.id+'.html'});
    }
  }
  console.log(`Verificación local correcta. ${files.length} archivos, ${ids.size} fichas, ${scripts.length} módulos y ${cursos.length} cursos.`);
  return files;
}
module.exports=verify;
if(require.main===module)verify({strict:process.argv.includes('--copia')});
