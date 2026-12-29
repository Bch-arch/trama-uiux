;(()=>{
 const heading=$('.heading'),title=$('#title');
 let glyphs=[],tweens=[],lenis=null,focused=null;
 const canMove=()=>!paused&&!preferStill.matches&&!document.hidden;
 function split(){
  if(document.body.dataset.area!=='web'){title.removeAttribute('aria-label');return}
  if(title.querySelector('.letter9'))return;
  const s=title.textContent;
  if(s!=='Animaciones web')return;
  title.setAttribute('aria-label',s);
  title.innerHTML=Array.from(s,(l,i)=>'<span aria-hidden="true" class="letter9" style="transition-delay:'+i*6+'ms">'+(l===' '?'&nbsp;':l)+'</span>').join('');
  glyphs=$$('.letter9',title);initTweens()
 }
 function initTweens(){
  if(!window.gsap)return;
  document.documentElement.classList.add('gsapActive');
  tweens=glyphs.map((node,i)=>gsap.quickTo(node,'y',{duration:.3+i*.016,ease:'power3.out'}))
 }
 let raf=0;
 function follow(pos,up){
  if(!glyphs.length)return;
  glyphs.forEach((el,i)=>{
   const val=up*Math.exp(-((pos-i)*(pos-i))/6);
   if(tweens[i])tweens[i](val);
   else el.style.transform='translateY('+val+'px)'
  })
 }
 function move(e){
  if(!canMove()||raf||document.body.dataset.area!=='web')return;
  const x=e.clientX,y=e.clientY;raf=requestAnimationFrame(()=>{
    raf=0;const b=title.getBoundingClientRect();if(b.width<1)return;
    follow((x-b.x)/b.width*glyphs.length-.5,Math.max(-10,Math.min(10,(y-b.y-b.height*.5)*.22)))
  })
 }
 function reset(){cancelAnimationFrame(raf);raf=0;follow(-100,0)}
 heading.addEventListener('pointermove',move,{passive:true});
 heading.addEventListener('pointerdown',move,{passive:true});
 for(const type of ['pointerleave','pointercancel','pointerup'])heading.addEventListener(type,reset);
 new MutationObserver(split).observe(title,{childList:true});split();
 grid.addEventListener('pointermove',e=>{
  if(!canMove()||e.pointerType!=='mouse'||state.view!=='grid')return;
  const c=e.target.closest('.player');
  if(!c||c.classList.contains('testing'))return;
  const b=c.parentNode.getBoundingClientRect();focused=c;
  c.style.setProperty('--turnX',((.5-(e.clientY-b.y)/(b.width*.6))*6.3).toFixed(2)+'deg');
  c.style.setProperty('--turnY',(((e.clientX-b.x)/b.width-.5)*8.4).toFixed(2)+'deg')
 },{passive:true});
 grid.addEventListener('pointerout',e=>{
  if(focused&&!focused.contains(e.relatedTarget)){focused.style.removeProperty('--turnX');focused.style.removeProperty('--turnY');focused=null}
 });
 function addon(src,cb){
  const tag=document.createElement('script');tag.fetchPriority='low';
  tag.integrity=huellaTrama(src);tag.crossOrigin='anonymous';tag.referrerPolicy='no-referrer';
  tag.async=true;tag.onload=cb;tag.src=src;
  document.head.append(tag)
 }
 function scrolling(){
  if(lenis&&(!canMove()||document.querySelector('dialog[open]'))){lenis.destroy();lenis=null}
  if(!window.Lenis||lenis||!canMove()||document.querySelector('dialog[open]')||!matchMedia('(pointer:fine)').matches)return;
  lenis=new Lenis({lerp:.145,smoothWheel:true,syncTouch:false,autoRaf:false,prevent:node=>node.tagName==='DIALOG'||node.id==='filters'||node.tagName==='TEXTAREA'});
  const live=lenis;
  let frame=0;
  function advance(t){frame=0;if(lenis!==live)return;live.raf(t);if(live.isScrolling)frame=requestAnimationFrame(advance)}
  live.on('virtual-scroll',()=>{if(!frame)frame=requestAnimationFrame(advance)});
  window.addEventListener('hashchange',()=>{if(live===lenis)live.scrollTo(window.scrollY,{immediate:true})},{once:true})
 }
 function ready(){
  if(preferStill.matches||navigator.connection?.saveData||!matchMedia('(pointer:fine)').matches)return;
  addon('https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js',()=>{initTweens();if(window.gsap&&canMove()&&glyphs.length)gsap.from(glyphs,{opacity:.5,rotationX:-24,duration:.5,stagger:.024,ease:'power2.out'})});
  addon('https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.min.js',scrolling)
 }
 const mo=new MutationObserver(scrolling);for(const el of [$('#animate'),...$$('dialog')])mo.observe(el,{attributes:true,attributeFilter:['open','aria-label']});
 document.addEventListener('visibilitychange',scrolling);
 // La apertura retira su dialog del documento. Activa el scroll también si Lenis ya llegó.
 window.presentacion?.then(scrolling);
 function onLoad(){
  Promise.resolve(window.presentacion).then(()=>{
   if(window.requestIdleCallback)requestIdleCallback(ready,{timeout:1100});else setTimeout(ready,130)
  })
 }
 if(document.readyState==='complete')onLoad();else window.addEventListener('load',onLoad,{once:true});
})()
