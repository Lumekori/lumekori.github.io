
(function(){'use strict';
var $=function(s){return document.querySelector('#nao-experience '+s)},reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce)document.documentElement.classList.add('js');
var delay=function(ms){return new Promise(function(r){setTimeout(r,reduce?0:ms)})};

/* Sonido: el ruido se convierte en un tono limpio, igual que las líneas */
var Snd=(function(){var c,m,on=true;try{on=localStorage.getItem('nao-sound')!=='0'}catch(e){}
function unlock(){if(c){if(c.state==='suspended')c.resume();return}var A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A();m=c.createGain();m.gain.value=.5;m.connect(c.destination)}
['pointerdown','keydown'].forEach(function(e){addEventListener(e,unlock,{passive:true})});
function ok(){return on&&c&&c.state==='running'}
function tone(f,t,d,ty,v,to){var s=c.currentTime+t,o=c.createOscillator(),g=c.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);
g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(m);o.start(s);o.stop(s+d+.05)}
function noise(t,d,f0,f1,v,q){var n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0),i;for(i=0;i<n;i++)a[i]=Math.random()*2-1;
var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),st=c.currentTime+t;s.buffer=b;f.type='bandpass';f.Q.value=q||1;f.frequency.setValueAtTime(f0,st);f.frequency.exponentialRampToValueAtTime(f1,st+d);
g.gain.setValueAtTime(.0001,st);g.gain.exponentialRampToValueAtTime(v,st+d*.4);g.gain.exponentialRampToValueAtTime(.0001,st+d);s.connect(f);f.connect(g);g.connect(m);s.start(st)}
function p(fn){return function(){if(ok())try{fn()}catch(e){}}}
return{click:p(function(){tone(1500,0,.05,'triangle',.08,800)}),
key:p(function(){tone(1000+Math.random()*600,0,.03,'square',.02)}),
send:p(function(){tone(520,0,.1,'sine',.15);tone(780,.07,.13,'sine',.15)}),
think:p(function(){noise(0,1,250,1400,.09,.8)}),
resolve:p(function(){noise(0,.65,1800,880,.08,6);tone(880,.4,.5,'sine',.1);tone(1320,.48,.6,'sine',.05)}),
receive:p(function(){tone(660,0,.16,'sine',.12);tone(880,.1,.22,'sine',.12);tone(1320,.2,.32,'sine',.05)}),
cut:p(function(){noise(0,.14,4000,900,.07,1.5)}),
ding:p(function(){tone(988,0,.3,'sine',.09);tone(1480,.08,.4,'sine',.05)}),
isOn:function(){return on},
toggle:function(){on=!on;try{localStorage.setItem('nao-sound',on?'1':'0')}catch(e){}if(on){unlock();setTimeout(function(){Snd.send()},60)}return on}}})();
var sb=$('#sndBtn');sb.addEventListener('click',function(){Snd.toggle();var o=Snd.isOn();sb.setAttribute('aria-pressed',o);sb.setAttribute('aria-label',o?'Desactivar sonido':'Activar sonido')});
sb.setAttribute('aria-pressed',Snd.isOn());sb.setAttribute('aria-label',Snd.isOn()?'Desactivar sonido':'Activar sonido');
document.addEventListener('click',function(e){if(e.target.closest('.chip,.tab,.btn,.pill,.again,.nav a'))Snd.click()});

/* Contenido: Killa, datos ficticios */
var A={"¿cuánto tengo que pagar este mes?":"Según tus registros, tienes US$ 215.90 pendientes. Tu fecha límite de pago es el 22 de diciembre.","¿cuánto gasté el mes pasado?":"Ejemplo de una función en desarrollo: en noviembre registraste gastos por US$ 845.50.","¿y en qué gasté?":"Ejemplo de una función en desarrollo: principalmente en alimentación, transporte y compras para el hogar.","si compro algo por us$ 200 hoy, ¿cuándo tendría que pagarlo?":"Simulación de ejemplo (en desarrollo): la compra correspondería a tu siguiente facturación, con cierre estimado el 25 de diciembre y pago estimado el 22 de enero de 2027. Consulta las fechas oficiales de tu banco.","si compro algo por s/ 200 hoy, ¿cuándo tendría que pagarlo?":"Simulación de ejemplo (en desarrollo): la compra correspondería a tu siguiente facturación, con cierre estimado el 25 de diciembre y pago estimado el 22 de enero de 2027. Consulta las fechas oficiales de tu banco.","¿qué hace diferente a killa?":"Organiza los registros financieros y realiza los cálculos básicos en el dispositivo, sin depender de una IA externa.","¿qué es una fecha de corte?":"Es el día en que el banco cierra un periodo de facturación. Las compras posteriores suelen corresponder al siguiente periodo. Consulta las fechas oficiales de tu banco."};
var CHIPS=["¿Cuánto tengo que pagar este mes?","¿Cuánto gasté el mes pasado?","¿Y en qué gasté?","Si compro algo por US$ 200 hoy, ¿cuándo tendría que pagarlo?"];
function answerFor(q){var n=q.toLowerCase().trim().replace(/\s+/g,' ');if(Object.prototype.hasOwnProperty.call(A,n))return A[n];if(/^(hola|buenas|hey|hi|hello)/.test(n))return "Hola. ¿En qué te puedo ayudar hoy?";if(/gracias|thank/.test(n))return "Con gusto.";if(/qui[eé]n eres|who are you/.test(n))return "Soy Killa, el asistente personal de Lumekori en desarrollo.";return "Esta es una vista temporal con respuestas de ejemplo. Elige una de las preguntas sugeridas."}
function typeTo(set,txt,step,sound,alive){return new Promise(function(res){var i=0;(function n(){if(alive&&!alive())return res(false);i=reduce?txt.length:Math.min(txt.length,i+step);set(txt.slice(0,i));if(sound&&i%3<step)Snd.key();if(i>=txt.length)return res(true);setTimeout(n,sound?55:18)})()})}

/* Hero: líneas de ruido que se alinean en una sola cuando Nao responde */
var cv=$('#cv'),g=cv.getContext('2d'),hero=$('#hero'),rule=$('#rule'),W,H,N=15,calm=.98,target=.98,turb=0,tt=0,vis=true,px=-999,ink,acc;
/* Use Killa's scoped palette, not the surrounding Studio theme. */
function cols(){var s=getComputedStyle(cv);ink=s.getPropertyValue('--ink').trim();acc=s.getPropertyValue('--acc').trim()}
function size(){var d=Math.min(2,devicePixelRatio||1),r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);cols()}
addEventListener('resize',size);matchMedia('(prefers-color-scheme: dark)').addEventListener('change',cols);size();
/* Manual theme changes need not resize the canvas or change the OS preference. */
new MutationObserver(cols).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
if('ResizeObserver'in window)new ResizeObserver(size).observe(cv);
if('IntersectionObserver'in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
hero.addEventListener('pointermove',function(e){px=e.clientX-cv.getBoundingClientRect().left});hero.addEventListener('pointerleave',function(){px=-999});
function frame(ts){requestAnimationFrame(frame);if(!vis||document.hidden)return;
calm+=(target-calm)*(reduce?1:.05);turb+=(tt-turb)*(reduce?1:.06);
var time=reduce?0:ts/1000,rr=rule.getBoundingClientRect(),hr=cv.getBoundingClientRect(),base=(rr.top-hr.top+rr.height/2)*(hr.height?H/hr.height:1);
var k=Math.min(1,Math.max(0,(calm-.4)/.6)),s=k*k*(3-2*k),amp=(1-calm)*(12+turb*34),mid=N>>1,gap=H/(N+1);
g.clearRect(0,0,W,H);g.lineCap='round';g.lineJoin='round';
for(var i=0;i<N;i++){var home=gap*(i+1),y0=home+(base-home)*s,hot=i===mid;g.beginPath();
for(var x=0;x<=W+8;x+=8){var w=Math.sin(x*.006+time*.8+i*.7)*amp+Math.sin(x*.013-time*1.3+i*1.3)*amp*.5+Math.sin(x*.03+time*(2+turb*3)+i)*amp*turb*.35;
var b=px>-900?-16*(1-s)*Math.exp(-((x-px)*(x-px))/16200):0;x?g.lineTo(x,y0+w+b):g.moveTo(x,y0+w+b)}
g.globalAlpha=hot?.3+.7*s:.17*(1-s);g.strokeStyle=hot?acc:ink;g.lineWidth=hot?1.5+1.8*s:1.2;g.stroke()}
g.globalAlpha=1}
requestAnimationFrame(frame);

var inp=$('#q'),ans=$('#ans'),busy=false,used=false;
function fitQuestion(){inp.style.height='auto';inp.style.height=inp.scrollHeight+'px'}
inp.addEventListener('input',fitQuestion);
inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.isComposing){e.preventDefault();if(!busy)$('#ask').requestSubmit()}});
window.addEventListener('resize',fitQuestion);
document.fonts.ready.then(fitQuestion);
async function ask(q,viaType){if(busy||!q)return;busy=true;inp.readOnly=true;ans.textContent='';
if(viaType){inp.value='';await typeTo(function(v){inp.value=v;fitQuestion()},q,1,true)}else inp.value=q;fitQuestion();
Snd.send();await delay(300);target=0;tt=1;Snd.think();await delay(1000);
target=1;tt=0;Snd.resolve();await delay(700);
Snd.receive();ans.classList.add('typing');await typeTo(function(v){ans.textContent=v},answerFor(q),2,false);ans.classList.remove('typing');
busy=false;inp.readOnly=false}
$('#ask').addEventListener('submit',function(e){e.preventDefault();used=true;var q=inp.value.trim();inp.value='';ask(q,false)});
inp.addEventListener('input',function(){Snd.key();if(!busy){target=.3;tt=0}});
CHIPS.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=c;b.addEventListener('click',function(){used=true;ask(c,true)});$('#chips').appendChild(b)});
addEventListener('pointerdown',function(){used=true},{once:true});addEventListener('keydown',function(){used=true},{once:true});
/* Apertura: un trazo tranquilo, título legible desde el inicio y entrada suave del formulario. */
(async function(){if(reduce){calm=target=.98;ans.textContent=answerFor('¿Cuánto tengo que pagar este mes?');return}
/* Mantener la línea centrada sin activar el caos de la animación de respuestas. */
calm=target=.98;turb=tt=0;
await delay(1850);if(!used&&!busy)ask('¿Cuánto tengo que pagar este mes?',true)})();

/* Sin relleno */
var fills=[].slice.call(document.querySelectorAll('.fill')),keeps=[].slice.call(document.querySelectorAll('.keep'));
var wd=function(el){return el.textContent.trim().split(/\s+/).length},nf=fills.map(wd),total=nf.reduce(function(a,b){return a+b},0)+keeps.map(wd).reduce(function(a,b){return a+b},0);
var wc=$('#wc'),pct=$('#pct'),run=0;
function setR(r){wc.textContent=Math.round(r);pct.textContent=Math.round((1-r/total)*100)}
function tween(a,b,ms,id){return new Promise(function(res){var t0=performance.now();(function t(n){if(id!==run)return res();var p=reduce?1:Math.min(1,(n-t0)/ms);setR(a+(b-a)*(1-Math.pow(1-p,3)));p<1?requestAnimationFrame(t):res()})(t0)})}
async function play(){var id=++run,r=total;fills.forEach(function(f){f.className='fill'});setR(total);await delay(500);
for(var i=0;i<fills.length;i++){if(id!==run)return;fills[i].classList.add('cut');Snd.cut();await delay(650);if(id!==run)return;fills[i].classList.add('gone');var to=r-nf[i];await tween(r,to,800,id);r=to;await delay(250)}
if(id===run)Snd.ding()}
$('#again').addEventListener('click',play);setR(total);
var seen=false;function once(el,fn,th){if(!('IntersectionObserver'in window)){fn();return}var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();fn()}},{threshold:th});o.observe(el)}
once($('#txt'),function(){seen=true;play()},.5);

var modes=Array.from(document.querySelectorAll('.modes button')),features11=Array.from(document.querySelectorAll('.feature'));
function mode(i){
 modes.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);features11[j].hidden=i!==j});
 $('#cartera').hidden=true;if(i===3)chooseScene(0);Snd.click()
}
modes.forEach((b,i)=>b.onclick=()=>mode(i));
$('#follow').onclick=function(){var r=$('#reply');r.hidden=!r.hidden;this.textContent=r.hidden?'Solo tengo diez minutos ↗':'Reiniciar conversación ↺';Snd.click()};
$('#lessonButton').onclick=function(){
 var more=$('#lessonMore');more.hidden=!more.hidden;
 this.setAttribute('aria-expanded',String(!more.hidden));
 this.textContent=more.hidden?'Dame un ejemplo →':'Ocultar ejemplo ↑';Snd.click();
};
function wallet13(){mode(3);displayBill(false);$('#cartera').hidden=false}
$('.nao-shortcuts a[href="#cartera"]').addEventListener('click',wallet13);
// Keep historical section links and reveal conditional panels before scrolling.
function showSection(){
 var target;
 switch(location.hash){
  case '#pizarra':
   mode(1);
   target=$('#funciones');
   break;
  case '#procesamiento-local':
   target=$('#local');
   break;
  case '#money':
   if($('#money').hidden)mode(3);
   chooseScene(3);
   target=$('#money');
   break;
  case '#cartera':
   if($('#cartera').hidden)wallet13();
   target=$('#cartera');
   break;
  default:return;
 }
 target.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',showSection);
window.addEventListener('load',showSection);
$('#clock').oninput=function(){let n=this.value/15;$('#mins').textContent=this.value+' min';$('#blocks').textContent=n+(n===1?' bloque':' bloques')+' de 15 min';$('#bars').replaceChildren(...Array.from({length:n},()=>document.createElement('i')))};$('#clock').oninput();

function displayBill(sim){
 $('#actual').setAttribute('aria-pressed',String(!sim));$('#future').setAttribute('aria-pressed',String(sim));
 $('#currentbill').hidden=sim;$('#futurebill').hidden=!sim;
}
function setLedger(){
 $('#promise').textContent='Pago estimado para el '+(latePurchase?'22 de febrero':'22 de enero');
 $('#when').textContent=(latePurchase?'26':'6')+' dic. 2026';
 $('#closing').textContent=latePurchase?'25 ene. 2027':'25 dic. 2026';
}
$('#actual').onclick=function(){displayBill(false);Snd.click()};
$('#future').onclick=function(){displayBill(true);Snd.click()};
$('#towallet').onclick=function(){$('#cartera').hidden=false;displayBill(active===3)};
$('#backdate').onclick=function(){if(location.hash==='#money')showSection()};
function chooseScene(n){openGuide(kgTabs.findIndex(t=>Number(t.dataset.idx)===n),false)}
/* Guía Killa */
var guide=$('#funciones'),show=$('#k-show'),active=-1,kgCurrent=0,currentMonth=5,latePurchase=false;
var scenes=Array.from(show.querySelectorAll('.k-scene')),kgTabs=Array.from(guide.querySelectorAll('[role=tab]'));
var meses=['junio','julio','agosto','septiembre','octubre','noviembre'];
var monthly=Array.from(show.querySelectorAll('[data-month]'),function(b){return Number(b.dataset.sum)});
var cats=show.querySelectorAll('[data-cat]');
function explain(){
 var msg='',m=currentMonth;
 if(active===1){
   var delta=monthly[m]-monthly[m-1];
   msg=m===0?'Junio es el primer mes registrado. El total de US$ 420.00 sirve de referencia para julio.':
     'En '+meses[m]+' gastaste US$ '+Math.abs(delta).toFixed(2)+(delta>0?' más':' menos')+' que en '+meses[m-1]+'.';
 }else if(active===2){
   if(selectedCategory===-1)msg='Alimentación concentra más de la mitad de tus gastos, con US$ 125.90 de un total de US$ 215.90.';
   else {var cat=cats[selectedCategory];msg=['Alimentación','Hogar','Transporte'][selectedCategory]+' representa el '+cat.dataset.pct+' % del total, equivalente a US$ '+cat.dataset.amount+'.'}
 }else if(active===0)msg='El pago de US$ 215.90 de la tarjeta que termina en 1234 vence el 22 de diciembre.';
 else if(active===3)msg=latePurchase?'La compra del 26 cae después del corte del día 25. El pago de US$ 200 pasaría al 22 de febrero.':'La compra del 6 entra en el corte del 25 de diciembre. El pago de US$ 200 sería el 22 de enero.';
 else if(active===5)msg='Si el corte es el 25 de noviembre, la compra del 21 entra en ese periodo. La del 28 pasa al siguiente.';
 else if(active===4)msg='Para sumar tus gastos del mes, Killa utiliza los importes guardados en tu teléfono sin enviarlos a un servidor.';
 $('#kg-note').textContent=msg;
}
function openGuide(index,click){
 $('#cartera').hidden=true;kgCurrent=index;active=Number(kgTabs[index].dataset.idx);
 kgTabs.forEach(function(t,j){
   t.tabIndex=index===j?0:-1;t.setAttribute('aria-selected',String(index===j));
   document.getElementById(t.getAttribute('aria-controls')).hidden=index!==j;
 });
 scenes.forEach(function(scene,j){
   scene.classList.remove('is-on');scene.hidden=j!==active;
   if(j===active){void scene.offsetWidth;scene.classList.add('is-on')}
 });
 $('#towallet').hidden=active!==3&&active!==0;
 $('#towallet').textContent=active===3?'Ver la compra en la cartera ↓':'Ver los movimientos ↓';
 explain();
 if(click)Snd.click();
}
kgTabs.forEach(function(t,i){
 t.onclick=function(){if(i!==kgCurrent||active<0)openGuide(i,true)};
 t.onkeydown=function(e){
  var j=({ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:kgTabs.length-1})[e.key];
  if(j===undefined)return;
  e.preventDefault();j=(j+kgTabs.length)%kgTabs.length;kgTabs[j].focus();openGuide(j,true)
 }
});
$('#ks-replay').onclick=function(){openGuide(kgCurrent,true)};

function choices(selector,initial,update){
  var opts=Array.from(show.querySelectorAll(selector));
  function setChoice(index){
    opts.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===index))});
    update(opts[index],index);
  }
  opts.forEach(function(b,i){b.addEventListener('click',function(){Snd.click();setChoice(i)})});
  setChoice(initial)
}
choices('[data-month]',5,function(b,i){
  $('#ks-sum').textContent='US$ '+b.dataset.sum;
  show.querySelector('.ks-figure span').textContent='Gastos de '+meses[i];
  currentMonth=i;explain();
  show.querySelectorAll('[data-dot]').forEach(function(dot,j){dot.classList.toggle('chosen',i===j)})
});
var selectedCategory=-1;
show.querySelectorAll('[data-cat]').forEach(function(b,i){
 b.setAttribute('aria-pressed','false');
 b.addEventListener('click',function(){
  Snd.click();selectedCategory=selectedCategory===i?-1:i;
  var all=selectedCategory===-1;
  show.querySelectorAll('[data-cat]').forEach(function(item,j){item.setAttribute('aria-pressed',String(j===selectedCategory))});
  show.querySelectorAll('[data-slice]').forEach(function(slice,j){slice.classList.toggle('subdued',!all&&selectedCategory!==j)});
  $('.ks-ring-total span').textContent=all?'Total':'Del total';
  $('.ks-ring-total strong').textContent=all?'US$ 215.90':b.dataset.pct+' %';explain();
 })
});
choices('[data-date]',0,function(b,i){
 latePurchase=i===1;explain();setLedger();var dates=$('#ks-result').querySelectorAll('strong');
 dates[0].textContent=i?'25 ene. 2027':'25 dic. 2026';dates[1].textContent=i?'22 feb. 2027':'22 ene. 2027';
 show.querySelectorAll('.buyDay').forEach(function(el){el.classList.toggle('chosen',el.dataset.day===b.dataset.date)});
 $('#ks-result').classList.remove('changed');void $('#ks-result').offsetWidth;$('#ks-result').classList.add('changed')
});

once(show,function(){if(active<0)openGuide(0,false)},.12);
/* Aparición puntual de titulares de sección */
var rv=[].slice.call(document.querySelectorAll('.rv'));
if(reduce||!('IntersectionObserver'in window))rv.forEach(function(e){e.classList.add('in')});
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});rv.forEach(function(e,i){e.style.transitionDelay=(i%3)*.08+'s';io.observe(e)})}
})();
