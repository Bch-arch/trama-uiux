# Cómo retomar Trama

Trama es una biblioteca en español de ejemplos de UI, UX y movimiento para gente que construye sitios web. La prioridad es la calidad de cada caso. Mantén una experiencia fluida en teléfonos modestos y en escritorio. El repositorio es suficiente para continuar desde otra cuenta.

## Dónde continuar

- El repositorio público es [Bch-arch/trama-uiux](https://github.com/Bch-arch/trama-uiux) y la web en producción es [Trama](https://trama-uiux.rarefoal32.chatgpt.site/).
- Para una IA nueva, una primera tarea útil es contrastar una propuesta con los objetivos de las fichas existentes. Si falta, prepara el cambio, comprueba el inspector y devuelve una vista previa junto con los resultados de las pruebas.
- La portada clicable del README usa `portada.jpg` y las capturas de la galería y las prácticas usan `galeria.jpg` y `ejercicios.jpg`. Si cambian los totales, las fichas principales o el dominio, actualiza el cartel, los enlaces y la descripción del repositorio. Ambas imágenes viven en la raíz, fuera de la descarga inicial de la app.
- Al mantener el proyecto en otra cuenta se puede clonar la copia pública y trabajar en ella. La autorización para publicar en el repositorio original y la del alojamiento son independientes. Nunca pidas tokens por chat.
- La próxima tarea de alojamiento es conectar Cloudflare Pages y verificar su URL. Sigue [CLOUDFLARE.md](CLOUDFLARE.md) y comprueba que la portada, la captura, el enlace Website y las rutas profundas apuntan al dominio de producción correcto. No des por hecho que existe una integración por la presencia de un archivo de configuración.

## Estado de la entrega del 2 de enero de 2027

La versión `13.8.0` reúne 339 fichas, 321 web y 18 generales. Hay además 36 ejercicios autónomos asociados a referencias existentes en [Ejercicios](https://trama-uiux.rarefoal32.chatgpt.site/#descubrir/ejercicios). Hay 132 secciones web, incluidas 16 demos de Estilos. Se incorporaron entradas, cursor y tacto, escenas 3D y transiciones de página. El catálogo de Estilos tiene 344 casos y 103 colecciones de 20 fuentes. El directorio, Estilos y Descubrir suman 828 destinos distintos. La ruta [Recién añadidos](https://trama-uiux.rarefoal32.chatgpt.site/#estilos/nuevos) muestra los primeros 158 casos.

Al incorporar otra selección, anteponé los nuevos casos y actualizá `nuevos`. Para mantener el crédito de cada demo, anotá en `origen` la URL del ejemplo inspirador de su sección antes de cambiar el orden. Sin ese dato se toma el primero de la sección. Verificá las colecciones por separado y evitá duplicar una referencia a través de otra dirección. Las demos de esta serie usan recursos locales ya incluidos en la web.

La versión `13.4.0` publicó [Estilos](https://trama-uiux.rarefoal32.chatgpt.site/#estilos). Había 321 fichas de Trama, 303 web y 18 generales. Las 12 demos de Estilos están incluidas en las 114 secciones. Sus 186 casos externos y 67 colecciones complementan los 165 destinos del directorio anterior. La búsqueda por fuente, la referencia y el prompt se mantienen separados del código de las demos.

### Mantener Estilos

- `src/estilos31.json` contiene `temas`, `casos` y `fuentes`. Cada caso lleva nombre, clave de sección, estilo, consejo original, URL y dominio sin www. El campo `origen` de cada tema mantiene estable el crédito de la demo.
- `src/secciones31.js` crea el HTML, las interacciones y las animaciones. Usa `add` con un identificador único de sección, tres pasos y una imagen local. Los identificadores de esta serie acaban en `31`. Las fuentes se leen del mismo catálogo al compilar. Prueba los tres controles con ratón, teclado y pantalla táctil. La hora del ejercicio de contacto se calcula para un instante fijo de muestra.
- `src/estilos31.js` y `src/estilos31.css` se cargan al entrar en `#estilos`, `#estilos/todos` o `#estilos/<sección>`. Sirve solo `dist/`. No añadas reproductores externos al inicio. Revisa la carga por lotes, el filtro de origen, la vuelta desde el inspector y los enlaces del prompt. El código de los ejercicios es propio. Atribuí las imágenes de referencia y conservá el vínculo a la página original.
- `npm test` compara los destinos de ambos módulos sin contar variantes con www, barra final o fragmento y valida los enlaces internos. Las comprobaciones no requieren red. Las páginas externas pueden cambiar o limitar el acceso automatizado. En cualquier revisión conserva las URL verificables y señala cualquier restricción que impida su comprobación.

### Entrega del 29 de diciembre

La versión `13.3.0` reúne 80 referencias y 165 destinos externos distintos en [Sitios de referencia](https://trama-uiux.rarefoal32.chatgpt.site/#inspiracion/sitios). Hay 18 galerías, 13 proyectos, 21 fichas de premios y 28 bibliotecas. Se conservan las 309 demos. Las 41 URL nuevas respecto del catálogo 13.2.0 incluyen páginas y secciones específicas.

La versión `13.2.0` añadió [Inspiración](https://trama-uiux.rarefoal32.chatgpt.site/#inspiracion), 25 ejemplos con código y 66 enlaces de nueve fuentes. Retira ocho estudios visuales. Mantiene la sala de control, su [ficha reutilizable](https://trama-uiux.rarefoal32.chatgpt.site/#metodo/sala16), la portada y las mejoras de rendimiento. Queda pendiente conectar y comprobar el dominio de Cloudflare. Antes de sincronizar, compara con la rama que se esté usando y conserva cualquier cambio posterior.

La web de la versión 13.3.0 contenía 291 ejemplos web y 18 fichas generales. La entrada cuenta como un solo efecto. La antigua galaxia sigue siendo reutilizable en `#metodo/universo13`. Para ofrecer nuevas ideas, da prioridad a problemas reales de interacción y conserva una única ficha cuando las variantes solo cambien la presentación.

### Si falla una descarga

La pantalla de recuperación de `src/index.html` espera a que termine la entrada. El navegador solo reintenta el módulo principal si falló su descarga. Si tarda, no lo ejecuta dos veces. Al persistir el fallo, ofrece una recarga explícita y conserva la ruta. Si se modifica el empaquetado, comprueba que el primer script diferido siga apuntando al módulo local y prueba una desconexión.

### Cómo mantener la apertura

El navegador recorta los planos una vez a partir de la textura. La animación usa la API Web Animations para cambiar únicamente la transformación y la opacidad. Así evita redibujar toda la pantalla en cada cuadro. La marca es texto real. Las vistas de la galería mantienen la densidad de la pantalla y esperan detrás de la puerta en pausa. `src/galeria.js` reparte el trabajo entre las fichas visibles y da prioridad a la elegida.

- `src/apertura11.js` controla la portada de la web y la descarga autónoma. La entrada dura unos 4,45 s una vez cargada la imagen y se reproduce una vez por carga. La puerta se abre desde los 0,20 s, la marca aparece a los 2,06 s y las hojas se separan entre los 3,82 y los 4,45 s. Conserva la preparación de la galería detrás de las placas opacas y la limpieza de superficies, eventos y temporizadores al salir.
- `src/sala16.js` conserva la versión de Canvas con control de tiempo para la ficha interactiva y la toma fija de la portada con movimiento reducido. Mantén los cálculos del dibujo dentro de la función para poder copiarla. La primera visita no requiere ejecutar el bucle de Canvas del inspector.
- `src/turno16.js` registra la ficha. El prompt está en `src/prompts.js`. La cabecera enlaza la ficha en `src/orbita13.js`. El HTML descargable se arma en `build.cjs`. Para cambiar la identidad de esa descarga, edita el valor de `marca` y el enlace del botón de salida.
- Las mejoras opcionales con GSAP y Lenis se cargan tras la apertura en equipos con puntero preciso. El móvil mantiene el desplazamiento nativo. Antes de cambiar dependencias, consulta [SECURITY.md](SECURITY.md), actualiza las huellas de `src/puentes.js` y verifica las variantes y cursos. Conserva `dist/_headers` para Cloudflare Pages.
- La aplicación carga una sola textura. Elige `archivo16.webp` (1672 × 3344) en teléfonos de alta densidad y pantallas grandes. Solo usa `movil16.webp` (1120 × 2011) hasta 900 píxeles físicos de lado mayor, o 1120 si hay ahorro de datos o conexión 2G. Ambas residen en `dist/`. Los videos de demostración se generan aparte, no se envían al abrir el sitio. La animación no depende de un reproductor de video, de una API ni de acceso a las cámaras del dispositivo.

### Distribución de las texturas

La base de la composición usa coordenadas de 1672 × 3002. El archivo grande tiene una extensión hasta la fila 3343. Para otras dimensiones, el dibujo normaliza cada eje por separado. La puerta y la sala miden 1672 × 941 y empiezan en las filas 0 y 941. El operador está recortado sobre transparencia desde (1008, 1888), en un cuadro de 664 × 664.

Las dos planchas de 15 escenas empiezan en las filas 1882 y 2242. Cada una lleva cinco columnas de 200 × 120. El orden original es `prado9, ancla12, cristalRutas, shopAmbar, indice12, altitudAutor, ingredientes, carga9, amplia12, forno9, texto12, retina9, rueda12, capas12, carmesi9`. El arreglo `channels` decide qué monitor usa cada escena. El monitor 08 ocupa el centro.

La fila 2602 inicia cuatro filas de ocho celdas de 166 × 100. Contienen cuatro estados consecutivos de cada uno de estos ocho ejemplos, en orden de lectura, `ingredientes, ancla12, forno9, rueda12, amplia12, cristalRutas, indice12, altitudAutor`. Si sustituyes una escena, usa capturas del propio catálogo sin controles. Conserva la relación 5 a 3 y deja el borde exterior libre de texto. Actualiza ambas texturas, comprueba su peso y recompila.

En la versión grande, el canal central proyecta tres fotos de `coleccion12.webp` (celdas 3, 8 y 6) en vez de ampliar las miniaturas. Las fotos de 512 × 341 empiezan en (0, 3002), (512, 3002) y (1024, 3002). El canal superior usa las celdas 0 y 1 de esa colección en (1336, 2602) y (1336, 2802), a 336 × 200. Los rótulos de esos canales se dibujan en Canvas. La versión pequeña y las copias anteriores usan la secuencia de miniaturas.

### Descubrir

Abrí `#descubrir` y usá el selector de 23 secciones. En `src/descubrir33.json` mantené las primeras 14 categorías alineadas con `bases22[0].links` de Godly. Las nueve siguientes filtran por técnica. Cada fila de `casos` guarda grupo, título, URL HTTPS, consejo y técnica. Las diez apps preexistentes se resuelven por nombre en la compilación. Nunca dupliques esas URL. Actualizá las tendencias a mano y comprobá los destinos antes de incorporarlos.

`src/descubrir33.js` alterna entre la galería de referencias y las demos. Las imágenes aparecen en tandas de doce. El resto se monta a pedido. Las 14 escenas de `src/escenas33.js` usan dos láminas WebP locales de 2 × 2 y estilos compartidos. Conservá el inspector, el teclado, el arrastre y la atribución. Las demos deben tener una composición propia y diferenciar el ejemplo didáctico de la obra externa. Validá la copia de los prompts y el HTML descargado.

### Comprobaciones de esta copia

Se revisaron 76 rutas a 320, 390 y 1366 píxeles en navegador, 339 fichas, 711 variantes y 42 controles de las 14 demos de Descubrir. La comprobación de las salidas por fallo de imagen y movimiento reducido se realizó en la versión anterior. Las pruebas de teléfono usaron anchos simulados. Falta comprobar la fluidez en Safari de iPhone físico y en un Android de gama baja. Mantén separadas las pruebas y los recursos de presentación de los archivos públicos.

## Primeros minutos

1. Lee [README.md](README.md) y [SECURITY.md](SECURITY.md). Si trabajas con Git, comprueba el estado y conserva cualquier edición previa.
2. Consulta [catalogo.json](catalogo.json) antes de proponer algo. Cada ficha tiene un ID estable, ruta, objetivo, pasos, ejemplo y fuente. Busca por objetivo, gesto y resultado visual. Cambiar solo el color, el texto o la foto de una ficha existente no justifica crear otra.
3. Lee los cambios recientes y ejecuta `npm test` desde la raíz de una copia de confianza. No se requiere instalación. Sirve `dist/` por HTTP. En un entorno administrado usa su mecanismo de vista previa.
4. Para una actualización nueva, confirma los datos en documentación original o en la referencia proporcionada. Registra enlaces directos y créditos. Si solo viste una captura o no pudiste acceder a un video, describe ese límite sin inventar su contenido.

La edición actual tiene 339 fichas activas y tres cursos. El recuento posterior a cada cambio sale de `catalogo.json`. Las colecciones se solapan. Las variantes de motor, los enlaces a recursos y las propuestas de este documento quedan fuera de ese recuento.

## Mapa de código

| Cambio | Empezar por |
| --- | --- |
| Navegación, búsqueda, favoritos, diálogos y exportación | `src/app.js`, `src/index.html`, `src/carga.js` |
| Orden, vistas previas y ahorro de recursos | `src/galeria.js`, `src/secuencias.js`, `src/galeria.css` |
| Inspiración y directorio | `src/fuentes22.js`, `src/inspiracion22.js`, `src/inspiracion22.css` y los grupos `seleccion` en `build.cjs` |
| Sitios y secciones | `src/sitios.js`, `src/movimiento.js`, `src/gestos.js` |
| Canvas y animaciones compartidas | `src/motor.js`, `src/universo13.js`, `src/galaxia13.js` |
| General | `src/catalogo.js`, `src/casos13.js`, `src/general13.js`, `src/interfaces12.js` |
| Inspector, variantes y prompts | `src/puentes.js`, `src/prompts.js`, `src/integrar9.js` |
| Créditos, bibliotecas y sitios premiados | `src/referencias.js`, `src/recursos.js`, `src/scout.js`, `src/indice.js`, `src/premios.js` |
| Cursos y panel | `src/aprende.js`, `src/panel.js` |
| Entrada y cabecera | `src/sala16.js`, `src/turno16.js`, `src/apertura11.js`, `src/orbita13.js`, `src/umbral9.js`, `src/limpio9.css` |

El compilador concatena módulos en orden, prepara el índice y separa grupos de carga diferida. `src/index.html` contiene marcadores que se sustituyen en `build.cjs`. Edita las fuentes y recompila. Los módulos compilados con hash cambian de nombre. Conserva los originales binarios en `dist/` y la licencia de la fuente. El repositorio contiene también trabajo histórico filtrado mediante `src/seleccion12.json`. Nunca restaures fichas retiradas para llegar a un número.

### Mantener las vistas previas

- `src/vistas34.js` comparte el menú y las fichas entre Descubrir, Estilos y el directorio. Conservá los enlaces directos. Las primeras 16 filas de `src/vistas34.json` ordenan la selección de Tendencias. La carga de los módulos es paralela. Comprobá el acceso directo con caché vacía.
- Las 640 referencias principales se reparten entre 216 de Descubrir, 344 de Estilos y 80 del directorio. Diez aplicaciones aparecen en dos secciones y se cuentan una sola vez. El índice guarda la URL, el dominio de la fuente y el tipo de imagen. Los tipos 0 a 5 son portada, sitio, ejemplo, icono, identidad y proyecto. El tipo 6 es una práctica original con su propio fotograma. Identificala como ejercicio de Trama y conservá el enlace a la fuente. El control local exige una vista por URL y detecta enlaces duplicados.
- Para añadir una práctica, usá como clave la URL exacta de la referencia en `src/practicas35.json`. Los valores son título, HTML, CSS y JS en ese orden. Incluí un contenedor `main` de 640 × 400, una alternativa con movimiento reducido y opciones táctiles y de teclado. Reservá `@clave@` en el CSS para una foto WebP local de `src/fotos35.json`. No añadas llamadas a servicios, datos de usuarios o dependencias externas. Verificá el encuadre, la interacción y el origen de los recursos.
- `src/documento35.js` genera el HTML aislado que se reproduce, se copia y se descarga. `src/estudios35.js` abre las fichas y observa la visibilidad de las tarjetas. No precargues las prácticas ni sus fotos en la portada. Mantené un máximo de un reproductor de vista previa en móvil o modo ligero y tres en escritorio, con pausa fuera de pantalla y al abrir el inspector.
- Probá `#descubrir/ejercicios` directamente y desde **Secciones**. Comprobá la búsqueda por nombre y fuente, el botón **Mostrar más**, varias aperturas y cierres rápidos y la descarga sin conexión del ejemplo ya cargado. El código de la ficha debe coincidir con el atributo `srcdoc` del marco. La captura de GitHub vive en la raíz y queda fuera de `dist`.
- Cada `dist/vistas34-N.webp` mide 2496 × 780 px y guarda ocho recortes de 624 × 390 en dos filas de cuatro, de izquierda a derecha. La posición `i` en el índice, desde cero, da la lámina `Math.floor(i/8)` y la celda `i % 8`. Para añadir una ficha, colocá la imagen en la primera celda libre y agregá su fila al índice. Exportá en WebP estático con pérdida y sin metadatos. Verificá que no queden láminas sobrantes.
- Usá únicamente recursos que se puedan mostrar y conservá la atribución del autor. No incorpores credenciales, direcciones firmadas ni rastreadores. Al abrir el sitio se debe cargar solo la galería activa. Probá el selector móvil, la flecha externa, la ficha, el código y el regreso al mismo punto de la galería. Corré `npm test` antes de exportar.

### Mantener los sitios de referencia

- `src/directorio24.js` combina los enlaces de `bases22`, `librariesUI` y `awardList` con sitios seleccionados. Añade una entrada editorial aquí si solo hay una referencia externa. Vincula una demo cuando realmente enseñe la técnica. Evita duplicar una biblioteca o mezclar los conteos con las demos.
- `src/explorar24.js` y `src/directorio24.css` viajan en el módulo diferido de Inspiración. Las portadas usan imágenes locales. El enlace directo está en `src/index.html` y se muestra en `#web/sitios`. La interfaz y `catalogo.json` comparten la función `makeIndex24`.
- Verifica `#inspiracion/sitios`, `#inspiracion/proyectos`, `#inspiracion/premiados` y `#inspiracion/herramientas` a 320, 390 y 1366 px. Prueba buscar Spline desde Galerías, limpiar la búsqueda y regresar desde el inspector. Ejecuta `npm test`. La comprobación local valida HTTPS, nombres, destinos principales únicos y enlaces internos. Revisa por separado la disponibilidad de páginas externas.

### Mantener Inspiración

- En `src/fuentes22.js`, `bases22` organiza los directorios y `seleccion22` define el orden editorial. La ruta `#inspiracion/<id>` guarda el filtro en el enlace. Cada ejemplo pertenece a un grupo y se cuenta una sola vez en la galería web.
- Las demos están en `godly22`, `editorial22`, `gestos22`, `productos22`, `ripplix22` y `space22` dentro de `src/`. Añade las adaptaciones de esta serie con un ID que termine en `22` y una referencia HTTPS. Revisa que el enlace del inspector y el prompt coincidan. Para enlazar una biblioteca sin demo nueva, amplía la lista de destinos del grupo correspondiente.
- Los enlaces externos abren el sitio de origen. Las fichas muestran implementaciones propias. No atribuyas el código de Trama al autor de una referencia ni conviertas el directorio en una copia de sus recursos.
- El módulo `historias` difiere 41 portadas y secciones. Si cambian los límites de `src/sitios.js`, comprueba las aserciones de `build.cjs` y prueba el acceso directo a `#metodo/senda` con la caché vacía.
- En esta revisión se ejecutó el HTML de las 25 fichas nuevas en el navegador, se activaron sus 55 controles y se probaron cuatro recorridos con flechas. La prueba de navegación también cubre las nueve fuentes. Al añadir controles, comprueba que la selección cambie el contenido y que al reiniciar se restablezca el estado original.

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
- Prueba el primer fotograma, el final de la entrada y una apertura con enlace directo. La apertura muestra una puerta, un operador de espaldas y la pared de monitores. La galería permanece oculta hasta que se abre el título. Conserva la alternativa con movimiento reducido.
- Comprueba que la galería detiene el trabajo fuera de pantalla y que el sitio sigue siendo navegable sin la CDN. Revisa el panel, los tres cursos y al menos una interacción en cada sección modificada.
- Regenera `catalogo.json` y `dist/` con la compilación. Actualiza cifras, créditos y decisiones en estos documentos. Revisa la diferencia final y excluye páginas de pruebas, secretos y datos de cuenta.
- Para transferir el proyecto usa el exportador descrito en el README. Para cambiar el sitio en vivo necesitas una cuenta autorizada en su alojamiento. Verifica la URL de destino y la versión antes de publicar. Registra qué se probó, qué cambió y cualquier límite pendiente.
