const alexKeys='inspora affectUI fondos footer iconly modulify libraries landdding motionIn boardui'.split(' ');
const alexRepos=["flohoeller/affectui","juliangarnier/anime","blender/blender","airbnb/lottie-web","konvajs/konva","motiondivision/motion","lume/lume","ManimCommunity/manim","mattdesl/gifenc","remotion-dev/skills","franciscop/ola","jonobr1/two.js","motion-canvas/motion-canvas","jeremyckahn/shifty","CreateJS/TweenJS"];
const motionIDs='muroVertical huecoFotos vidriera maquina typeLoupe tendedero geometria indiceRemolino pantallaAncha diafragma recortes laminas galCover irisLab mapWorld horizonZoom montaje hilosLuz vuelo galPeonza vivo pixelServicios cumbre esferaEstado liquida escritorio enSala auricular reticulas giroBanco scrollDeck terminalVerde silk mapaPixel spiralIndex pistaSalto pupitre boletinSur bolsaAscii clubFlor taza biblio movilGiro folioLab galFilm tarjetasFila galeriaCompra galColumn cintaLab train galSpread relief cardWake letterscape'.split(' ');
const motionNames='aperture moments boutique cabinet loupe morph amour dimension burst lens-bloom cutout emulsion frieze iris atlas reverie assembly filament fathom helix alive pixels nova isle fluid-gallery desk-95 pantheon benchmark formation revolver riffle console aurora overworld rotunda rooster-rush atelier spring cipher aster crema hardback marathon folio cinema-reel cardwall picasso-ecommerce portfolio-photographer stream-showcase momentum-slider drag-gallery membrane shape-trail liquid-type'.split(' ');
for(let i=motionIDs.length-1;i>=0;i--)if(!methods[motionIDs[i]]){motionIDs.splice(i,1);motionNames.splice(i,1)}
const originals=Object.fromEntries(motionIDs.map((key,i)=>[key,motionNames[i]]));
const displayName=slug=>slug.replaceAll('-',' ').replace(/\b[a-z]/g,c=>c.toUpperCase());
const motionLink=id=>'https://motionin.design/gallery/'+originals[id];
const alexIDs='vidriera pieSello taza iconoArco muroVertical rostroBot cumbre geometria vivo movilGiro huecoFotos cambioFoco giroBanco pulso irisColor reticulas durazno pieMenu imanes lagunaColor consolaAgente cargaReflejo hilosLuz auricular'.split(' ');
const newLibraries=[
 ['motionIn','Portafolios y tiendas','Explora una técnica por referencia. Abre la ficha para comparar el ejemplo de Trama con la pieza original.',motionIDs.join(' ')],
 ['affectUI','Interfaz para IA','Efectos para acompañar una espera, mostrar un resultado o presentar una acción.','durazno cambioFoco pisoLuz textoColor lineasFondo irisColor lagunaColor counterPop cargaReflejo inMask depthPass'],
 ['inspora','Dirección visual','Composición, identidad y movimiento para estudios creativos.','reticulas geometria diafragma vivo folioLab indice mapaMosaico'],
 ['fondos','Fondos animados','Prueba pliegues, anillos de luz y texturas en movimiento.','irisColor lagunaColor durazno pisoLuz lineasFondo moire silk polar puntosPuente'],
 ['footer','Pie de página','Prueba cierres con tipografía, menús ilustrados y llamadas a la acción.','pieSello pieMenu footerSitio ctaSitio'],
 ['iconly','Iconos','Trazo, reacción y cambios de estado de símbolos originales.','iconoArco morphIcon micBell micFab likePop'],
 ['modulify','Composición web','Combina portada, producto, precios y reserva en tu sitio.','auricular portadaSitio reticulas productoSitio planesSitio reservarWeb faqSitio'],
 ['landdding','Páginas de inicio','Portadas para una app, una editorial, una tienda y un viaje.','taza clubFlor boletinSur galeriaCompra cumbre auricular formaCasa irisLab']
];


function groupCredits(){
 const accent={vidriera:'motionIn',movilGiro:'motionIn',pieSello:'footer',pieMenu:'footer',cumbre:'motionIn',taza:'motionIn',iconoArco:'iconly',rostroBot:'libraries',imanes:'libraries',reticulas:'inspora',irisColor:'affectUI',cambioFoco:'affectUI'};
 for(const [id,k] of Object.entries(accent))if(methods[id])reelCredits[id]=sources[k][0];
 for(const id of motionIDs)methods[id].terms+=' '+displayName(originals[id])+' motionin';
 for(const id of alexIDs.filter(k=>methods[k]))methods[id].terms+=' alexpursue';
 collections.alex=['Selección de Alex','Diez recursos de diseño y movimiento. Prueba las adaptaciones de Trama o explora cada colección.',alexIDs.filter(k=>methods[k]),'postAlex'];
}
function sourceFor(id,key){
 const link=originals[id]?'<a class="source" target="_blank" rel="noopener noreferrer" href="'+motionLink(id)+'">'+icon('link',17)+'Motion In · '+displayName(originals[id])+'</a>':'';
 return (key==='motionIn'&&link?'':ref(key))+link
}
function relatedBar(group){
 if(group==='videos')return reelLinks();
 if(group==='premios')return awardStrip();
 if(group==='scout')return showTen();
 if(group==='alex')return '<details class="directorio"><summary>Ver las 10 bibliotecas</summary><div class="reelLinks">'+alexKeys.map(k=>'<a href="#coleccion/'+k+'">'+sources[k][0]+'</a>').join('')+'</div></details>';
 if(group==='motionIn')return '<details class="directorio"><summary>Índice de '+motionIDs.length+' referencias</summary><ol>'+motionIDs.map(id=>'<li><a href="#metodo/'+id+'">'+methods[id].title+'</a>'+openRepo(motionLink(id),displayName(originals[id])+' ↗')+'</li>').join('')+'</ol></details>';
 return ''
}
function repoLists(){
 const both=[...new Set([...alexRepos,...linksFromX])],repeated=both.filter(k=>linksFromX.includes(k)&&alexRepos.includes(k));
 const projects=both.map(k=>'<li>'+openRepo('https://github.com/'+k,k.replace('/tree/main/','/'))+'<small>'+(repeated.includes(k)?'Ambos':alexRepos.includes(k)?'Alex':'StopSlopAI')+'</small></li>').join('');
 return '<details class="fromX"><summary>'+both.length+' enlaces de GitHub compartidos en X</summary><p>15 de Alex y 19 de StopSlopAI. Los que coinciden aparecen una sola vez.</p>'+ref('gitAlex')+ref('postDeck')+'<ol>'+projects+'</ol></details>';
}
