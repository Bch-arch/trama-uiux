"use strict";
const reelIDs=['prado9','ritual9','carmesi9','manos9','carga9',...scoutOrder,...'vidriera pieSello cumbre rostroBot movilGiro reticulas iconoArco irisColor imanes folioLab biblio filamento cintaLab retrato clima galPeonza ingredientes puntosPuente corteLab avatares ondaFoto galSqueeze galope liquida mapaTermico antesSitio arcos nieve3D disparo mapaMosaico embudoGraf consolaAgente nodoLab'.split(' ')];
const librariesUI=[...scoutLibraries,...newLibraries,
 ['msites','Sitios y secciones','Portadas, efectos sobre fotos y composiciones de producto.','mapaMosaico aeroLab focosWeb ingredientes retrato galSqueeze liquida antesSitio productoSitio petalo formaCasa senda'],
 ['horizonx','Galerías y 3D','Carruseles en perspectiva, refracciones y escenas inmersivas.','cintaLab irisLab historiaWeb galPeonza astroRings cobalt depthTunnel fold galCover nucleus'],
 ['libraries','Efectos visuales','Fotos en movimiento, materiales líquidos y señales de voz.','rostroBot aiVoice direccionVoz imanes filamento aiPixels loaderOrbit ondaFoto metalLab burbujas breathLab waveLab boxLab scanLab'],
 ['bencho','Interacciones','Previsualización de música, gráficos y controles con respuesta inmediata.','mapaTermico viniloWeb capitulosWeb estadoWeb retener pistaRecorte matrizPanel velasPanel donaGraf nivelGraf counterPop privateSum claveVer segundaAccion facturaLista puntosClave estrellas ticket dotsLab matLab morphLab loaderOrbit votar dataRadar mapWorld'],
 ['boardui','Paneles','Métricas, automatizaciones y resultados por periodo.','embudoGraf flujoWeb barrasPanel dataBars dataArea dataTiles aiNodes'],
 ['beui','Componentes','Libros, carpetas y objetos que reaccionan al tacto.','biblio cajaArchivo likePop cantidadPaso esferaEstado particleText depthPass'],
 ['transitions','Cambios de estado','Transiciones entre vistas, texto y acciones confirmadas.','clima copyPulse txtStates sacudir brilloTexto confeti cambioPlan micBell micPay inMask'],
 ['arcui','Bloques','Perfiles, comparadores, rangos y accesos por correo.','checkoutDireccion9 reservarWeb desplegarAv rangoPanel magicLink antesSitio planesSitio'],
 ['kobra','Texturas e IA','Semitonos interactivos, firmas y respuestas de un asistente.','puntosPuente conexionWeb inputGone morphIcon dayCode firmar fichasEntrada pilaAvisos consolaAgente aiStream aiTokens'],
 ['evil','Gráficos','Series temporales, anillos y comparación de categorías.','arcos barrasPartes mixtoPanel dataHeat dataFlow dataRadar donaGraf']
];
const reelCredits={prado9:'@samanastudio',ritual9:'@samanastudio',carmesi9:'@samanastudio',manos9:'SPCTR. · @jelllysenpaaai',carga9:'@settigation',folioLab:'X · @stopslopai',corteLab:'X · VBASE',consolaAgente:'AffectUI',nodoLab:'Devalley',biblio:'beUI',avatares:'Arc UI',arcos:'Evil Charts',cintaLab:'HorizonX',mapaMosaico:'MotionSites',ondaFoto:'Libraries.dev',embudoGraf:'BoardUI',clima:'Transitions.dev',puntosPuente:'Kobra',mapaTermico:'Bencho'};
function studioCollections(){
 groupCredits();extraCollections();
 const names={ingredientes:'exploded food hero exploded view despiece',antesSitio:'before after hero slider image compare',liquida:'venom fluid distortion pixels displace',filamento:'filament light button',galPeonza:'spiral gallery',retrato:'particle portrait',galSqueeze:'image accordion',galope:'ascii animation horse',nieve3D:'3d parallax photo',disparo:'dither explosion',avatares:'customer galaxy',biblio:'3d bookshelf',puntosPuente:'halftone bridge',mapaTermico:'heatmap logo thermal'};
 for(const id of reelIDs.filter(k=>methods[k]))methods[id].terms+=' video '+(reelCredits[id]?'':'tiktok ')+(names[id]||'');
 collections.videos=['De los videos','Explora las versiones de Trama y abre «Inspeccionar» para ver el código y la referencia.',reelIDs.filter(k=>methods[k])];
 for(const [k,,desc,str] of librariesUI){
  const items=[...new Set(str.split(' '))].filter(k=>methods[k]);
  for(const id of items)methods[id].terms+=' '+sources[k][0]+' '+k+' libreria';
  collections[k]=[sources[k][0],desc+(k==='motionIn'?'':' Ejemplos de Trama inspirados en el catálogo.'),items,k]
 }
}
const linksFromX=["flohoeller/affectui","greensock/GSAP","openai/plugins/tree/main/plugins/remotion","openai/whisper","mrdoob/three.js","openai/skills/tree/main/skills/.curated/hatch-pet","LottieFiles/motion-design-skill","openai/codex","openai/plugins/tree/main/plugins/game-studio","motiondivision/motion","openai/openai-fm","openai/skills/tree/main/skills/.system/imagegen","remotion-dev/remotion","openai/plugins/tree/main/plugins/figma","openai/shap-e","openai/openai-sora-sample-app","openai/plugins","openai/skills/tree/main/skills/.curated/speech","openai/plugins/tree/main/plugins/hyperframes"];
const openRepo=(url,txt)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+txt+'</a>';
function libraryHub(repos=false){
 const kit=repos==='kit';
 const buttons='<nav class="variants" aria-label="Recursos"><button data-hub="libraries" aria-pressed="'+!repos+'">Bibliotecas</button><button data-hub="repos" aria-pressed="'+(repos===true)+'">GitHub</button><button data-hub="kit" aria-pressed="'+kit+'">Integrar</button></nav>';
 if(kit)return '<div class="dialogTop"><h2 id="aboutTitle">Recursos</h2><button class="iconBtn" data-dismiss aria-label="Cerrar" autofocus>'+icon('close')+'</button></div><div class="hub">'+buttons+'<section class="kit9">Preparando la vista previa…</section></div>';
 const cards=repos?motionSources.map(([name,intro,repo,branch,license,type])=>'<article><span>'+type+'</span><h3>'+name+'</h3><p>'+intro+'</p><div class="actions">'+openRepo('https://github.com/'+repo,icon('git',16)+'Repositorio')+openRepo(branch?'https://github.com/'+repo+'/blob/'+branch+'/'+license:license,branch?'Licencia':'Guía')+'</div></article>').join(''):
 librariesUI.map(([k,tag,desc])=>'<article><span>'+tag+'</span><h3>'+sources[k][0]+'</h3><p>'+desc+'</p><div class="actions"><a href="#coleccion/'+k+'">'+icon('play',14)+'Probar '+collections[k][2].length+'</a>'+openRepo(sources[k][1],'Catálogo '+icon('link',15))+'</div></article>').join('');
 const desc=repos?'Proyectos para integrar en tu web o estudiar cómo funcionan. Revisa los términos de cada proyecto antes de publicarlo.':'En «Inspeccionar → Código» puedes probar GSAP y Motion. Las escenas de dos vistas también incluyen Lenis. Los ejemplos son de Trama. Algunos catálogos externos incluyen recursos de pago.';
 const extra=repos?repoLists():'<div class="hubNav"><a href="#inspiracion">Inspiración</a><a href="#estilos">Estilos</a><a href="#inspiracion/sitios">Sitios de referencia</a><a href="#coleccion/samana">Samana</a><a href="#coleccion/cristal">Cristal</a><a href="#coleccion/scout">Tool Scout ↗</a><a href="#coleccion/videos">'+icon('play',14)+' De los videos</a><a href="#coleccion/alex">Lista de Alex '+icon('next',16)+'</a></div>';
 return '<div class="dialogTop"><h2 id="aboutTitle">Recursos</h2><button class="iconBtn" data-dismiss aria-label="Cerrar" autofocus>'+icon('close')+'</button></div><div class="hub">'+buttons+'<p>'+desc+'</p>'+extra+'<div>'+cards+'</div></div>'
}
function reelLinks(){
 return '<div class="reelLinks"><a href="#recursos">'+icon('layers',17)+' Bibliotecas</a><a href="#coleccion/samana">Samana</a><a href="#coleccion/cristal">Cristal</a><a href="#coleccion/scout">Tool Scout</a><a href="#coleccion/alex">Lista de Alex</a><a href="#coleccion/motionIn">Motion In</a></div><details class="directorio"><summary>Publicaciones originales</summary><div class="reelLinks">'+[['postSamana','TikTok · Samana'],['samana9','Samana Studio'],['postContact','TikTok · Manos'],['postRail','TikTok · Logística'],['postAlex','X · Alex'],['postTF','X · @toolfinds_daily'],['tiktokLiu','TikTok 1'],['tiktok2','TikTok 2'],['postDeck','X · Repos'],['postEdit','X · Editor']].map(([k,name])=>openRepo(sources[k][1],name+icon('link',14))).join('')+'</div></details>'
}
