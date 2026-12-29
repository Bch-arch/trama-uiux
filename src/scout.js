
'use strict';
const scouts=[
 ['originKit','Originkit','https://www.originkit.dev/','Materiales y partículas','Un selector de acabados y una figura construida con partículas.','dadosTres','alasEnjambre','','components/swarm-morph'],
 ['ditther','Ditther','https://ditther.com/','Imagen en movimiento','Curvas de nivel y fallos de cinta analógica.','ridgePrint','cintaVHS','effects/ridgeline-effect/','effects/vhs-effect/'],
 ['reactBits','React Bits','https://reactbits.dev/','Controles y texto','Letras mecánicas y un control con inercia.','aletasTexto','reguladorGoma','text-animations/split-flap-text','components/elastic-slider'],
 ['unicornStudio','Unicorn Studio','https://www.unicorn.studio/','Luz y materiales','Luz entre hojas y una tela azotada por el viento.','luzVentana','telaViento','docs/effects/','docs/effects/'],
 ['spline','Spline','https://spline.design/','Producto 3D','Modelado en torno y puntos de información sobre una turbina.','tornoBarro','corteEolico','examples/pottery-studio','examples/wind-turbine'],
 ['rive','Rive','https://rive.app/','Identidad interactiva','Un emblema de ciclismo y una ficha botánica que responden a gestos.','zorroGuia','broteRive','use-cases/product-design','use-cases/websites'],
 ['shaders','Shaders','https://shaders.com/','Óptica digital','Cristal con dispersión de color y geometría celular.','prismaTexto','voronoiVivo','','docs/components/textures'],
 ['smoothUI','SmoothUI','https://smoothui.dev/','Interfaces de producto','Respuestas breves y revisión de cambios de un asistente.','opinionMini','aprobarIA','docs/components/morph-surface','docs/guides/ai-approval-flow'],
 ['componentry','Componentry','https://componentry.dev/','Contenido interactivo','Un rasgado de papel y una ruta aérea animada.','papelRoto','vueloPanel','docs/components/paper-tear','docs/components/flight-status-card'],
 ['efecto','Efecto','https://efecto.app/','Fotografía experimental','Bordado con cruces y ordenación de píxeles por brillo.','hiloCruz','pixelOrden','docs/fx/effects/halftone/cross-stitch','docs/fx/effects/glitch/pixel-sort']
];
const scoutLinks={},scoutLibraries=[],scoutOrder='dadosTres papelRoto tornoBarro aletasTexto zorroGuia ridgePrint prismaTexto luzVentana opinionMini hiloCruz vueloPanel corteEolico alasEnjambre cintaVHS reguladorGoma pixelOrden telaViento broteRive aprobarIA voronoiVivo'.split(' ');
for(const [key,name,url,kind,desc,a,b,la,lb] of scouts){
 sources[key]=[name,url];scoutLibraries.push([key,kind,desc,a+' '+b]);
 for(const [id,slug] of [[a,la],[b,lb]]){scoutLinks[id]='ref'+id;sources['ref'+id]=[name,url+slug]}
}
const surveyPictures={ridgePrint:'estudio.webp',cintaVHS:'archivo211.webp',hiloCruz:'proyectos.webp',pixelOrden:'estudio.webp',umbralAutor:'proyectos.webp',espejoAutor:'estudio.webp'};

