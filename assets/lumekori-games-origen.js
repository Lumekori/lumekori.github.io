(()=>{'use strict';
const rm=matchMedia('(prefers-reduced-motion: reduce)');
const canvas=document.querySelector('#games-scene');
if(!canvas || !canvas.getContext('2d'))return;
const sky=document.createElement('canvas'),ctx=sky.getContext('2d');
sky.width=960;sky.height=270;
const palettes=[
['#86b7df','#ffebcc','#fffde8','#ced6db','#94b4ca','#628aac','#3d6688','#294967','#152c45','#0d1e31','#cde5ee'],
['#64669b','#ffc481','#fff1ca','#eab29f','#c68d91','#995f7e','#664d71','#413958','#272641','#16172e','#ffc88c'],
['#0c1435','#59669a','#fffadb','#535e90','#404e80','#303c68','#253157','#172447','#101832','#080f21','#d3defa']];
let hour=0,C=palettes[0],seed=1,base=document.createElement('canvas'),g=base.getContext('2d');
base.width=960;base.height=270;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function tree(x,y,h,c){
 box(x,y-h,1,h,c);
 for(let i=2;i<h*.89;i++){let w=Math.floor(i*(.13+rand()*.09));box(x-w,y-h+i,w*2+1,1,c)}
}
function disk(x,y,r,c){for(let i=-r;i<=r;i++){let w=Math.round(Math.sqrt(r*r-i*i));box(x-w,y+i,2*w+1,1,c)}}
function build(){
 seed=78;C=palettes[hour];
 const grad=g.createLinearGradient(0,0,0,145);grad.addColorStop(0,C[0]);grad.addColorStop(1,C[1]);box(0,0,960,270,grad);
 if(hour===2)for(let j=0;j<185;j++)box(rand()*960,rand()*113,1,1,C[2]);
 disk([551,535,577][hour],[59,100,46][hour],hour===2?13:25,C[2]);
 ctx.drawImage(base,0,0);g.clearRect(0,0,960,270);seed=18;
 for(let k=0;k<4;k++){
 for(let x=0;x<960;x++){
 let y=147+k*16-50*Math.abs(Math.cos(x*.0064+k*.53+1.18))-17*Math.sin(x*.025+k*4)-6*Math.sin(x*.075+k)-2*Math.cos(x*.24)-rand()*2;
 y+=23*Math.exp(-((x-510)**2)/19000);
 box(x,y,1,Math.max(1,213-y),C[k+3]);
 if(k===0&&y<88)box(x,y,1,Math.max(1,(88-y)*(.36+.31*Math.sin(x*.19))+rand()*3),C[2]);
 if(k>1&&rand()<.6)tree(x,y+3,rand()*9+3,C[k+3])
 }}
 for(let x=0;x<960;x++){
 let y=205-76*Math.exp(-((x-704)**2)/8000)-48*Math.exp(-((x-80)**2)/28000)+Math.sin(x*.066)*4;
 if(y<193){box(x,y,1,194-y,C[7]);if(rand()<.32)tree(x,y+2,6+rand()*22,C[7])}
 }
 for(let y=0;y<76;y++)g.drawImage(base,0,193-y,960,1,0,194+y,960,1);
 g.globalAlpha=.58;box(0,194,960,76,C[5]);g.globalAlpha=1;
 for(let x=0;x<960;x++){
 let y=223-105*Math.exp(-((x-735)**2)/12200)-62*Math.exp(-((x-20)**2)/15700)+4*Math.cos(x*.069)+rand()*3;
 if(y<219){box(x,y,1,219-y,C[8]);if((x<651||x>741)&&rand()<.42)tree(x,y+5,8+rand()*30,C[8])}
 }
 const light=hour?'#ffce83':C[4];
 box(646,125,110,28,C[8]);box(656,111,74,19,C[9]);box(652,109,80,3,C[9]);
 for(let i=0;i<11;i++)box(660+i*6,115,4,5,light);
 disk(691,95,27,C[8]);box(661,95,60,16,C[8]);box(659,94,64,3,C[9]);
 for(let i=0;i<25;i++){let w=Math.sqrt(25*25-i*i);box(691-w,95-i,w*.61,1,C[5]);box(691-w*.4,95-i,2,1,C[9])}
 box(663,99,55,9,C[7]);box(680,99,7,10,C[9]);
 for(let i=0;i<26;i++)box(676-i,78-i*.68,5,6,C[9]);
 box(648,57,5,9,C[9]);box(738,66,1,62,C[9]);box(731,81,15,1,C[8]);box(735,74,7,1,C[9]);box(737,64,3,2,light);
 for(let x=0;x<960;x++){
 let y=280-83*Math.exp(-((x-948)**2)/32000)-62*Math.exp(-((x-40)**2)/26200)+5*Math.sin(x*.045);
 if(y<274){box(x,y,1,280-y,C[9]);if(rand()<.21)tree(x,y+3,14+rand()*51,C[9])}
 }
}

const mq=matchMedia('(max-width:900px)'),es=document.documentElement.lang.startsWith('es');
const pause=document.querySelector('#pause'),zoom=document.querySelector('#zoom'),scene=canvas.parentElement;
let stopped=false,large=false;
function label(){
 document.querySelector('#light').textContent=(es?['Día','Atardecer','Noche']:['Day','Sunset','Night'])[hour]+(es?' · Hora local':' · Local time');
 pause.style.display=rm.matches?'none':'grid';
 pause.setAttribute('aria-label',stopped?(es?'Reanudar paisaje':'Resume scene'):(es?'Pausar paisaje':'Pause scene'));
 pause.querySelector('path').setAttribute('d',stopped?'M7 4L20 12L7 20Z':'M6 5h4v14H6zm8 0h4v14h-4z')
}
function expand(on){
 large=on;scene.classList.toggle('gm-big',on);
 zoom.setAttribute('aria-label',on?(es?'Cerrar paisaje':'Close scene'):(es?'Ampliar paisaje':'Expand scene'));
 zoom.querySelector('path').setAttribute('d',on?'M5 5l14 14M5 19L19 5':'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6');
 scene.scrollLeft=on?(scene.scrollWidth-scene.clientWidth)*.72:0;
 document.querySelectorAll('header.lmk-site-header,.gm-copy,#inicio figcaption,#lines>section:not(#inicio),.lk-site-end').forEach(n=>n.inert=on)
}
zoom.onclick=()=>expand(!large);
pause.onclick=()=>{stopped=!stopped;sync()};
document.addEventListener('keydown',e=>{if(large&&e.key==='Escape')expand(false)});
mq.addEventListener('change',()=>{if(large)expand(false);stopped=false;sync()});
let visible=true, timer,lightTimer;
function paint(t){

 const c=canvas.getContext('2d');c.drawImage(sky,0,0);seed=453;
 c.globalAlpha=hour===2?.12:.57;c.fillStyle=C[2];
 for(let j=0;j<16;j++){
 let x=(rand()*1150+t*(2+j%3))%1150-130,y=rand()*100;
 for(let m=0;m<7;m++)c.fillRect(Math.floor(x+rand()*61),Math.floor(y+rand()*5),Math.floor(10+rand()*61),1+m%2)
 }
 c.globalAlpha=1;c.drawImage(base,0,0);c.fillStyle=C[10];
 for(let j=0;j<125;j++){
 let x=270+rand()*274,y=195+rand()*69;
 c.globalAlpha=.1+.55*(.5+.5*Math.sin(t*2+j));c.fillRect(Math.floor(x+Math.sin(t+j)*5),Math.floor(y),2+Math.floor(rand()*14),1)
 }
 c.globalAlpha=1;
}
function phase(date){
 const h=date.getHours();
 return h>=6 && h<17 ? 0 : h>=17 && h<19 ? 1 : 2;
}
function sync(){
 clearInterval(timer);timer=null;
 clearTimeout(lightTimer);
 if(document.hidden || !visible)return;
 const now=new Date(),next=phase(now);
 if(next!==hour){hour=next;build()}
 if(mq.matches){label();if(stopped&&!rm.matches)return}
 const frame=()=>paint(rm.matches?0:performance.now()/1000);
 frame();
 if(!rm.matches)timer=setInterval(frame,80);
 lightTimer=setTimeout(sync,60010-now.getSeconds()*1000-now.getMilliseconds());
}
hour=-1;
sync();
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
 observer.observe(canvas);
}
rm.addEventListener('change',sync);
document.addEventListener('visibilitychange',sync);
window.addEventListener('pageshow',sync);
window.addEventListener('pagehide',()=>{clearInterval(timer);timer=null;clearTimeout(lightTimer)});
})();
;(()=>{
  if(!window.IntersectionObserver || !window.matchMedia) return;
  const motion=window.matchMedia('(max-width:900px) and (prefers-reduced-motion:no-preference)');
  const seen=new WeakSet(), active=new Set();
  let observer;
  function sync(){
    observer?.disconnect();
    active.forEach(a=>a.cancel());
    if(!motion.matches) return;
    observer=new IntersectionObserver((entries,io)=>{
      if(io!==observer || !motion.matches) return;
      let index=0;
      for(const {target,isIntersecting,boundingClientRect} of entries){
        if(!isIntersecting) continue;
        io.unobserve(target);
        seen.add(target);
        if(!target.animate || boundingClientRect.top < innerHeight*.55) continue;
        const a=target.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],
          {duration:440,delay:Math.min(index++,3)*45,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'});
        active.add(a);
        a.onfinish=a.oncancel=()=>active.delete(a);
      }
    },{rootMargin:'0px 0px 12px 0px'});
    document.querySelectorAll('#lines > section:not(#inicio) :is(.label,h2,.reading,details,.triO>div,.phases article), #lines #contacto a').forEach(el=>{
      if(!seen.has(el)) observer.observe(el);
    });
  }
  motion.addEventListener?.('change',sync);
  sync();
})();
