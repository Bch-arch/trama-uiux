FX("manos9","hero","Contacto de partículas","#fff4da","manos dedos juntándose Adán contacto partículas SPCTR jelllysenpaaai entrada portada intro cinematográfica letras siguiendo el cursor ruido grano animación fondo web efecto animacion canvas landing page pagina sitio hero portada ","Dos manos se encuentran en la oscuridad y abren espacio para el nombre de la marca.","Convierte la luz de una foto en puntos.~Acerca las puntas de los dedos hasta el contacto.~Separa las manos y enfoca el nombre en el centro.","Una entrada de portafolio que se puede saltar al tocar la pantalla.",({c,t,cache,ink,u,v,hit,rnd,cos,sin,glow,rect,dot,label,clamp,smooth,mini})=>{
  rect(0,0,600,360,'#000000');
  const img=cache.image;
  if(!img)return;
  if(!cache.grain){
   const tx=document.createElement('canvas');tx.width=900;tx.height=300;const a=tx.getContext('2d',{willReadFrequently:true});
   a.drawImage(img,0,0,900,300);const pixels=a.getImageData(0,0,900,300),p=pixels.data;
   for(let i=0;i<p.length;i+=4){const l=p[i];p[i]=p[i+1]=p[i+2]=l>4&&rnd(i/4)<Math.pow(l/255,1.28)?247:l*.14}
   a.putImageData(pixels,0,0);cache.grain=tx;
  }
  const cycle=(t*.176)%1,spread=smooth((cycle-.21)*4.6)*(1-smooth((cycle-.75)*4.6)),drift=9*u,light=Math.pow(1-spread,6);
  const mid=300+drift;
  for(const side of [-1,1]){
   c.save();c.translate(mid,180+v*13);c.rotate(side*spread*.073);
   if(side<0)c.drawImage(cache.grain,0,0,393,300,-312-spread*139,-113,312,238);
   else c.drawImage(cache.grain,419,0,481,300,spread*139,-113,382,238);
   c.restore()
  }
  glow(mid+4,181+v*13,50,ink,.32*light);
  for(let i=0;i<(mini?60:160);i++){
   const a=rnd(i+72)*6.28,f=(rnd(i+122)+t*.5)%1;
   c.globalAlpha=(1-f)*(.28+.72*light);dot(mid+cos(a)*f*171,180+v*12+sin(a)*f*108,.35+rnd(i+3),ink)
  }c.globalAlpha=1;
  c.save();c.translate(mid,179);c.scale(.6+.4*spread,.6+.4*spread);c.globalAlpha=spread;const word='Trama.';c.font='700 48px Inter,Arial,sans-serif';
  let start=-c.measureText(word).width/2;
  for(let i=0;i<word.length;i++){
   const w=c.measureText(word[i]).width;
   label(word[i],start+w*.5,2.8*sin(t*3-i*.54)+v*10*cos(i*.45),48,'#fff','Inter,Arial,sans-serif',700);
   start+=w-1
  }c.restore();
  label('TRAMA    /    ESTUDIO',27,27,11,'#d0d0d0','monospace',500,'left');
  label('01      —      02',572,331,11,'#c7c7c7','monospace',500,'right')
 });webFx.manos9.draw.artURL=webFx.manos9.asset="gesto.webp";