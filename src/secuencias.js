
'use strict';
// Se invocan los mismos controladores de la ficha exportada. No se envían
// formularios ni se mueve el foco del documento durante la vista previa.
function previewGeneral(id,shadow,el){
 const $=s=>shadow.querySelector(s),all=s=>Array.from(shadow.querySelectorAll(s)),scene=$('.scene');
 const d=scenes[id];let time=.5,last=0,index=-1,update=null,animations=[];
 function steps(n,fn,seconds=1.8){update=t=>{let at=Math.floor(t/seconds)%n;if(at!==index){index=at;fn(at)}}}
 if(guide(id)){
   animations=scene.getAnimations({subtree:true});
 }
 else {
  d.js?.($,all);
  if(id==='filterChip')steps(4,n=>{const bs=all('.filters button');bs[2].onclick();if(n===1||n===2)bs[0].onclick();if(n>=2)bs[1].onclick()});
  if(id==='bulkPick')steps(4,n=>{all('.file input').forEach((e,i)=>e.checked=i<=([0,1,2,-1][n]));$('.file input').onchange()},1.4);
  if(id==='steps')steps(4,i=>{if(i||$('.btn').textContent==='Reiniciar')$('.btn').onclick()},1.5);
  if(id==='encuentro13')update=t=>{const e=$('.zone-slider'),value=String(Math.round(12+11.9*Math.sin(t*.79)));if(value!==e.value){e.value=value;e.oninput()}};
  if(id==='contrast')update=t=>{const e=$('#shade'),v=String(Math.round(93+65*Math.sin(1.1*t)));if(v!==e.value){e.value=v;e.oninput()}};
  if(id==='drag'){
   const a=all('.queue .row'),dy=(a[1].offsetTop-a[0].offsetTop)||49;
   animations=a.slice(0,2).map((r,i)=>r.animate([{transform:'none'},{transform:'none',offset:.15},{transform:'translateY('+dy*(i?-1:1)+'px)',offset:.35},{transform:'translateY('+dy*(i?-1:1)+'px)',offset:.70},{transform:'none'}],{duration:4500,iterations:Infinity,easing:'ease-in-out'}))
  }
 }
 update?.(time);
 const pause=()=>animations.forEach(a=>a.pause()),resume=()=>animations.forEach(a=>{if(a.playState!=='running')a.play()});
 return {native:!update,pause,resume,dispose(){animations.forEach(a=>a.cancel())},replay(){time=.04;last=0;index=-1;for(const a of animations)a.currentTime=0;update?.(time);resume()},seek(t){time=t;update?.(t);for(const a of animations)a.currentTime=1000*t},advance(t){time+=last?Math.min(.08,(t-last)/1000):0;last=t;update?.(time)}}
}
