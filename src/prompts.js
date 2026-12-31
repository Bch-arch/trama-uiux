"use strict";
const storyAction={
 menuSitio:'Al pulsar el botón Menú, despliega los enlaces y cambia la etiqueta a Cerrar. Actualiza aria-expanded, gestiona el foco y permite cerrar con Escape.',
 antesSitio:'Conecta el progreso a un deslizador accesible entre la fotografía original y su versión con color.',
 planesSitio:'Usa un selector mensual o anual y actualiza cada precio en su columna sin cambiar el ancho.',
 faqSitio:'Usa botones con aria-expanded. Al abrir una respuesta, cierra la anterior y desplaza las preguntas siguientes.',
 resenasSitio:'Avanza una reseña por pulsación. Ofrece controles anterior y siguiente, y conserva el nombre junto a la cita.',
 productoSitio:'Muestra los detalles al pulsar el producto y permite regresar a la ficha inicial.',
 galeriaSitio:'Sincroniza las fotografías con el desplazamiento y permite avanzar también con botones accesibles.'
};
function storyLabels(id){
 const custom={
  folioLab:['Objetos en órbita · Siete portadas en perspectiva','Mármol · Ficha de la obra y acceso a la serie'],
  corteLab:['Haz el corte · Editor, línea de tiempo y cabezal','Sin límites · Reproducción a pantalla completa'],
  nodoLab:['Tres cursores seleccionan texto y fotografía','Forma libre · Proyecto de arquitectura y contacto'],
  aeroLab:['Aero · Modelo flotando sobre el nombre','Ficha de producto y selección de talla'],
  cintaLab:['Óptica · Carrusel de fotografías en arco','Impulso · Obra seleccionada a pantalla completa'],
  irisLab:['Enfoque · Paisaje dividido en ocho franjas','IRIS / 35 · Cámara en primer plano']
 };
 if(custom[id])return custom[id];
 const source=document.createElement('template');source.innerHTML=webFx[id].markup;
 return Array.from(source.content.children,el=>Array.from(el.querySelectorAll('h1,h2,h3,p,b,.pill,.mini,.kicker')).slice(0,7).map(n=>n.innerHTML.replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()).filter(Boolean).join(' · '));
}
function storyLead(id){
 const d=webFx[id],k=chosenMotion(id);
 return k===d.motion?methods[id].goal:'Prueba «'+stylesByName[k]+'» para pasar de la primera vista a la segunda en '+methods[id].title+'.'
}
function animationPrompt(id,value,accent){
 const m=methods[id],d=webFx[id],story=d?.story,k=story?chosenMotion(id):'',desc=story?d.sub.toLowerCase():categories[m.category].toLowerCase();
 const steps=steps9(id);
 if(id==='sala16'){
  const speed=Number(value)||100;
  return [
   'Crea una apertura cinematográfica para [mi marca] con GSAP 3 y Canvas. Usa fotos o renders propios, respeta la tipografía de mi sitio y aplica '+(accent||d.color)+' al punto de luz de la marca.',
   'Prepara una puerta metálica dividida en dos hojas, una sala oscura con 15 monitores en tres filas, una consola y la silueta de quien la opera. Mantén a la persona en otra capa. Usa fotogramas de mis proyectos en cada monitor y escalona los cambios. Empaqueta los recursos en una textura para teléfono y otra para escritorio. Carga solo una.',
   'Programa una única línea de tiempo a '+speed+' %. Prepara cada plano una vez y anima solo transformaciones y opacidad. Abre la puerta desde los 0,20 s. Proyecta cada plano según su distancia a la cámara para pasar a la derecha del asiento. A los 2,06 s enciende el nombre de la marca en el monitor central. Acércate hasta cubrir la pantalla a los 3,40 s. Separa las mitades del título entre 3,82 y 4,45 s para revelar mi página, con el contenido oculto hasta ese momento.',
   'Reproduce la entrada en cada carga sin esperar un clic. Cuando termine, elimina la capa, recupera el foco y el desplazamiento y libera sus superficies de dibujo. Si falla la imagen, muestra el sitio. Con movimiento reducido, presenta una toma fija breve.',
   'Conserva el scroll nativo en iOS. En escritorio activa el scroll suave con Lenis después de la entrada y sincronízalo con ScrollTrigger si ya se usa en mi sitio. Verifica el centrado en vertical y horizontal. Entrega HTML, CSS y JavaScript, con instrucciones para cambiar la marca y las escenas.',
   'Referencia — '+linkFor(id)
  ].join('\n\n')
 }
 const kind=id.endsWith('22')&&m.category==='site'?'la portada interactiva de un sitio de ':story?(m.category==='site'?'el inicio de un sitio de ':'una sección web de '):'un componente de ';
 const input=scenes[id].range.split('|'),speed=Number(value)||100;
 const brief=['Diseña y programa '+kind+desc+' para [mi marca]. Usa «'+m.title+'» de Trama como referencia visual. Adapta las imágenes y el texto a [mi contenido]. Conserva la familia tipográfica, los tamaños, el interlineado y los pesos de mi sitio. Limita los estilos del efecto a su contenedor.'];
 if(story){
  const [first,second]=storyLabels(id);
  brief.push('Vista inicial — '+first+'\nVista siguiente — '+second+'\nMovimiento elegido — '+stylesByName[k]+'. '+(storyAction[id]||'Conecta las dos vistas al desplazamiento de la página. Usa ScrollTrigger desde "top top" hasta "+=100%" con scrub: true y fija solo la escena en escritorio. Al subir, revierte la misma transición.'));
 }else brief.push(m.goal+'\nEjemplo de uso — '+m.example);
 brief.push('Movimiento con GSAP 3\n'+steps.map((s,i)=>(i+1)+'. '+s).join('\n'));
 if(d){
  brief.push('Usa '+(accent||d.color)+' como acento con contraste legible. Velocidad al '+speed+' %. '+(story?'Para los controles directos usa una transición de '+Number((.8*100/speed).toFixed(2))+' s con power2.inOut. En los tramos ligados al scroll, adapta la distancia al ritmo elegido.':d.transition?'Separa entrada, pausa y salida en una línea de tiempo reversible.':'Conserva la interacción propia del efecto. Usa gsap.timeline para coordinar el inicio y el final.'));
 }else if(input.length>2)brief.push('Ajuste de la demostración — '+input[0]+' '+value+input[4]+'.');
 brief.push('Scroll suave y rendimiento\nRegistra ScrollTrigger. En escritorio sincroniza Lenis con gsap.ticker y ScrollTrigger.update. Si mi web ya usa Lenis o ScrollSmoother, reutiliza esa instancia y evita duplicar los bucles de animación. En iOS y pantallas táctiles conserva el desplazamiento nativo. '+(story&&storyAction[id]?'Anima la entrada de la sección con ScrollTrigger al llegar al 80 % de la ventana. El usuario controla los cambios internos.':!story?'Usa ScrollTrigger para activar la escena cuando sea visible y pausarla fuera de pantalla.':'')+' Prioriza transform y opacity. Con gsap.matchMedia adapta los tiempos al móvil. Con prefers-reduced-motion muestra todo el contenido sin animación y sin fijar la sección.');
 brief.push('Entrega HTML semántico, CSS responsive y JavaScript funcional con las importaciones exactas. Mantén navegación por teclado, foco visible y una alternativa legible si falla JavaScript. Limpia listeners, timelines y triggers al desmontar. Incluye instrucciones breves para integrarlo en mi sitio.\n\nReferencia — '+linkFor(id));
 if(/(?:22|31|33)$/.test(id)&&sources[m.ref])brief.push('Inspiración visual · '+sources[m.ref].join(' · ')+'. Crea una implementación propia con contenido y recursos autorizados.');
 return brief.join('\n\n')
}
