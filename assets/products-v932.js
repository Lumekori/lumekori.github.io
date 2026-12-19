
(function(){

var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cat=document.querySelector('#registro'), gallery=cat.querySelector('.collection'), items=gallery.querySelectorAll('.product6'), noItems=cat.querySelector('#none'), viewBtns=cat.querySelectorAll('.view6 button');
const box9=cat.querySelector('#criteria9'),trigger9=cat.querySelector('.opener9');
const filterWrap93=trigger9.parentElement;
const choices93=box9.querySelector('.choices93'),done93=box9.querySelector('.done93'),reset93=box9.querySelector('.reset93');
const badge93=trigger9.querySelector('.badge93');
const catalog93=[...items].map(el=>({el,type93:el.id==='nao'?'app':el.id==='trazarium'?'software':'games',state93:'dev'}));
const radios93=[...choices93.querySelectorAll('input')];
function fit93(){
 if(box9.hidden)return;
 const y=trigger9.getBoundingClientRect().bottom+9;
 const reserve=matchMedia('(max-width:600px)').matches?84:12;
 box9.style.setProperty('--height93',Math.max(224,Math.floor(innerHeight-y-reserve))+'px');
}
function toggle9(open,focus=false){
 trigger9.setAttribute('aria-expanded',String(open));
 box9.hidden=!open;
 if(open){
   fit93();choices93.scrollTop=0;
   if(focus)box9.querySelector('input:checked').focus({preventScroll:true});
 }else if(focus)trigger9.focus({preventScroll:true});
}
trigger9.onclick=e=>toggle9(box9.hidden,e.detail===0);
trigger9.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();toggle9(true,true)}});
document.addEventListener('click',e=>{if(!box9.hidden&&!filterWrap93.contains(e.target))toggle9(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box9.hidden){e.preventDefault();toggle9(false,true)}});
document.addEventListener('focusin',e=>{if(!box9.hidden&&!filterWrap93.contains(e.target))toggle9(false)});
window.addEventListener('resize',fit93);
window.addEventListener('scroll',fit93,{passive:true});
choices93.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&!done93.disabled){e.preventDefault();toggle9(false,true)}
});
box9.querySelector('.close93').onclick=done93.onclick=()=>toggle9(false,true);
function filter(){
 const chosen=radios93.filter(r=>r.checked&&r.value);
 const matches=(p,except)=>chosen.every(r=>r.name===except||p[r.name]===r.value);
 let n=0;
 catalog93.forEach(p=>{p.el.hidden=!matches(p);if(!p.el.hidden)n++});
 for(const radio of radios93){
   const count=catalog93.filter(p=>matches(p,radio.name)&&(!radio.value||radio.value===p[radio.name])).length;
   const row=radio.nextElementSibling;
   const num=row.querySelector('.num93');
   if(num.textContent!==String(count)){
     num.textContent=count;
     if(!RM&&!box9.hidden)num.animate([{opacity:.45,transform:'translateY(2px)'},{opacity:1,transform:'none'}],{duration:160,easing:'ease-out'});
   }
   row.classList.toggle('zero93',!count);
   radio.setAttribute('aria-description',count+(count===1?' producto':' productos'));
 }
 const active=chosen.length;
 trigger9.classList.toggle('active9',active>0);
 badge93.hidden=!active;badge93.textContent=active;
 trigger9.setAttribute('aria-label',active?'Filtros, '+active+(active===1?' activo':' activos'):'Filtros');
 reset93.setAttribute('aria-disabled',String(!active));
 gallery.classList.toggle('one',n===1);gallery.hidden=!n;noItems.hidden=!!n;
 const text=n+(n===1?' producto':' productos');
 cat.querySelector('.total6 span').textContent=text;
 done93.querySelector('span').textContent=n?'Ver '+text:'Sin resultados';
 done93.disabled=n===0;
}
choices93.addEventListener('change',filter);
choices93.addEventListener('focusin',e=>{
 if(e.target.tagName!=='INPUT')return;
 const r=e.target.parentElement.getBoundingClientRect(),c=choices93.getBoundingClientRect();
 if(r.bottom>c.bottom)choices93.scrollTop+=r.bottom-c.bottom+3;
 else if(r.top<c.top)choices93.scrollTop-=c.top-r.top+3;
});
function clear93(){radios93.forEach(r=>r.checked=r.value==='');filter()}
reset93.onclick=()=>{if(reset93.getAttribute("aria-disabled")==="true")return;clear93();choices93.scrollTop=0};
noItems.querySelector('button').onclick=()=>{clear93();trigger9.focus()};
viewBtns.forEach((b,i)=>b.onclick=()=>{gallery.classList.toggle('list',i===1);viewBtns.forEach(k=>k.setAttribute('aria-pressed',k===b))});
const phases=document.querySelectorAll('#etapas .phasebtn');
function phase(i,expand){phases.forEach((b,k)=>{const show=expand&&i===k;b.setAttribute('aria-expanded',show);b.nextElementSibling.hidden=!show})}
phases.forEach((b,i)=>b.onclick=()=>phase(i,b.getAttribute('aria-expanded')!=='true'));
cat.querySelectorAll('[data-phase]').forEach(b=>b.onclick=()=>{const i=+b.dataset.phase;phase(i,true);phases[i].focus({preventScroll:true});document.getElementById('etapas').scrollIntoView({behavior:RM?'instant':'smooth',block:'start'})});
const mast92=cat.querySelector('.heading9'),detail92=[...cat.querySelectorAll('.focus92')];
let active92=null, origin92=null, returnY92=0, slide92=0;
function setSlide92(i,source){
 const d=active92;
 slide92=(i+4)%4;
 const show=slide92>0;
 const pick=s=>d.querySelector(s);
 const controls=[...d.querySelectorAll('.example')];
 pick('.overview92').hidden=show;
 pick('.options92').hidden=!show;
 pick('.demo9').hidden=show;
 pick('.real92').hidden=!show;
 d.querySelectorAll('.demo').forEach((el,k)=>{el.hidden=k!==slide92-1});
 controls.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===slide92-1)));
 pick('.caption92 span').textContent=show?'Ejemplo conceptual · 0'+slide92+' / 03':'Vista general';
 if(source==='explore')controls[0].focus({preventScroll:true});
 if(source==='reset')pick('.explore92').focus({preventScroll:true});
 if(source&&source!=='arrow'&&matchMedia('(max-width:820px)').matches)pick('.visual92').scrollIntoView({block:'start',behavior:RM?'instant':'smooth'});
}
function expand92(key,examples,origin){
 if(!active92){origin92=origin;returnY92=scrollY}
 const d=document.getElementById('info-'+key);
 mast92.hidden=gallery.hidden=true;
 detail92.forEach(a=>a.hidden=a!==d);
 active92=d;cat.classList.add('expanded92');
 d.querySelector('.other92').hidden=gallery.classList.contains('one');
 setSlide92(examples?1:0);
 d.querySelector('h1').focus({preventScroll:true});
 window.scrollTo({top:Math.max(0,scrollY+cat.getBoundingClientRect().top-64),behavior:'instant'});
}
function restore92(){
 if(!active92)return;
 active92.hidden=true;active92=null;cat.classList.remove('expanded92');
 mast92.hidden=gallery.hidden=false;
 filter();origin92.focus({preventScroll:true});
 window.scrollTo({top:returnY92,behavior:'instant'});
}
detail92.forEach(d=>{
 d.querySelector('.exit92').onclick=restore92;
 d.querySelector('.other92').onclick=e=>expand92(e.currentTarget.dataset.other,false);
 d.querySelector('.explore92').onclick=()=>setSlide92(1,'explore');
 d.querySelector('.reset92').onclick=()=>setSlide92(0,'reset');
 d.querySelectorAll('.caption92 button').forEach((el,k)=>el.onclick=()=>setSlide92(slide92+(k?1:-1),'arrow'));
 d.querySelectorAll('.example').forEach((el,k)=>el.onclick=()=>setSlide92(k+1,'choice'));
 d.addEventListener('keydown',e=>{
 if(e.key==='Escape'){e.preventDefault();restore92()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
 e.preventDefault();setSlide92(slide92+(e.key==='ArrowRight'?1:-1),'arrow');
 if(!d.contains(document.activeElement)||document.activeElement.closest('[hidden]'))d.querySelector('.caption92 button').focus({preventScroll:true});
 }
 });
});
document.querySelectorAll('#products-content [data-info],#products-content [data-examples]').forEach(b=>{
 b.setAttribute('aria-controls','info-'+(b.dataset.info||b.dataset.examples));
 b.onclick=()=>expand92(b.dataset.info||b.dataset.examples,!!b.dataset.examples,b);
});
filter();
const word=cat.querySelector('.words9'),photo=cat.querySelector('#nao .picture9');
let write9;
function stop9(){clearInterval(write9);word.textContent='Pregúntale a Nao'}
function start9(){if(RM)return;stop9();const line='Organiza mi tarde';let pos=0;word.textContent='';write9=setInterval(()=>{word.textContent=line.slice(0,++pos);if(pos>=line.length)clearInterval(write9)},48)}
photo.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')start9()});
photo.addEventListener('pointerleave',stop9);
photo.addEventListener('blur',stop9);
if(!RM){
 const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){reveal.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'})}}));
 reveal.observe(document.getElementById('etapas'));
}
})();
