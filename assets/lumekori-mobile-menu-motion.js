/* Lumekori · shared mobile navigation. Preserve page-specific links. */
(() => {
  'use strict';
  function init() {
    const toggle = document.getElementById('site-menu-toggle');
    const source = document.getElementById('mobile-site-menu');
    if (!toggle || !source || document.getElementById('lk-fly')) return;
    const es = document.documentElement.lang.startsWith('es');
    const label = (a,b) => es ? a : b;
    const mobile = matchMedia('(max-width:1140px)');
    const links = Array.from(source.querySelectorAll('a[href]'));
    // Games also keeps its project anchors and Studio link.
    const base = es ? '/es/' : '/';
    if (location.pathname === base+'games/') {
      for (const [route,name] of [['nao/','Killa'],['games/','Lumekori Games'],['support/',label('Soporte','Support')]]) {
        if (links.some(a=>a.pathname===base+route && !a.hash)) continue;
        const link=document.createElement('a');
        link.href=base+route;
        link.textContent=name;
        links.push(link);
      }
    }

    const header=toggle.closest('header'), root=document.documentElement;
    if(!links.length || !header)return;
    const style=document.createElement('style');
    style.textContent=`
#lk-fly,#lk-veil{display:none}
@media (max-width:1140px){
html.lk-mobile-ready #alba-widget-root{display:none!important}
html body *{-webkit-tap-highlight-color:transparent!important}
#lk-veil{display:block}
#lk-fly a{box-sizing:border-box;justify-content:flex-start;white-space:normal;font:inherit}
#site-menu-toggle i{display:block;flex:none}
#site-menu-toggle{flex-direction:column;gap:4px;width:44px;height:44px;padding:0;cursor:pointer;color:var(--tx)}
#site-menu-toggle i{width:17px;height:1.6px;background:currentColor;border-radius:2px;transition:transform .31s,opacity .2s}
.lkFlyOpen #site-menu-toggle i:first-child{transform:translateY(5.6px) rotate(45deg)}
.lkFlyOpen #site-menu-toggle i:nth-child(2){opacity:0;transform:scaleX(.1)}
.lkFlyOpen #site-menu-toggle i:last-child{transform:translateY(-5.6px) rotate(-45deg)}
body>header.lmk-site-header{z-index:1002!important}
#lk-veil{position:fixed;inset:0;background:#12203313;backdrop-filter:blur(1.5px);z-index:1000;opacity:0;pointer-events:none;transition:opacity .27s}
#lk-fly{position:fixed;z-index:1001;top:var(--lk-edge,70px);right:4vw;width:min(324px,92vw);max-height:calc(100dvh - var(--lk-edge,70px) - 14px - env(safe-area-inset-bottom,0px));overflow:auto;overscroll-behavior:contain;padding:10px 12px 12px;background:#fafbfd;color:#101825;box-sizing:border-box;border:1px solid #12203320;border-radius:23px;box-shadow:0 16px 46px #14263915;display:block;transform-origin:96% 0;transform:translateY(-8px) scale(.94);opacity:0;visibility:hidden;transition:transform .25s,opacity .18s,visibility 0s .26s;font:500 16px/1.25 'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-.025em}
.lkFlyOpen #lk-fly{opacity:1;visibility:visible;transform:none;transition:transform .39s cubic-bezier(.18,.8,.2,1),opacity .2s}
.lkFlyOpen #lk-veil{opacity:1;pointer-events:auto}
body>header.lmk-site-header{position:sticky!important;overflow:visible!important}
header #lk-fly{position:absolute;top:calc(100% + 6px);right:4vw;max-height:calc(100dvh - var(--lk-edge,76px) - 14px - env(safe-area-inset-bottom,0px));overscroll-behavior:contain}
#lk-veil{touch-action:none}
html.lkFlyOpen{overscroll-behavior:none}
#lk-fly a{display:flex;align-items:center;min-height:clamp(44px,6.25dvh,51px);padding:0 12px;text-decoration:none;color:inherit;border-radius:12px;position:relative;transition:background .18s,transform .18s}
#lk-fly a.lk-split{margin-top:13px}
#lk-fly a.lk-split:before{content:'';position:absolute;inset:-7px 12px auto;height:1px;background:currentColor;opacity:.12}
#lk-fly a:is(:hover,:focus-visible){background:#72869c15}
#lk-fly a:active{transform:scale(.975);background:#7692a923}
#lk-fly #lk-ask{border-radius:30px;background:#eaf0f4;gap:12px;font-weight:600;margin-top:10px;min-height:54px;padding:0 10px 0 13px}
#lk-ask svg{width:28px;height:32px}
#lk-ask span{margin-left:auto;background:#101825;color:white;border-radius:50%;width:34px;height:34px;display:grid;place-items:center;font:21px system-ui}
@media(prefers-reduced-motion:no-preference){#lk-ask .arms{transform-origin:20px 18px;animation:lkSway 3s ease-in-out infinite alternate}@keyframes lkSway{to{transform:skewX(10deg) scaleY(.91)}}}
html[data-theme=dark] #lk-fly{background:#121419;color:#f7f8fa;border-color:#ffffff26}html[data-theme=dark] #lk-fly #lk-ask{background:#242930}
@media(prefers-reduced-motion:reduce){#lk-fly,#lk-veil,#lk-fly a,#site-menu-toggle i{transition:none!important}}



#lk-fly{pointer-events:none}
.lkFlyOpen #lk-fly{pointer-events:auto}
@media(prefers-reduced-motion:no-preference){
 #lk-fly{transform:translateY(-5px) scale(.985);transition:opacity 115ms ease-out,transform 145ms ease-in,visibility 0s .145s}
 .lkFlyOpen #lk-fly{transform:none;transition:opacity 95ms ease-out,transform 230ms cubic-bezier(.18,.84,.25,1)}
 #lk-veil{transition:opacity 145ms ease-out}
 #site-menu-toggle i{transition:transform 205ms cubic-bezier(.22,.8,.25,1),opacity 100ms}
 #lk-fly a{opacity:.5;translate:0 -4px;transition:opacity 90ms,translate 120ms,transform 120ms,background-color 90ms}
 .lkFlyOpen #lk-fly a{opacity:1;translate:0 0;transition:opacity 130ms ease-out var(--lag,0ms),translate 175ms cubic-bezier(.2,.8,.25,1) var(--lag,0ms),transform 115ms ease-out,background-color 90ms}
 #lk-fly a:nth-child(n+4){--lag:18ms}
 #lk-fly a:nth-child(n+7){--lag:36ms}
 #lk-fly #lk-ask{--lag:52ms}
 #lk-fly a:active{transform:scale(.984);transition-delay:0ms;transition-duration:60ms}
 #lk-ask span{transition:transform 155ms ease-out}
 #lk-ask svg{transition:transform 180ms ease-out}
 #lk-ask:is(:active,:focus-visible) span{transform:translateX(2px)}
 #lk-ask:is(:active,:focus-visible) svg{transform:translateY(-2px) rotate(-6deg)}
 #lk-ask .arms{animation-play-state:paused}
 .lkFlyOpen #lk-ask .arms{animation-play-state:running}
 @media(hover:hover){
  #lk-ask:hover span{transform:translateX(2px)}
  #lk-ask:hover svg{transform:translateY(-2px) rotate(-6deg)}
 }
}



}
`;
    document.head.append(style);
    const nav=document.createElement('div'),veil=document.createElement('div');
    nav.id='lk-fly';veil.id='lk-veil';
    nav.setAttribute('role','navigation');
    nav.setAttribute('aria-label',label('Menú principal','Main menu'));
    nav.inert=true;
    const groups=[[],[],[]];
    for(const link of links){
      const i=link.hash?0:/\/(about|support|contact)\/?$/.test(link.pathname)?2:1;
      groups[i].push(link);
    }
    for(const group of groups)group.forEach((link,index)=>{
      const item=link.cloneNode(true);
      item.removeAttribute('id');
      if(!index && nav.childElementCount)item.classList.add('lk-split');
      if(!item.hash && item.pathname===location.pathname)item.setAttribute('aria-current','page');
      nav.append(item);
    });
    const alba=document.createElement('a');
    alba.id='lk-ask';
    alba.innerHTML='<svg viewBox="0 0 40 44" fill="currentColor" aria-hidden="true"><path d="M2 23C5 11 12 2 21 2C30 2 31 13 37 11Q40 11 36 15C25 24 12 16 2 23Z"/><g class="arms"><path d="M12 21Q3 32 13 36Q11 32 16 21ZM18 21C11 34 24 33 19 43C32 36 22 29 23 21ZM25 21Q30 28 28 35Q37 29 29 20Z"/><path d="M8 23Q2 29 3 33M31 19Q37 25 37 29" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/></g></svg>'+label('Hablar con Alba','Chat with Alba')+'<span aria-hidden="true">→</span>';
    function destination(){
      const dark=root.dataset.theme==='dark'||(!root.dataset.theme&&getComputedStyle(header).colorScheme==='dark');
      const path=/404\.html$/.test(location.pathname)||!location.pathname.endsWith('/')?base+'404.html':location.pathname;
      alba.href='https://alba.lumekori.dev/#lk-'+(dark?'dark':'light')+'-0-'+path;
    }
    destination();
    alba.addEventListener('click',destination);
    nav.append(alba);
    header.append(nav);
    document.body.append(veil);
    toggle.innerHTML='<i aria-hidden="true"></i>'.repeat(3);
    toggle.setAttribute('aria-controls',nav.id);
    let open=false;
    function position(){
      const bar=header.getBoundingClientRect(),button=toggle.getBoundingClientRect();
      nav.style.right=Math.max(0,bar.right-button.right)+'px';
      nav.style.setProperty('--lk-edge',Math.ceil(bar.bottom+6)+'px');
    }
    function set(value){
      open=value;
      if(open){position();destination();nav.scrollTop=0}
      nav.inert=!open;
      nav.setAttribute('aria-hidden',String(!open));
      root.classList.toggle('lkFlyOpen',open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?label('Cerrar menú','Close menu'):label('Abrir menú','Open menu'));
    }
    toggle.addEventListener('click',()=>set(!open));
    nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
    veil.addEventListener('click',()=>set(false));
    veil.addEventListener('wheel',e=>e.preventDefault(),{passive:false});
    document.addEventListener('keydown',e=>{if(open&&e.key==='Escape'){set(false);toggle.focus({preventScroll:true})}});
    document.addEventListener('focusin',e=>{if(open&&!nav.contains(e.target)&&e.target!==toggle)set(false)});
    function sync(){
      const active=mobile.matches && toggle.getClientRects().length>0;
      root.classList.toggle('lk-mobile-ready',active);
      if(open){if(active)position();else set(false)}
    }
    window.addEventListener('pagehide',()=>set(false));
    window.addEventListener('pageshow',sync);
    window.addEventListener('resize',sync,{passive:true});
    window.visualViewport?.addEventListener('resize',sync);
    sync();
    if(/^#lk-menu-[012]$/.test(location.hash)&&mobile.matches){
      history.replaceState(history.state,'',location.pathname+location.search);
      set(true);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
