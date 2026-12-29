"use strict";
// Los ejemplos y su HTML exportado comparten los mismos colores.
{
 const coal='#181818';
 const ink='#202020';
 const matrix=dots('#ffffff10',coal,18);
 function style(ids,background,css=''){
   for(const id of ids.split(' ')){
     const scene=scenes[id];
     scene.bg=background;
     scene.css+='\n'+css;
   }
 }
 const panelStyle=`
 .scene{color-scheme:dark}
 .scene .box{color:#f4f4f4;background:linear-gradient(145deg,#2b2b2b,#212121);border:1.5px solid #ffffff15;box-shadow:0 12px 25px #0003}
 .scene .box .sub,.scene .box small{color:#bebebe}
 .scene .btn{background:#efefef;color:#141414}
 .scene :focus-visible{outline:3px solid #b5d7ff;outline-offset:3px}
 .scene .box input:not([type=range],[type=checkbox],[type=radio]),.scene .box textarea,.scene .box select{background:#191919;color:#fff;border-color:#464646}
 .scene input::placeholder{color:#bcbcbc}
 `;
 style('glass',coal,`
 .scene>svg:first-child{filter:grayscale(1) contrast(1.22) brightness(.82)}
 .scene:before{content:"";position:absolute;inset:0;z-index:0}
 .credit{border-color:#ffffff91;background:linear-gradient(130deg,#ffffff40,#fff1 50%,#ffffff2b),#15151559;box-shadow:inset 0 1px 1px #fffa,inset 0 -1px 2px #fff3,0 22px 42px #0007}
 .credit span{text-shadow:0 1px 4px #0005}
 @supports not (backdrop-filter:blur(2px)){.credit{background:#3d3d3d}}`);
 style('bento',matrix,`
 .bento{filter:grayscale(1)}.bento .bars i{background:#f2f2f2}
 .bento .bars i:nth-last-child(-n+2){background:#777}
 .bento>div{background:linear-gradient(145deg,#323232,#222);box-shadow:0 5px 11px #0002,inset 0 1px #fff1}
 .rings>div{background:conic-gradient(white 82%,#505050 82%)}.rings>div>div{background:conic-gradient(#aaa 66%,#444 66%)}.rings svg{fill:#fff}`);
 style('ab',coal,`
 .keys{gap:33px}.keys b{color:#222;background:linear-gradient(141deg,#fff,#e8e8e8);border-color:#fafafa;box-shadow:inset 1px 2px 3px white,inset -4px -6px 8px #0001,0 4px 0 1px #ccc,0 10px 0 3px #bdbdbd,0 17px 0 4px #aaa,0 21px 0 4px #888,2px 25px 5px 2px #0005,8px 43px 34px #0008}
 .keys b+b{color:#fff;background:linear-gradient(145deg,#444,#272727);border-color:#ffffff22;box-shadow:inset 2px 2px 4px #ffffff20,inset -3px -4px 6px #0004,0 4px 0 1px #212121,0 11px 0 3px #1c1c1c,0 16px 0 4px #171717,0 19px 0 4px #0e0e0e,2px 26px 6px 2px #0004,8px 43px 34px #0008;text-shadow:none}
 .cursor{filter:grayscale(1) drop-shadow(2px 5px 3px #0004)!important}`);
 style('wire click context', 'linear-gradient(#fff1 1px,transparent 1px) 0 0/27px 27px,linear-gradient(90deg,#fff1 1px,transparent 1px) 0 0/27px 27px,#171717',`
 .scene .mock{background:#262626;border-color:#999;box-shadow:0 20px 40px #0005}.mock header{border-bottom-color:#464646}.mock header i{background:#777}
 .scene .mock aside{background:linear-gradient(to top right,transparent 49%,#696969 49% 51%,transparent 51%),linear-gradient(to bottom right,transparent 49%,#696969 49% 51%,transparent 51%),#333;border-color:#666}
 .scene .mock b{background:#777}.scene .mock section i{background:#444}.scene .mock footer{background:#efefef}
 .scene .selection i{border-color:#999}.scene .cursor{filter:grayscale(1) drop-shadow(0 3px 4px #0008)!important}.scene .lens{color:white}`);
 style('type',coal,`.scene .letters{border-color:#595959}.scene .letters span{color:#f4f4f4}.scene .letters:before,.scene .letters:after{background:#ffffff42}.scene .letters i{background:#ddd;border-color:#fff}`);
 style('pair','#1b1b1b','.scene{color:#f0f0f0}');
 style('heart','radial-gradient(ellipse,#2c1c21 0%,#181818 64%)','.scene .like{background:linear-gradient(135deg,#393636,#232222);border-color:#ffffff15}');
 style('neo','#242424',`button{background:#242424;box-shadow:var(--s) var(--s) 32px #111,calc(0px - var(--s)) calc(0px - var(--s)) 32px #3a3a3a}i{border-left-color:white}button[aria-pressed=true]{box-shadow:inset var(--s) var(--s) 30px #101010,inset calc(0px - var(--s)) calc(0px - var(--s)) 30px #353535}button[aria-pressed=true] i{border-color:white}`);
 style('brutal',dots('#fff2',coal,24),'button{background:#e5e5e5;color:#111;box-shadow:calc(var(--v)*1px) calc(var(--v)*1px) #747474}button:active{box-shadow:none}');
 style('dark',coal,`button{background:linear-gradient(#393939,#333);box-shadow:0 10px 24px #0004,inset 0 5px 12px #1117}button b{background:#eee;color:#222}.scene:has([aria-pressed=false]){background:#ededed}.scene:has([aria-pressed=true]){background:#181818}`);
 style('tilt',coal,'.scene article{filter:grayscale(1);color:#141414}');
 style('palette tokens data heat contrast',coal);
 style('split parallax','#121212','.scene>svg{filter:saturate(.62)}.scene>svg:first-child:not(:only-of-type){filter:grayscale(1)}');
 style('parallax','#121212','.scene>svg:first-child:not(:only-of-type){filter:saturate(.62)}');
 style('responsive hierarchy space table progress accordion drag dropdown more skip labels command load tip toast',coal,panelStyle);
 style('responsive',matrix,'article header{background:#dfdfdf}article section i{background:#888}article section i:nth-child(2n){background:#535353}');
 style('hierarchy table dropdown',coal,'.scene .box b,.scene .box button{color:#fff}.scene .box button:hover{color:#e6e6e6;background:#444}.scene td,.scene .row+div{border-color:#444}');
 style('progress',coal,'.scene progress{accent-color:#eee}');
 style('accordion',coal,'.scene .box p{color:#bcbcbc}details+details{border-color:#484848}');
 style('drag',coal,'.scene .row{background:#353535}.scene .row button{color:white;text-decoration:underline}');
 style('tabs pager bottom',coal,`.scene [role=tablist]{background:#191919}.scene button{color:#bcbcbc}.scene button[aria-selected=true],.scene button[aria-current=page]{background:#efefef;color:#181818}`);
 style('complete choice',coal,`.scene .box button:is(:hover,:focus){background:#3a3a3a}.scene label{border-color:#585858}.scene label:has(:checked){background:#454545;border-color:#ccc}.scene input{accent-color:#ddd}`);
 style('skip',coal,'a{background:#f5f5f5;color:#121212}.scene nav{color:#d1d1d1}');
 style('validation states cta carousel',coal);
 style('focus',coal,'.scene .box{background:#272727}.scene button{color:#eee;background:#393939}.scene button:focus,.scene .box:not(:focus-within) button:first-child{outline-color:#f5f5f5}');
 style('modal drawer',coal,`
 .scene>.btn{background:#eee;color:#181818;border:1px solid #fff4;box-shadow:0 8px 23px #0004}
 .scene dialog{background:#272727;color:#f4f4f4;border:1px solid #454545;box-shadow:0 20px 40px #0005}
 .scene dialog::backdrop{background:#0009}.scene hr{border-color:#555}.scene :focus-visible{outline-color:#b5d7ff}
 `);
 style('reduced',coal,'.scene .track{background:#3a3a3a}.scene .track div,.scene .btn{background:#eee;color:#161616}.scene input{accent-color:#eee}');
 style('infinite upload signup mega lost',coal,'.scene{color-scheme:dark}.scene .deck input::placeholder{color:#ababab}');
 style('journey',matrix,'.scene>svg{filter:grayscale(1)}.scene svg>path{stroke:#aeaeae}');
 style('dark',coal,'button[aria-pressed=false]{background:#bfbfbf}button[aria-pressed=false] b{background:#fff;color:#fff}');
 style('load',coal,`.scene [aria-busy=true] :is(i,b,p){background:linear-gradient(100deg,#444 32%,#626262,#444 66%) 0 0/300% 100%}`);
 style('tip',coal,'#help,#help:before{color:#141414;background:#f2f2f2}');
 style('cta',coal,'.scene .btn{background:#f4f4f4;color:#151515;box-shadow:0 8px 25px #0004}.scene [aria-pressed=true] svg{fill:#151515;color:#151515}');
 style('survey audit heuristic usability tree sus',coal,panelStyle+'.scene .card svg{color:#ccc}.scene .card .row{border-color:#444}.scene .box p+p{color:#eee;background:#444}.scene .box p{border-color:#666}.scene .row span{color:#222}.scene .row span:nth-child(4){color:#fff}');
 style('flow sitemap empathy affinity diamond',matrix,'.scene>svg,.scene section{filter:grayscale(1)}');
 style('survey',coal,'.scene .row span{background:#414141;color:#f1f1f1}.scene .row span:nth-child(4){background:white;color:#141414}');
 style('sus',coal,'.scene section i{background:#e5e5e5!important}.scene section i:nth-child(n+16){background:#555!important}');
 style('interview',coal,`.scene div{background:#f1f1f1;color:#222;box-shadow:0 8px 20px #0002}.scene div+div{background:#383838}`);
 style('prototype sorting crazy personas focusgroup diary thinking funnel benchmark system',coal,'.scene>section,.scene>div,.scene>article{filter:grayscale(.83)}');
 style('five',coal,'.scene div{color:white;border-color:#fff}.scene div:before{background:#fff}');
 style('blueprint',dots('#ffffff20','#1145d1',18));
 // Los métodos de color y el comparador mantienen sus tintas de demostración.
 style('mesh','#141414','.colors{filter:saturate(.82) blur(calc(var(--v)*1px))}');
 style('toast',ink,'.scene button{color:#fff;text-decoration:underline;text-underline-offset:4px}');
}

