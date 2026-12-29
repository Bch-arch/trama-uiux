# Cómo retomar Trama

Trama es una biblioteca en español de ejemplos de UI, UX y movimiento para gente que construye sitios web. La prioridad es la calidad de cada caso. Mantén una experiencia fluida en teléfonos modestos y en escritorio. El repositorio es suficiente para continuar desde otra cuenta.

## Dónde continuar

- El repositorio público es [Bch-arch/trama-uiux](https://github.com/Bch-arch/trama-uiux) y la web en producción es [Trama](https://trama-uiux.rarefoal32.chatgpt.site/).
- Para una IA nueva, una primera tarea útil es contrastar una propuesta con los objetivos de las fichas existentes. Si falta, prepara el cambio, comprueba el inspector y devuelve una vista previa junto con los resultados de las pruebas.
- La portada clicable del README usa `portada.jpg` y la captura de la galería usa `galeria.jpg`. Si cambian los totales, las fichas principales o el dominio, actualiza el cartel, los enlaces y la descripción del repositorio. Ambas imágenes viven en la raíz, fuera de la descarga inicial de la app.
- Al mantener el proyecto en otra cuenta se puede clonar la copia pública y trabajar en ella. La autorización para publicar en el repositorio original y la del alojamiento son independientes. Nunca pidas tokens por chat.
- La próxima tarea de alojamiento es conectar Cloudflare Pages y verificar su URL. Sigue [CLOUDFLARE.md](CLOUDFLARE.md) y comprueba que la portada, la captura, el enlace Website y las rutas profundas apuntan al dominio de producción correcto. No des por hecho que existe una integración por la presencia de un archivo de configuración.

## Primeros minutos

1. Lee [README.md](README.md) y [SECURITY.md](SECURITY.md). Si trabajas con Git, comprueba el estado y conserva cualquier edición previa.
2. Consulta [catalogo.json](catalogo.json) antes de proponer algo. Cada ficha tiene un ID estable, ruta, objetivo, pasos, ejemplo y fuente. Busca por objetivo, gesto y resultado visual. Cambiar solo el color, el texto o la foto de una ficha existente no justifica crear otra.
3. Lee los cambios recientes y ejecuta `npm test` desde la raíz de una copia de confianza. No se requiere instalación. Sirve `dist/` por HTTP. En un entorno administrado usa su mecanismo de vista previa.
4. Para una actualización nueva, confirma los datos en documentación original o en la referencia proporcionada. Registra enlaces directos y créditos. Si solo viste una captura o no pudiste acceder a un video, describe ese límite sin inventar su contenido.

La edición de partida tiene 291 fichas activas y tres cursos. El recuento posterior a cada cambio sale de `catalogo.json`. Las colecciones se solapan. Las variantes de motor, los enlaces a recursos y las propuestas de este documento quedan fuera de ese recuento.

## Mapa de código

| Cambio | Empezar por |
| --- | --- |
| Navegación, búsqueda, favoritos, diálogos y exportación | `src/app.js`, `src/index.html`, `src/carga.js` |
| Orden, vistas previas y ahorro de recursos | `src/galeria.js`, `src/secuencias.js`, `src/galeria.css` |
| Sitios y secciones | `src/sitios.js`, `src/movimiento.js`, `src/gestos.js` |
| Canvas y animaciones compartidas | `src/motor.js`, `src/universo13.js`, `src/galaxia13.js` |
| General | `src/catalogo.js`, `src/casos13.js`, `src/general13.js`, `src/interfaces12.js` |
| Inspector, variantes y prompts | `src/puentes.js`, `src/prompts.js`, `src/integrar9.js` |
| Créditos, bibliotecas y sitios premiados | `src/referencias.js`, `src/recursos.js`, `src/scout.js`, `src/indice.js`, `src/premios.js` |
| Cursos y panel | `src/aprende.js`, `src/panel.js` |
| Entrada y cabecera | `src/apertura11.js`, `src/orbita13.js`, `src/umbral9.js`, `src/limpio9.css` |

El compilador concatena módulos en orden, prepara el índice y separa grupos de carga diferida. `src/index.html` contiene marcadores que se sustituyen en `build.cjs`. Edita las fuentes y recompila. Los módulos compilados con hash cambian de nombre. Conserva los originales binarios en `dist/` y la licencia de la fuente. El repositorio contiene también trabajo histórico filtrado mediante `src/seleccion12.json`. Nunca restaures fichas retiradas para llegar a un número.

## Añadir una ficha

### Sitio, sección o efecto web

1. Define un ID alfanumérico único que empiece por una letra. Usa un título breve, tres pasos concretos, una tarea real y una fuente HTTPS. Si la referencia requiere derechos ajenos, crea una interpretación propia con elementos autorizados.
2. Para mostrar dos estados de un sitio usa `registerStory` en `src/sitios.js` siguiendo otro ejemplo del mismo archivo. Las categorías `site` y `section` distinguen sitio de sección. Revisa la elección de movimiento, el texto y el recurso al exportar. Para una transición de componente usa `cssMotion` como en `src/gestos.js`.
3. Para Canvas sigue el modelo de `src/galaxia13.js`. Registra `FX(id, category, title, color, terms, goal, steps, example, draw)` con los pasos separados por `~`. La función de dibujo se serializa. Incluye dentro de ella sus cálculos auxiliares, usa el tiempo proporcionado y evita iniciar otro bucle. Si creas un archivo, añádelo a `source` o `talleres` en `build.cjs` según sus dependencias.
4. Relaciona créditos en `sources` y `methods[id].ref`. Para un recurso nuevo revisa `assetFile`, la carga de fotos y el HTML que se descarga. Si hay un elemento reutilizable o una mejora sustancial, actualiza el ejemplo existente conservando su ID.
5. Revisa `webGroup`, `webIds` y las colecciones. Reserva las primeras posiciones para demostraciones sobresalientes y variadas. Usa criterios editoriales sin inventar datos de popularidad.

### Interfaz o método de UX

1. En `src/catalogo.js`, antes de construir `order`, usa `group` con una fila por método. El formato es `id|título|términos|objetivo|paso 1~paso 2~paso 3|ejemplo|claveFuente|campos`. Omite el último campo en interfaces con código. Para una guía UX separa con `~` los campos de su plantilla.
2. Define una escena a 600 × 360 en `src/general13.js`. Para una interfaz usa `D` con una función autocontenida que reciba los selectores locales. Mira `encuentro13`, que convierte un instante UTC a dos horas locales y comprueba el cambio de día. Para un caso UX usa `case13` y una secuencia con una decisión comprensible.
3. En `src/secuencias.js` haz que la previsualización utilice los mismos controles que el inspector. Evita cambios de foco y envíos reales. La interacción manual debe funcionar al abrir la ficha. Elimina cualquier dato personal de demostración.
4. Verifica el orden de `priorityUX`, el filtro de interfaces o plantillas y la ruta `#metodo/ID`. Si retiras una ficha, comprueba las colecciones, la búsqueda y los enlaces antiguos.

## Propuestas para una siguiente revisión

Estas ideas están pendientes de evaluación. Contrástalas con el inventario vigente antes de desarrollarlas.

- **Elección de franjas de entrega.** Comparar dos ventanas de reparto con disponibilidad limitada. Si una se agota durante la selección, conservar la dirección y ofrecer la franja contigua. Verificar que la persona entienda qué cambió.
- **Vista de cambios antes de publicar.** En un catálogo de precios mostrar solo las filas editadas, el total afectado y la opción de revertir una sola fila con teclado. Comprobar que el foco regresa a esa fila.
- **Búsqueda en una colección extensa.** Probar paginación frente a una lista virtualizada. Conservar filtros, posición y elemento activo al volver del detalle. Medir tiempo hasta encontrar el elemento y memoria en móvil.

## Pruebas de entrega

- Ejecuta `npm test`. Se validan títulos, objetivos, escenas, rutas, archivos, permisos de marcos y patrones frecuentes de secretos. Estas comprobaciones no detectan por sí solas todas las semejanzas visuales.
- Compara la escena con sus vecinas a 320, 390 y 1366 px. Comprueba vista previa, respuesta táctil, teclado, inspector, código descargado, prompt y retorno a la posición previa. Revisa los datos de la plantilla si es UX. Si no dispones de dispositivo físico, indica qué probaste.
- Prueba el primer fotograma, el final de la entrada y una apertura con enlace directo. La apertura muestra una sola mano, seis referencias y la galaxia antes de revelar Trama. La página debe permanecer totalmente oculta hasta el final. Conserva la alternativa con movimiento reducido.
- Comprueba que la galería detiene el trabajo fuera de pantalla y que el sitio sigue siendo navegable sin la CDN. Revisa el panel, los tres cursos y al menos una interacción en cada sección modificada.
- Regenera `catalogo.json` y `dist/` con la compilación. Actualiza cifras, créditos y decisiones en estos documentos. Revisa la diferencia final y excluye páginas de pruebas, secretos y datos de cuenta.
- Para transferir el proyecto usa el exportador descrito en el README. Para cambiar el sitio en vivo necesitas una cuenta autorizada en su alojamiento. Verifica la URL de destino y la versión antes de publicar. Registra qué se probó, qué cambió y cualquier límite pendiente.
