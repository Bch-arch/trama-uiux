'use strict';
// El documento que se prueba, copia y descarga es idéntico.
function documento35([nombre,cuerpo,css,js],assets){
 const styles=css.replace(/@(\w+)@/g,(_,k)=>assets[k]);
 const safe=nombre.replaceAll('&','&amp;').replaceAll('<','&lt;');
 return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>${safe} · Trama</title>
<style>
*{box-sizing:border-box}
html,body{margin:0;width:100%;height:100%;overflow:hidden}
body{background:#101112;font-family:Arial,sans-serif}
main{position:absolute;inset:0;width:640px;height:400px;overflow:hidden;transform-origin:top left}
h1,h2,h3,p,figure{margin:0}
button,input{font:inherit}
button{cursor:pointer}
${styles}
body>main{position:absolute;inset:auto;left:50%;top:50%;width:640px;height:400px;transform-origin:0 0;transform:scale(var(--escala,1)) translate(-50%,-50%)}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>
${cuerpo}
<script>
function encuadrar(){
 const scale=Math.min(innerWidth/640,innerHeight/400);
 document.documentElement.style.setProperty('--escala',String(scale));
}
encuadrar();
addEventListener('resize',encuadrar);
${js}
</script>
</body>
</html>`;
}
