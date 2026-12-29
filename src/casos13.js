
// Las cantidades de las demostraciones son ejemplos, no mediciones del sitio.
{
 const examples={
  prototype:'Un hotel permite alternar entre las fechas libres y la confirmación de estancia. Comprueba si resulta fácil corregir una fecha antes de reservar.',
  heat:'En una página de hotel los visitantes pulsan la fecha de salida varias veces. Observa las sesiones antes de decidir si el calendario necesita cambios.',
  journey:'Un viajero encuentra una habitación y descubre un cargo adicional en el último paso. Prueba mostrar el precio total desde el principio.',
  system:'Un estudio conserva la misma altura y el mismo radio en todos sus botones. El foco, la espera y la confirmación conservan su tamaño.',
  ab:'Una tienda de audio compara dos botones. De cada mil visitas, 65 inician el pago con «Comprar» y 88 con «Continuar al pago». Revisa las ventas finales antes de tomar una decisión.',
  wire:'Un estudio de mobiliario pasa de un boceto con medidas y precio a una ficha de producto. Verifica si la selección de acabado sigue visible.',
  steps:'Un taller de cerámica permite elegir modalidad, definir un turno y revisar los dos datos antes de confirmar.',
  filterChip:'En un archivo de diseño, «Web» e «Identidad» devuelven juntas el proyecto de danza que incluye los dos trabajos.',
  bulkPick:'Una fotógrafa reúne las imágenes de un lanzamiento. Una casilla mixta distingue la selección parcial del álbum completo.',
  heuristic:'Salir de un editor de fotos sin guardar pone en riesgo el trabajo. El aviso ofrece guardar, descartar o volver a la edición.',
  sorting:'Ocho personas buscarían «Devoluciones» en «Pedidos», tres en «Ayuda» y una en «Cuenta». Valida el nombre con una segunda prueba.'
 };
 for(const [id,example] of Object.entries(examples))methods[id].example=example;
 Object.assign(methods.journey,{title:'Mapa de experiencia',terms:methods.journey.terms+' customer journey map'});
 methods.wire.title='Del boceto a la interfaz';
 methods.heuristic.goal='Detecta situaciones en las que la interfaz expone a una persona a perder su trabajo y prioriza la corrección.';
 methods.drag.title='Reordenar con arrastre';
 methods.bulkPick.title='Selección por lotes';
}
