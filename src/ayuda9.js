
'use strict';
const pasosEspeciales={
 rally9:['Superpón el dorsal a la imagen de pista.','Anima la nube de polvo sin mover la cabecera.','Pasa al panel de tiempos con la ruta de la etapa.'],
 abismo9:['Sitúa la medusa en un fondo azul profundo.','Radia ondas desde el centro para simular el sonar.','Acerca la imagen hasta la ficha de la especie.'],
 retina9:['Alinea el retrato con el titular.','Anima un recorte sobre la montura para enfocar la lente.','Revela la ficha de color y material.'],
 meridiano9:['Usa la cabaña como fondo con sombra para el texto.','Sube las letras con un pequeño desfase.','Desliza el calendario sin cambiar la altura de la portada.'],
 tension9:['Sitúa el producto sobre el fondo rojo.','Separa las barras del espectro y varía sus alturas.','Ancla el giro al borde de la fotografía.'],
 zumo9:['Combina la foto de fruta con letras de gran tamaño.','Estira el título sin mover su punto de apoyo.','Eleva los detalles de la receta en orden.'],
 plinto9:['Coloca la foto de la escalera en un marco.','Recórtala en tres rectángulos escalonados.','Desplaza los fragmentos a ritmos diferentes.'],
 atol9:['Centra la isla dentro de un recorte circular.','Amplía el recorte hasta llenar la portada.','Mantén las coordenadas legibles sobre el agua.'],
 lila9:['Aísla la lata en una zona de color lila.','Desplaza el producto y las letras en planos distintos.','Retira la máscara para presentar el sabor.'],
 mirador9:['Monta tres paisajes en marcos con bordes redondos.','Mueve las ventanas como un recorrido en tren.','Extiende el destino elegido sobre todo el ancho.'],
 vuelta9:['Coloca el cronómetro sobre la foto de carrera.','Anima las cifras en un espacio de ancho fijo.','Despliega los tiempos por vuelta con retrasos sucesivos.'],
 marco9:['Apila tres fotografías con el centro alineado.','Gira cada impresión con un ángulo distinto.','Pasa a los créditos sin cambiar el eje de la imagen.'],
 ingredientes:['Recorta cinco franjas de burger.webp con background-size de 100% 500%.','Asigna la altura de reposo en --y y la altura abierta en --dy.','Anima unpack durante 5,4 s. El botón data-flip fija cada estado.'],
 forno9:['Centra cinco capas sobre la masa y ajusta su giro con --r.','Inclina .spin mientras se separan las coberturas.','Desfasa cada ingrediente 95 ms y reduce la sombra al subir.'],
 carga9:['Divide .dash en cuatro columnas y tres filas con CSS Grid.','Anima el vagón en train. Déjalo quieto del 24 al 77 %.','Traza la ruta con stroke-dashoffset y edita las barras con --h.'],
 manos9:['Muestrea la luz de la foto en cache.grain para crear los puntos.','Usa spread para separar las manos tras el contacto.','Desplaza cada letra con su propio desfase y suma la posición vertical del puntero.'],
 cristalRutas:['Coloca la gráfica sobre la foto de montaña.','Aplica blur(16px) al fondo de la tarjeta translúcida.','Anima stroke-dashoffset para trazar el perfil de altura.']
};
function steps9(id){
 const d=webFx[id];
 if(d?.story&&chosenMotion(id)!==d.motion)return recipes[chosenMotion(id)];
 return pasosEspeciales[id]||pasosBase[id]||methods[id].steps;
}
function pretty9(v){
 return v.replace(/data:image\/(?:webp|png|jpeg);base64,[\w+/=]{180,}/g,fileImage(current,false)).replace(/<style>([\s\S]*?)<\/style>/g,(_,css)=>'<style>\n'+css.replace(/}\s*(?=[.#@a-zA-Z_:])/g,'}\n')+'\n</style>');
}
function ficha9(id){
 const f=webFx[id];
 if(!f)return '';
 if(f.draw)return f.draw.toString();
 const css=f.story?f.extras+'\n'+storyStyle(id,chosenMotion(id),'imagen.webp').split('animation:pageOld').slice(1).map(s=>'.pan{animation:pageOld'+s).join(''):(f.style+'\n'+cssRules(id));
 return css.replace(/}/g,'}\n').replace(/\n{3,}/g,'\n\n').trim();
}
function compact9(id){
 const output=$('#output'),frame=$('.frame',output);
 if(!frame||!webFx[id])return;
 const extras=document.createElement('details');extras.className='adjust9';
 extras.open=!!storyOptions[id]?.settings;
 extras.innerHTML='<summary>Ajustar movimiento</summary>';
 const controls=document.createElement('div');controls.className='quickPlay9';
 const row=$('.toneRow',output);if(row)for(const button of $$('button[data-stop],button[data-again]',row))controls.append(button);
 for(const el of $$('.motionPick,.timelineCtrl,.controlLine,.toneRow,.hint',output))extras.append(el);
 const bar=document.createElement('div');bar.className='fold9';bar.append(extras,controls);frame.after(bar);
 extras.ontoggle=()=>{const opt=storyOptions[id]||={};opt.settings=extras.open};
}
