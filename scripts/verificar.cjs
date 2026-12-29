
'use strict';
// Ejecutar en la raíz. Solo los archivos del manifiesto público pueden exportarse.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const required = [
  'portada.jpg','galeria.jpg','CLOUDFLARE.md','CONTRIBUTING.md','wrangler.jsonc','.node-version','README.md','AGENTS.md','SECURITY.md','.gitignore','package.json',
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
      /^(?:index\.html|Trama-apertura\.html|Trama\.woff2|marca\.svg|Inter-OFL\.txt|style\.css|[\w-]+\.webp|[\w-]+\.[0-9a-f]{9}\.js)$/;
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
  for (const image of ['portada.jpg','galeria.jpg']) {
    const data=fs.readFileSync(image);
    assert(data[0]===255&&data[1]===216&&data[2]===255,'Falta la imagen de '+image);
    assert(read('README.md').includes('('+image+')]('),'Verificar el enlace de '+image);
  }
  assert.equal(JSON.parse(read('wrangler.jsonc')).pages_build_output_dir,'./dist');
  const index=read('dist/index.html');
  for(const policy of ["base-uri 'none'","object-src 'none'","form-action 'none'","connect-src 'self'","script-src 'self'",'name="referrer" content="no-referrer"'])assert(index.includes(policy),policy);
  for(const f of ['index.html','style.css','Trama-apertura.html','Inter-OFL.txt','Trama.woff2','marca.svg','origen13.webp','casos13.webp','archivo16.webp','movil16.webp'])has('dist/'+f);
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
  // Un teléfono en modo ligero, incluso con cuadros de 45 ms, conserva 3×.
  {
    let frame,img;
    const canvas={getContext:()=>({setTransform(){}})};
    const root={style:{},classList:{add(){},remove(){}}};
    const dialog={style:{setProperty(){}},setAttribute(){},showModal(){},append(){},remove(){},clientWidth:390,clientHeight:844};
    const test={
      document:{documentElement:root,createElement:n=>n==='canvas'?canvas:n==='dialog'?dialog:{remove(){}},head:{append(){}},body:{prepend(){}}},
      window:{devicePixelRatio:3},navigator:{hardwareConcurrency:2,deviceMemory:2},
      matchMedia:q=>({matches:!q.includes('reduced-motion')}),Image:class{constructor(){img=this}},
      requestAnimationFrame:f=>{frame=f;return 1},cancelAnimationFrame(){},setTimeout(){},clearTimeout(){},
      addEventListener(){},removeEventListener(){},camaraTrama(){}
    };
    vm.runInNewContext(read('src/apertura11.js')+';aperturaTrama("archivo16.webp")',test);
    img.onload();
    for(let ms=0;ms<3700;ms+=45)frame(ms);
    assert.equal(canvas.width,1170);assert.equal(canvas.height,2532);
    frame(5800);assert.equal(canvas.width,1);assert(!root.style.overflow);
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
  const {totales,fichas,colecciones,cursos,referencias,github}=JSON.parse(read('catalogo.json'));
  const ids=new Set(fichas.map(f=>f.id));
  assert(ids.has('sala16')&&ids.has('universo13'));
  assert(code.includes('#metodo/sala16')&&code.includes('Trama-apertura.html'));
  assert.equal(ids.size,totales.fichas);
  assert.equal(fichas.length,ids.size);
  assert.equal(totales.fichas,totales.web+totales.general);
  assert.equal(totales.web,totales.sitios+totales.secciones+totales.efectos);
  const urls=new Set(referencias.map(r=>r.url));
  assert.equal(urls.size,referencias.length);
  for(const url of [...urls,...github]){const target=new URL(url);assert(target.protocol==='https:'&&!target.username&&!target.password)}
  for(const f of fichas){
    assert(f.titulo&&f.objetivo&&f.ejemplo&&f.pasos.length===3&&urls.has(f.fuente)&&f.ruta==='#metodo/'+f.id,f.id);
    if(f.imagen)has('dist/'+f.imagen);
  }
  for(const c of colecciones)assert(c.ids.every(id=>ids.has(id)),c.id);
  assert.deepEqual(cursos.map(c=>c.ruta),['#curso/gsap','#curso/scroll','#curso/3d']);
  // Genera vistas y descargas de cada curso con y sin la imagen en memoria.
  const photoURL='proyectos.webp',location=new URL('https://trama.example/');
  const imagesData={[photoURL]:'data:image/webp;base64,'+fs.readFileSync('dist/'+photoURL).toString('base64')};
  const lessonSample=vm.runInNewContext(read('dist/'+chunks.cursos)+';lessonSample',
    {photoURL,location,imagesData,URL,document:{baseURI:location.href}});
  for(const curso of cursos){
    for(const [preview,embed] of [[true,false],[false,true],[false,false]]){
      const html=lessonSample(curso.id,curso.value,preview,embed);
      assert(html.includes('<title>'+curso.subtitle+'</title>'));
      if(curso.id==='scroll')assert(html.includes((preview||embed)?imagesData[photoURL]:new URL(photoURL,location).href));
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
