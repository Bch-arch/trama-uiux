FX("aiVoice","aiFx","Orbe de voz","#9eabff","inteligencia artificial ia ai modelo asistente simulación voz interfaz conversacional micrófono web efecto animacion canvas ","Indica cuándo un asistente está escuchando o preparando una respuesta.","Dibuja contornos concéntricos y modula el radio de cada uno.~Cambia el pulso entre estados y añade un texto equivalente.~Conecta los estados reales a los eventos del asistente al integrar el diseño.","Una interfaz de voz simula escucha y respuesta sin activar el micrófono.",({t,u,v,c,sin,cos,PI,T,ink,curve,glow,rect,label,grad,pulse,mini})=>{
 rect(0,0,600,360,'#0a0c18');glow(300,156,184,ink,.36);
 const n=mini?26:43,hears=sin(t*1.7)>0;
 const g=grad(194,39,401,268,'#edfcff',ink,'#6655db','#ffa5e8');c.globalCompositeOperation='lighter';
 for(let j=0;j<n;j++){let p=j/n;c.globalAlpha=.09+.34*p;
 curve(86,k=>{let a=k*T,r=67+37*p+(hears?11:16)*sin(3*a+t*2+p*3+u)+7*cos(5*a-t*2+p*3+v)+pulse*17;return [300+r*cos(a),157+r*sin(a)]},g,1.35)}
 c.globalAlpha=1;label(hears?'Escuchando':'Respondiendo',300,311,21,'#e9eafb')
});