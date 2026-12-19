(()=>{
const root=document.querySelector('#legal'),toc=root.querySelector('details'),small=matchMedia('(max-width:930px)'),links=[...root.querySelectorAll('.links a')],parts=[...root.querySelectorAll('.part')],q=root.querySelector('input'),box=root.querySelector('#matches');
function layout(){toc.open=!small.matches;toc.querySelector('summary').tabIndex=small.matches?0:-1}
layout();small.addEventListener('change',layout);
toc.querySelector('summary').onclick=e=>{if(!small.matches)e.preventDefault()};
function adaptIndex(){toc.classList.toggle('tall',!small.matches && toc.offsetHeight+115>innerHeight)}
adaptIndex();window.addEventListener('resize',adaptIndex);
if('ResizeObserver' in window)new ResizeObserver(adaptIndex).observe(toc);
let last=-1;
function update(){
 let i=0;parts.forEach((p,j)=>{if(p.getBoundingClientRect().top<155)i=j});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)i=parts.length-1;
 if(i===last)return;
 last=i;links.forEach((a,j)=>j===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));

}
update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function close(){box.hidden=true;q.setAttribute('aria-expanded','false')}
function find(){
 const t=norm(q.value.trim());box.replaceChildren();if(!t)return close();
 parts.forEach((p,i)=>{if(norm(p.textContent).includes(t))box.append(links[i].cloneNode(true))});
 if(!box.children.length){const msg=document.createElement('p');msg.textContent=document.documentElement.lang.startsWith('en')?'No results. Try another word.':'Sin resultados. Prueba con otra palabra.';box.append(msg)}
 box.hidden=false;q.setAttribute('aria-expanded','true')
}
q.oninput=find;q.onfocus=find;q.onclick=find;
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,[contenteditable]')){e.preventDefault();q.focus()}
 if(e.key==='Escape'&&!box.hidden){q.focus();close()}
 if(e.target===q&&!box.hidden){
 if(e.key==='Enter'){e.preventDefault();box.querySelector('a')?.click()}
 if(e.key==='ArrowDown'){e.preventDefault();box.querySelector('a')?.focus()}
 }
});
for(const evt of ['pointerdown','focusin'])document.addEventListener(evt,e=>{if(!e.target.closest('.searchbox'))close()});
root.addEventListener('click',e=>{
 const a=e.target.closest('.links a,#matches a');if(!a)return;
 e.preventDefault();close();if(small.matches)toc.open=false;
 const p=document.getElementById(a.hash.slice(1));location.hash=a.hash;p.focus({preventScroll:true});p.scrollIntoView();
});
})();
