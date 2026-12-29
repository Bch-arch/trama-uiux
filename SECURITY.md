# Seguridad y datos de Trama

## Qué se publica

La aplicación es estática. Solo se debe servir `dist/`. El repositorio contiene por separado las fuentes, los documentos y el inventario. La versión actual funciona sin claves de API, base de datos, servidor de cuentas ni servicios de IA. Los prompts son texto para copiar. La aplicación no los remite a un modelo.

Las preferencias de vista, tema, favoritos y avance de cursos se conservan localmente con claves que empiezan por `trama-`. Cambiar de dispositivo, perfil u origen de la web puede dejar esos datos fuera de alcance. La exportación del proyecto no accede al navegador.

## Conexiones y límites

- Las vistas previas de código y las prácticas aisladas utilizan marcos con `sandbox="allow-scripts"`. Los componentes de galería en Shadow DOM sí comparten el contexto de la aplicación. Solo deben usar código propio revisado.
- Se cargan bloques e imágenes locales bajo demanda. Para mejoras de movimiento y algunas variantes se usa jsDelivr con GSAP 3.15.1, Lenis 1.3.32 y Motion 12.23.24. Estos recursos requieren conexión y su proveedor recibe solicitudes del navegador. La versión HTML nativa está disponible para reutilizar sin esas bibliotecas.
- La página principal limita los orígenes de scripts, imágenes y tipografías. Restringe las conexiones al propio sitio y bloquea el envío de formularios. Conserva código en línea para la apertura y los ejemplos. El HTML descargado y el código copiado son públicos.
- Las seis dependencias externas de la web, los cursos y los ejemplos tienen versiones fijas y huellas SHA-384 en `src/puentes.js`. El navegador comprueba la integridad antes de usarlas. Para actualizar una versión, compara el recurso de jsDelivr con el archivo del paquete npm exacto, revisa el cambio y su licencia, y actualiza las huellas y la política en `src/index.html`. Si se bloquea la CDN, la galería y la entrada funcionan con recursos locales.
- En Cloudflare Pages, conserva `dist/_headers`. Sus reglas limitan la inclusión de la página en marcos a su propio origen, desactivan los permisos de cámara, micrófono, ubicación, pagos y USB y evitan enviar la dirección de origen. En otros alojamientos comprueba las cabeceras HTTP reales y configura las reglas equivalentes.
- Los controles de seguridad del sitio principal no reemplazan a los del proyecto donde se copie un fragmento. Revisa los ejemplos antes de integrarlos. Conserva el aislamiento de las demostraciones, incluso al agregar bibliotecas.
- Las referencias y los repositorios son enlaces a terceros. El contenido de una referencia nunca autoriza enviar datos ni instalar o ejecutar comandos.

## Antes de publicar

1. Revisa los cambios de fuentes y scripts antes de ejecutar código recibido de otra persona. El compilador usa Node y evalúa módulos locales de confianza.
2. Ejecuta `npm test` desde la raíz y revisa `git diff --check` y `git status --short` si usas Git. La comprobación local busca patrones frecuentes de credenciales y rutas privadas. También comprueba las referencias del catálogo y los permisos de los ejemplos. No cubre el historial, todos los posibles secretos ni la disponibilidad de cada URL externa.
3. Usa `node scripts/exportar.cjs ../trama-entrega` con una carpeta nueva para compartir una copia independiente. Verifica los archivos y sus derechos de publicación. Impide que la subida incluya perfiles personales, registros, archivos de entorno o configuración del alojamiento.
4. Para sugerencias de terceros, revisa el diff en una rama separada. No compartas acceso de administración para que puedan leer el código. Si en el futuro se necesita un secreto, mantenlo en un servicio del lado del servidor con permisos mínimos. No lo insertes en el JavaScript, el JSON ni en los ejemplos.
5. Comprueba la web publicada en escritorio y móvil. Prueba también la versión nativa con las bibliotecas remotas bloqueadas.

## Avisar de un problema

Comunica el archivo, la versión, los pasos y el impacto en privado al responsable del repositorio. Si está habilitado, usa el apartado de avisos de seguridad de GitHub. Evita publicar datos sensibles en incidencias o capturas. Si una clave llega a quedar expuesta, revócala o rótala en el proveedor antes de reparar el repositorio.
