(()=>{
const $=s=>document.querySelector('#help '+s);
const input=$('#query'),panel=$('#suggest'),clear=$('#clearQ'),key=$('kbd');
const entries=Array.from(document.querySelectorAll('#help .row')).map(a=>[a.querySelector('strong').textContent,a.href,a.innerText,'Product']);
const extra=['login sign in password reset forgot recover access email google','bug error issue report problem technical help','remove delete close account','privacy protection security information','apps software games catalog products available availability'];
document.querySelectorAll('#help details').forEach((a,i)=>entries.push([a.querySelector('summary').innerText,'#'+a.id,extra[i],'Guide']));
entries.push(['Contact support','#contacto','alba email support general chat team','Contact']);
const fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
let active=-1;
function close(){panel.hidden=true;active=-1;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')}
function show(){
 close();panel.replaceChildren();clear.hidden=!input.value;key.hidden=!clear.hidden;
 let words=fold(input.value).split(' ').filter(t=>!['how','i','my','a','do','can','to','the','is','with','for'].includes(t));
 let results=entries.filter(e=>words.every(t=>fold(e[0]+' '+e[2]).includes(t))).slice(0,6);
 if(!results.length){let p=document.createElement('p');p.textContent='No matches found. You can email us.';panel.append(p);results=[entries.at(-1)]}
 results.forEach(([title,href,_,cat],i)=>{let a=document.createElement('a'),small=document.createElement('small');a.href=href;a.id='opt'+i;a.setAttribute("role","option");a.tabIndex=-1;a.textContent=title;small.textContent=cat+' ↗';a.append(small);a.addEventListener('click',()=>{close();if(href.startsWith('#'))open(href)});panel.append(a)});
 panel.hidden=false;input.setAttribute('aria-expanded','true')
}
function open(id){const d=document.getElementById(id.slice(1));if(d?.tagName==='DETAILS'&&d.closest('#preguntas')){d.open=true;d.querySelector('summary').focus({preventScroll:true});d.scrollIntoView({block:'center'})}}
input.addEventListener('input',show);input.addEventListener('focus',show);input.addEventListener('click',show);
clear.onclick=()=>{input.value='';input.focus();show()};
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea,[contenteditable]')){e.preventDefault();input.focus();show()}
 if(e.key==='Escape')close()
});
input.onkeydown=e=>{
 if(!['ArrowDown','ArrowUp','Enter'].includes(e.key))return;
 e.preventDefault();if(panel.hidden)show();let opts=panel.querySelectorAll('a');
 if(e.key==='Enter'){opts[Math.max(0,active)]?.click();return}
 active=(active+(e.key==='ArrowDown'?1:active===-1?0:-1)+opts.length)%opts.length;
 opts.forEach((a,i)=>a.setAttribute('aria-selected',i===active));
 input.setAttribute('aria-activedescendant',opts[active].id);opts[active].scrollIntoView({block:'nearest'})
};
for(const type of ['pointerdown','focusin'])document.addEventListener(type,e=>{if(!e.target.closest('.lookup'))close()});
addEventListener('hashchange',()=>open(location.hash));open(location.hash);
let feedback=$('#feedback');
$('#copyHelp').onclick=async()=>{let a=$('#address');try{await navigator.clipboard.writeText(a.textContent);feedback.textContent='Email address copied'}catch{let r=new Range();r.selectNodeContents(a);let s=getSelection();s.removeAllRanges();s.addRange(r);feedback.textContent='Copy the selected address.'}};
$('#albaHelp').onclick=()=>{const chat=document.getElementById('alba-launcher');if(chat){if(chat.getAttribute('aria-expanded')!=='true')chat.click();chat.focus()}else feedback.textContent='Alba is unavailable right now. Please email us.'}
})();
