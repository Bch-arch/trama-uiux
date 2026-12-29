# Publicar Trama en Cloudflare Pages

La [web actual](https://trama-uiux.rarefoal32.chatgpt.site/) seguirá disponible mientras se prueba el nuevo enlace. Esta guía usa **Cloudflare Pages con GitHub**. Quien tenga acceso al alojamiento debe vincular el repositorio. Clonar el código desde otra cuenta no transfiere la titularidad de la web.

## Conectar el repositorio

1. Entrá a [Workers & Pages](https://dash.cloudflare.com/). En la creación de una aplicación elegí Pages e importá un repositorio existente.
2. Seleccioná GitHub y autorizá el acceso al repositorio **Bch-arch/trama-uiux**. Limitá los permisos al proyecto que vas a desplegar.
3. Revisá los valores de la tabla y guardá el despliegue. La configuración de [wrangler.jsonc](wrangler.jsonc) corresponde a Pages.

| Campo | Valor |
| --- | --- |
| Nombre sugerido | `trama-uiux` |
| Rama de producción | `main` |
| Framework | Ninguno |
| Carpeta raíz | Raíz del repositorio |
| Comando de compilación | `npm test` |
| Directorio de salida | `dist` |
| Node.js | 22, especificado en `.node-version` |
| Variables y claves de la app | Ninguna |

Si el nombre está ocupado, elegí uno disponible y sincronizá el campo `name` de la configuración. El comando genera la web y ejecuta las pruebas. Solo se publica el contenido de `dist/`. No pongas contraseñas ni tokens en el código. Para la primera prueba usá la dirección de producción que muestre el panel de Pages.

## Comprobación antes de cambiar enlaces

- Verificá en la respuesta HTTP de la raíz las cabeceras de [dist/_headers](dist/_headers), en especial `Permissions-Policy`, `Content-Security-Policy` y `X-Content-Type-Options`. El archivo debe conservarse en la carpeta de salida.
- Abrí la raíz sin sesión y comprobá que se reproduce la apertura y luego aparece la galería.
- Probá `/#web/sitios`, `/#general`, `/#metodo/sala16`, `/#metodo/universo13`, `/#metodo/encuentro13`, `/#curso/scroll` y `/#panel`.
- Tocá una ficha, verificá la descarga del HTML y comprobá las imágenes en móvil y escritorio. Revisá que el inspector mantenga el enlace al origen correcto.
- Si usás un dominio propio, añadilo en **Custom domains** del proyecto y seguí las instrucciones que corresponden a su DNS. Verificá el certificado HTTPS antes de anunciarlo.

## Cambiar el dominio de Trama

Cuando tengas una URL de producción estable, reemplazá el dominio anterior en los enlaces del README, la guía para agentes, este documento, el enlace de salida que genera `build.cjs` y el campo **Website** del repositorio. Conservá cada ruta y el fragmento con su ID. La portada y la captura se enlazan desde Markdown. No llevan el dominio dibujado dentro de la imagen. Ejecutá `npm test`, revisá los cambios y comprobá los accesos después de publicarlos.

Si el nuevo despliegue falla, mantené los enlaces anteriores. Para futuras actualizaciones, conservá una versión verificable, probá la vista previa de la rama y comprobá producción al integrar los cambios. La integración de Pages publica las actualizaciones de la rama conectada. El sitio anterior se administra por separado.

## Documentación oficial

- [Integración con Git](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Configuración de compilación](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Configuración de Wrangler para Pages](https://developers.cloudflare.com/pages/functions/wrangler-configuration/)
- [Cabeceras de respuesta](https://developers.cloudflare.com/pages/configuration/headers/)
- [Dominios personalizados](https://developers.cloudflare.com/pages/configuration/custom-domains/)
