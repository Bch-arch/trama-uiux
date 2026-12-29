[![Trama · Biblioteca interactiva de UI, UX y animación web. Abrir los 292 ejemplos.](portada.jpg)](https://trama-uiux.rarefoal32.chatgpt.site/)

**[Entrar a Trama](https://trama-uiux.rarefoal32.chatgpt.site/)**　·　[Sitios](https://trama-uiux.rarefoal32.chatgpt.site/#web/sitios)　·　[Secciones](https://trama-uiux.rarefoal32.chatgpt.site/#web/secciones)　·　[Efectos](https://trama-uiux.rarefoal32.chatgpt.site/#web/efectos)　·　[General](https://trama-uiux.rarefoal32.chatgpt.site/#general)　·　[Panel](https://trama-uiux.rarefoal32.chatgpt.site/#panel)　·　[Cursos](https://trama-uiux.rarefoal32.chatgpt.site/#cursos)

Trama reúne ejemplos de diseño y animación web en español. Tocá una escena para reproducirla. En **Inspeccionar** podés ver cómo funciona, copiar el código y adaptar el prompt. Las guías de UX incluyen plantillas para trabajar con datos reales.

> **Para continuar el proyecto con otra IA**, empezá por [AGENTS.md](AGENTS.md). El [catálogo](catalogo.json) reúne cada ficha, sus pasos y sus fuentes. Todo se puede editar sin el historial del chat ni la cuenta original.

## Sala de control

[Abrí la sala y su código](https://trama-uiux.rarefoal32.chatgpt.site/#metodo/sala16) o descargá [Trama-apertura.html](dist/Trama-apertura.html) para probar la entrada sin conexión. La entrada dura unos 4,45 segundos. La sala se prepara por capas y la marca se dibuja como texto para mantener la nitidez. Al abrirse las puertas, la galería activa las animaciones visibles. En móvil conserva el desplazamiento nativo. La que tocás tiene prioridad.

Las puertas se abren hacia una sala con 15 monitores. Cada pantalla usa fotogramas de una animación del catálogo. La cámara pasa junto al operador y atraviesa el monitor central. Para estudiar el efecto, tocá la cabecera de **Animaciones web** o buscá **Sala de control de Trama**. La ficha incluye el código, un prompt específico y la descarga del HTML con sus recursos integrados.

## Mirá la galería

[![Vista de Trama con una hamburguesa por capas, una campaña en scroll horizontal y un panel de montaña translúcido.](galeria.jpg)](https://trama-uiux.rarefoal32.chatgpt.site/#web)

## Qué incluye esta versión

| Sección | Contenido |
| --- | --- |
| Web | 274 ejemplos con código. Hay 51 sitios, 89 secciones y 134 efectos. |
| General | 6 interfaces interactivas y 12 casos de UX con plantillas. |
| Cursos | [GSAP](https://trama-uiux.rarefoal32.chatgpt.site/#curso/gsap), [scroll suave](https://trama-uiux.rarefoal32.chatgpt.site/#curso/scroll) y [3D](https://trama-uiux.rarefoal32.chatgpt.site/#curso/3d). |
| Recursos | Referencias de diseño, bibliotecas y enlaces a proyectos de GitHub. |

Son **292 fichas**. Las colecciones reúnen fichas del catálogo. Un ejemplo puede aparecer en varias selecciones y se cuenta una sola vez. Los cursos se cuentan aparte.

Para empezar, probá [la galaxia de Trama](https://trama-uiux.rarefoal32.chatgpt.site/#metodo/universo13), [la hamburguesa por capas](https://trama-uiux.rarefoal32.chatgpt.site/#metodo/ingredientes), [los paneles translúcidos](https://trama-uiux.rarefoal32.chatgpt.site/#coleccion/cristal) o [la reunión en dos husos horarios](https://trama-uiux.rarefoal32.chatgpt.site/#metodo/encuentro13).

## Empezar

Usa Node.js 20 o posterior en la raíz. No hace falta instalar paquetes, crear un archivo de entorno, configurar una base de datos ni conseguir una clave de API.

```sh
npm test
```

Ese comando regenera los archivos del sitio y el inventario, comprueba la coherencia del catálogo y revisa los archivos que se pueden compartir. Sin npm se puede usar `node build.cjs` y luego `node scripts/verificar.cjs`.

Para probar en tu propio equipo puedes servir la carpeta estática con Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Abre [localhost](http://127.0.0.1:8080/). Usa HTTP para que funcionen los recursos locales y las descargas. La app se adapta a móvil y escritorio. La distribución es una aplicación web y no requiere instalar una app nativa.

## Cómo está hecho

| Ruta | Función |
| --- | --- |
| [src/](src/) | Código editable, métodos, demostraciones, cursos, panel y estilos. |
| [build.cjs](build.cjs) | Construcción del catálogo, controles de duplicados y bloques de carga diferida. |
| [dist/](dist/) | Web lista para servir. Conserva las imágenes WebP, la fuente, su licencia y la marca, que también son entradas del proceso de compilación. |
| [catalogo.json](catalogo.json) | Índice regenerado durante cada compilación. Se consulta sin ejecutar la aplicación. |
| [AGENTS.md](AGENTS.md) | Cómo añadir, revisar y entregar nuevas fichas. Incluye propuestas concretas. |
| [SECURITY.md](SECURITY.md) | Datos locales, servicios externos y comprobaciones antes de publicar. |

**No borres `dist/` para hacer una compilación limpia.** Si falta un recurso original, recupéralo de una copia del proyecto. Los archivos con hash se regeneran solos. Las fichas antiguas descartadas permanecen identificadas en el código para poder entender las decisiones de selección.

## Compartir con otra persona o IA

Desde la raíz, crea una carpeta nueva al lado de este proyecto con los archivos públicos verificados.

```sh
node scripts/exportar.cjs ../trama-entrega
```

La carpeta incluye fuentes, datos, recursos y la web ya compilada. El exportador omite el historial de Git, la configuración del proveedor y las credenciales. Los favoritos y el progreso personal permanecen en el navegador.

## Publicar y contribuir

Consultá la [guía de Cloudflare Pages](CLOUDFLARE.md) para conectar GitHub y sustituir el dominio después de probarlo. Las propuestas de nuevas fichas se explican en [CONTRIBUTING.md](CONTRIBUTING.md).

Para alojar la web, configura el directorio público en `dist/` y usa HTTPS. Para desplegar una actualización comprueba la versión en vista previa, publica el contenido de `dist/` en el alojamiento elegido y prueba el enlace público. Un cambio en GitHub por sí solo no actualiza la URL de Trama. El acceso de escritura al alojamiento se gestiona por separado.

## Créditos

El arte de la puerta, la sala y el operador se generó para esta apertura. Los monitores usan escenas de Trama. La tipografía Inter incluye su licencia en [Inter-OFL.txt](dist/Inter-OFL.txt).

Los ejemplos explican técnicas con implementaciones de Trama. El inspector enlaza referencias externas cuando corresponde. Los números de las demostraciones de UX son ilustrativos. Mantené los créditos y revisá las condiciones de cada biblioteca, fotografía o marca al reutilizar recursos. La fuente Inter incluye [su licencia OFL](dist/Inter-OFL.txt). El proyecto no concede derechos sobre obras externas.
