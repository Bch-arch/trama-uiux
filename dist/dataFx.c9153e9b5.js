FX("dataFlow","dataFx","Flujos de Sankey","#a5eed3","datos panel gráficos estadísticas gráfico visualización Flujos de Sankey web efecto animacion canvas ","Relaciona el grosor de cada banda con la cantidad que circula entre dos etapas.","Define los totales de cada grupo en ambos extremos.~Construye las bandas con dos curvas de Bézier de igual grosor.~Usa el puntero para destacar una ruta sin ocultar las conexiones vecinas.","Una tienda explica el origen de sus visitas y cómo se distribuyen.",({t,c,y,ink,rect,grad,label,sin,abs})=>{
 rect(0,0,600,360,'#14161a');let L=57;const order=[2,1,3,0],width=[51+15*sin(t),54+12*sin(.86*t),43,0];width[3]=216-width[0]-width[1]-width[2];
 for(let i=0;i<4;i++){let R=57;for(const k of order){if(k===i)break;R+=width[k]+11}
 const h=width[i],color=[ink,'#99acff','#ec979a','#e4c39e'][i];c.globalAlpha=abs(y-L-h/2)<h/2+19?.94:.57;c.beginPath();c.moveTo(84,L);c.bezierCurveTo(248,L,345,R,516,R);c.lineTo(516,R+h);c.bezierCurveTo(345,R+h,248,L+h,84,L+h);c.closePath();c.fillStyle=grad(84,0,514,0,color,color+'74',color);c.fill();
 c.globalAlpha=1;rect(70,L,12,h,color,3);rect(518,R,12,h,color,3);label(['A','B','C','D'][i],46,L+h/2,17,'#f4f4f4');label(Math.round(h/216*100)+'%',558,R+h/2,16,'white');L+=h+11}
});
FX("dataArea","dataFx","Curva con lupa","#a5eed3","datos panel gráficos estadísticas gráfico visualización Curva con lupa web efecto animacion canvas ","Muestra el valor de una serie temporal al recorrer el gráfico.","Traza una línea suavizada sobre una escala estable.~Calcula el punto de lectura más cercano al cursor.~Alinea la etiqueta y el indicador sin recortar los extremos.","Un panel muestra las visitas de una web durante el día.",({t,x,v,ink,c,sin,rect,dot,line,curve,grad,clamp,label,round})=>{
 rect(0,0,600,360,'#111719');for(let i=0;i<6;i++)line(47,62+44*i,553,62+44*i,'#ffffff1f');
 const h=a=>204-49*sin(a*.017+t*.4)-22*sin(a*.05+t+v)-.093*a;
 c.beginPath();c.moveTo(47,283);for(let a=47;a<=553;a+=2)c.lineTo(a,h(a));c.lineTo(553,283);c.fillStyle=grad(0,81,0,283,ink+'88',ink+'03');c.fill();
 curve(205,k=>[47+k*506,h(47+k*506)],ink,3);
 let a=clamp(x,73,527),b=h(a);line(a,b,a,283,ink,1.5);dot(a,b,8,'#fff');dot(a,b,4,'#192e2b');rect(a-53,b-64,106,41,ink,12);label(round((283-b)*11),a,b-43,21,'#101413');
 for(let j=0;j<=4;j++)label(String(j*6).padStart(2,'0')+' h',47+j*126.5,309,16,'#bbc5c6')
});
FX("dataHeat","dataFx","Calendario de actividad","#a5eed3","datos panel gráficos estadísticas gráfico visualización Calendario de actividad web efecto animacion canvas ","Relaciona la frecuencia de una acción con el color de cada día.","Crea una columna por semana y una fila por día.~Convierte la intensidad en una escala de opacidad.~Resalta la celda cercana al puntero y muestra el valor con texto.","Un perfil de programación resume las contribuciones semanales.",({t,x,y,ink,rnd,sin,rect,clamp,round,label,c})=>{
 rect(0,0,600,360,'#111714');const a=clamp(round((x-70)/28),0,16),b=clamp(round((y-109)/28),0,6);
 for(let i=0;i<17;i++)for(let j=0;j<7;j++){
  const value=round(25*rnd(10*i+j));c.globalAlpha=.08+value*.027+.18*(.5+.5*sin(t*2-i*.5-j*.23));rect(59+28*i,98+28*j,22,22,ink,5);c.globalAlpha=1;
  if(i===a&&j===b){rect(56+28*i,95+j*28,28,28,'#fff',7);rect(60+28*i,99+j*28,20,20,'#274936',4);label(value+' aportes',58,57,28,'white','Arial',600,'left');label('Semana '+(a+1),530,57,18,ink,'Arial',500,'right')}
 }
});