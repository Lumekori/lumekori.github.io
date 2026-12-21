/* Lumekori · shared mobile navigation. Preserve page-specific links. */
(() => {
  'use strict';
  function init() {
    const toggle = document.getElementById('site-menu-toggle');
    const source = document.getElementById('mobile-site-menu');
    if (!toggle || !source || document.getElementById('lk-sheet')) return;
    const es = document.documentElement.lang.startsWith('es');
    const label = (a,b) => es ? a : b;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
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
    const dialog = document.createElement('dialog');
    if (!links.length || !dialog.showModal) {
      toggle.addEventListener('click', () => {
        source.hidden = !source.hidden;
        toggle.setAttribute('aria-expanded', String(!source.hidden));
      });
      return;
    }
    const style = document.createElement('style');
    style.textContent = `
@media (max-width:1140px), (any-pointer:coarse){
  html,html body,html body *{-webkit-tap-highlight-color:rgba(0,0,0,0)!important}
}
@media(max-width:1140px){
  html.lk-mobile-ready #alba-widget-root{display:none!important}
}
html.lk-sheet-open,html.lk-sheet-open body{overflow:hidden!important}
#lk-sheet{
  --paper:#f9fafb;--ink:#101827;--dim:#556073;--rule:#dce0e5;--tone:#eef1f4;
  padding:0;border:0;margin:0;position:fixed;inset:0;width:100%;max-width:none;
  height:100%;height:100dvh;max-height:none;background:transparent;color:var(--ink);
  font:400 16px/1.4 system-ui,sans-serif;overflow:hidden;color-scheme:light;
}
html[data-theme=dark] #lk-sheet,html.lmk-games-page:not([data-theme=light]) #lk-sheet{
  --paper:#10151d;--ink:#f7f9ff;--rule:#313844;--dim:#a7b0c1;--tone:#1c2430;color-scheme:dark
}
#lk-sheet::backdrop{background:rgb(16 22 34 / 23%);backdrop-filter:blur(4px)}
#lk-sheet.lk-return::backdrop{background:transparent;backdrop-filter:none}
#lk-sheet .ask[aria-busy=true]{opacity:.6}
#lk-sheet[open]{display:flex;flex-direction:column;justify-content:space-between;align-items:center}
#lk-sheet *{box-sizing:border-box}
#lk-sheet [hidden]{display:none!important}
#lk-sheet :is(button,a){display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;background:none;border:0;border-radius:0;font:inherit;color:inherit;text-decoration:none;text-align:left;width:100%;padding:0;margin:0}
#lk-sheet :is(button,a):focus-visible{outline:2px solid currentColor;outline-offset:-3px}
#lk-sheet :is(button,a),#lk-sheet :is(button,a) *{
  -webkit-tap-highlight-color:transparent!important;
  -webkit-user-select:none;user-select:none;
}
#lk-sheet :is(button,a) svg{pointer-events:none}
#lk-sheet :is(button,a):active{opacity:.82}
#lk-sheet button.fold:active,#lk-sheet .links a:active{color:var(--ink);background-color:transparent}
@media(prefers-reduced-motion:no-preference){
  #lk-sheet :is(button,a){transition:opacity .16s ease,scale .22s ease}
  #lk-sheet :is(button,a):active{scale:.982}
}
#lk-sheet svg{flex:none;width:19px;height:19px}
#lk-sheet .exit{align-self:flex-end;border-radius:50%;background:var(--paper);margin:calc(10px + env(safe-area-inset-top,0px)) 16px 12px;width:44px;height:44px;flex:none;justify-content:center}
#lk-sheet nav{position:static;display:block;min-height:0;overflow-y:auto;overscroll-behavior:contain;width:min(100%,540px);background:var(--paper);border-radius:26px 26px 0 0;padding:0 20px max(24px,env(safe-area-inset-bottom));color:var(--ink)}
#lk-sheet .grip{height:30px;justify-content:center;touch-action:none}
#lk-sheet .grip:before{content:'';width:38px;height:4px;background:var(--rule);border-radius:5px}
#lk-sheet .fold{border-top:1px solid var(--rule);min-height:60px;font-size:21px;letter-spacing:-.04em;font-weight:550}
#lk-sheet .fold[aria-expanded=true] svg{transform:rotate(180deg)}
#lk-sheet .lk-track{display:grid;grid-template-rows:0fr;opacity:0;pointer-events:none}
#lk-sheet .lk-track[aria-hidden=false]{grid-template-rows:1fr;opacity:1;pointer-events:auto}
#lk-sheet .links{min-height:0;overflow:hidden}
#lk-sheet .links a:last-child{margin-bottom:12px}
@media(prefers-reduced-motion:no-preference){
 #lk-sheet .lk-track{transition:grid-template-rows 390ms cubic-bezier(.32,0,.16,1),opacity 155ms ease-out}
 #lk-sheet .lk-track[aria-hidden=false]{transition-delay:0ms,80ms;transition-duration:390ms,230ms}
}
#lk-sheet .links a{min-height:44px;font-size:17px;font-weight:500;color:var(--dim);letter-spacing:-.025em}
#lk-sheet .links a[aria-current]{text-decoration:underline;text-underline-offset:5px}
#lk-sheet .links svg{width:16px}
html #lk-sheet a.ask{opacity:1;color:var(--ink);margin-top:16px;border-radius:40px;background:var(--tone);padding:9px 14px;font-size:16px;letter-spacing:-.035em;font-weight:500;gap:15px}
#lk-sheet .ask svg:first-child{color:var(--ink);opacity:1;width:33px;height:37px}
#lk-sheet .ask svg:last-child{margin-left:auto;background:var(--ink);color:var(--paper);padding:7px;border-radius:50%;width:34px;height:34px}
@media(prefers-reduced-motion:no-preference){
  #lk-sheet[open]::backdrop{animation:lkAppear .24s ease-out}
  #lk-sheet .links{padding-bottom:0}
  #lk-sheet .links a:last-child{margin-bottom:12px}
  #lk-sheet .fold svg{transition:transform .34s cubic-bezier(.22,.7,.24,1)}
  #lk-sheet .ask svg:first-child{animation:lkFloat 4s ease-in-out infinite}
  #lk-sheet .ask .arms{transform-origin:20px 18px;animation:lkDrift 3.6s ease-in-out infinite}
}

@keyframes lkAppear{from{opacity:0}}
@keyframes lkFloat{50%{transform:translateY(-1.5px) rotate(-4deg)}}
@keyframes lkDrift{50%{transform:skewX(9deg) scaleY(.93)}}
`;
    document.head.append(style);
    dialog.id = 'lk-sheet';
    const title = label('Menú','Menu');
    dialog.setAttribute('aria-label', title);
    const closeText = label('Cerrar menú','Close menu');
    const icon = d => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
    const arrow = icon('M5 12h14m-6-6 6 6-6 6');
    dialog.innerHTML = '<button type="button" class="exit" autofocus>'+icon('M6 6l12 12M6 18L18 6')+'</button><nav><button type="button" class="grip"></button></nav>';
    const nav = dialog.querySelector('nav');
    nav.setAttribute('aria-label', title);
    const grip = nav.querySelector('.grip');
    const folds = [];
    const groups = [label('Explorar','Explore'),label('Productos y juegos','Products and games'),'Lumekori'];
    let entrance;
    function expand(index) {
      folds.forEach((button,i)=>{
        const open=i===index;
        button.setAttribute('aria-expanded',String(open));
        const list=button.nextElementSibling;
        list.inert=!open;
        list.setAttribute('aria-hidden',String(!open));
      });
    }
    groups.forEach((name,index) => {
      const list = document.createElement('div');
      list.id = 'lk-links-'+index;
      list.className = 'links';
      for (const link of links) {
        const group = link.hash ? 0 : /\/(about|support|contact)\/?$/.test(link.pathname) ? 2 : 1;
        if (group !== index) continue;
        const item = link.cloneNode(true);
        item.removeAttribute('id');
        item.insertAdjacentHTML('beforeend',arrow);
        if (!link.hash && location.pathname===link.pathname) item.setAttribute('aria-current','page');
        list.append(item);
      }
      if (!list.childElementCount) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'fold';
      button.setAttribute('aria-controls',list.id);
      button.innerHTML = name + icon('M6 9l6 6 6-6');
      button.onclick = () => expand(button.getAttribute('aria-expanded')!=='true' ? folds.indexOf(button) : -1);
      folds.push(button);
      const track=document.createElement('div');
      track.className='lk-track';
      track.append(list);
      nav.append(button,track);
    });
    expand(0);
    // A normal link opens the live service. No embedded chat or session handoff.
    const alba = document.createElement('a');
    alba.href = 'https://alba.lumekori.dev/';
    alba.className = 'ask';
    alba.innerHTML = '<svg viewBox="0 0 40 44" fill="currentColor" aria-hidden="true"><path d="M2 23C5 11 12 2 21 2C30 2 31 13 37 11Q40 11 36 15C25 24 12 16 2 23Z"/><g class="arms"><path d="M12 21Q3 32 13 36Q11 32 16 21ZM18 21C11 34 24 33 19 43C32 36 22 29 23 21ZM25 21Q30 28 28 35Q37 29 29 20Z"/><path d="M8 23Q2 29 3 33M31 19Q37 25 37 29" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/></g></svg>'+label('Hablar con Alba','Chat with Alba')+arrow;
    function setDestination(){
      const group=Math.max(0,folds.findIndex(b=>b.getAttribute('aria-expanded')==='true'));
      const theme=getComputedStyle(dialog).colorScheme==='dark'?'dark':'light';
      alba.href='https://alba.lumekori.dev/#lk-'+theme+'-'+group+'-'+location.pathname;
    }
    let frame=null, timer, ready=false, leaving=false, opening;
    const exit=dialog.querySelector('.exit');
    function fitFrame(){
      if(!frame)return;
      const v=window.visualViewport;
      frame.style.height=(v && v.scale===1?v.height:innerHeight)+'px';
      frame.style.top=(v && v.scale===1?v.offsetTop:0)+'px';
    }
    function clearFrame(){
      clearTimeout(timer);
      frame?.remove();
      frame=null;
      ready=leaving=false;
      nav.inert=exit.inert=false;
      alba.removeAttribute('aria-busy');
    }
    function returnToPage(menu,fromHistory=false){
      if(!frame || leaving)return;
      leaving=true;
      if(!fromHistory && history.state?.lkAlbaSheet)history.back();
      const done=()=>{
        clearFrame();
        if(menu)alba.focus({preventScroll:true});
        else finish();
      };
      if(!ready || reduced.matches || !frame.animate)return done();
      const clip=getComputedStyle(frame).clipPath;
      opening?.cancel();
      if(!menu){
        nav.style.visibility='hidden';
        exit.style.visibility='hidden';
        dialog.classList.add('lk-return');
      }
      frame.animate([{clipPath:clip==='none'?'inset(0 round 0px)':clip,opacity:1},
        {clipPath:menu?'inset(90% 5% 2% round 32px)':'inset(5% 3% 0 round 26px)',opacity:0}],
        {duration:menu?395:285,easing:'cubic-bezier(.38,0,.2,1)',fill:'forwards'}).finished.then(done,()=>{});
    }
    window.addEventListener('popstate',()=>{if(frame&&!history.state?.lkAlbaSheet)returnToPage(true,true)});
    window.visualViewport?.addEventListener('resize',fitFrame);
    window.visualViewport?.addEventListener('scroll',fitFrame);
    window.addEventListener('message',e=>{
      if(!frame || e.source!==frame.contentWindow || e.origin!=='https://alba.lumekori.dev' || e.data?.type!=='lumekori-alba-v1')return;
      const action=e.data.action;
      if(action==='ready'&&!ready){
        clearTimeout(timer);
        ready=true;
        alba.removeAttribute('aria-busy');
        nav.inert=exit.inert=true;
        history.pushState({...history.state,lkAlbaSheet:true},'',location.href);
        frame.style.visibility='visible';
        fitFrame();
        if(frame.animate&&!reduced.matches)opening=frame.animate([
          {clipPath:'inset(90% 5% 2% round 32px)'},{clipPath:'inset(0 round 0px)'}
        ],{duration:585,easing:'cubic-bezier(.2,.8,.22,1)'});
        frame.focus({preventScroll:true});
      }else if(ready && (action==='menu'||action==='close'))returnToPage(action==='menu');
    });
    alba.addEventListener('click',e=>{
      setDestination();
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!mobile.matches||location.origin!=='https://lumekori.dev')return;
      e.preventDefault();
      if(frame)return;
      const url=new URL(alba.href);
      url.search='?sheet=1';
      frame=document.createElement('iframe');
      frame.title='Alba';
      frame.referrerPolicy='origin';
      frame.style.cssText='position:absolute;left:0;width:100%;border:0;visibility:hidden;z-index:5;background:#f9fafb';
      frame.src=url.href;
      fitFrame();
      alba.setAttribute('aria-busy','true');
      dialog.append(frame);
      timer=setTimeout(()=>{clearFrame();location.assign(alba.href)},7000);
    });
    nav.append(alba);
    document.body.append(dialog);
    let closing = null, start = null;
    function finish() {
      clearFrame();
      nav.style.visibility=exit.style.visibility='';
      dialog.classList.remove('lk-return');
      entrance?.cancel();
      if (closing) closing.cancel();
      closing = null;
      start = null;
      nav.style.transform = '';
      document.documentElement.classList.remove('lk-sheet-open');
      toggle.setAttribute('aria-expanded','false');
      if (dialog.open) dialog.close();
    }
    function dismiss() {
      if(frame)return returnToPage(true);
      if (closing || !dialog.open) return;
      if (reduced.matches || !nav.animate) return finish();
      const transform=getComputedStyle(nav).transform;
      entrance?.cancel();
      closing = nav.animate([{transform},{transform:'translateY(100%)'}],
        {duration:260,fill:'forwards',easing:'cubic-bezier(.4,0,.8,.3)'});
      closing.onfinish = finish;
    }
    for (const button of [grip,dialog.querySelector('.exit')]) {
      button.setAttribute('aria-label', closeText);
      button.onclick = dismiss;
    }
    grip.onpointerdown = e => {start=e.clientY; grip.setPointerCapture(e.pointerId)};
    grip.onpointermove = e => {
      if (start!==null && !reduced.matches) nav.style.transform='translateY('+Math.max(0,e.clientY-start)+'px)';
    };
    grip.onpointerup = e => {
      if (start!==null && e.clientY-start>60) dismiss();
      else nav.style.transform='';
      start=null;
    };
    grip.onpointercancel = () => {start=null; nav.style.transform=''};
    dialog.addEventListener('click', e => {
      if (e.target===dialog) dismiss();
      if (!e.defaultPrevented && e.target.closest('a')) finish();
    });
    dialog.addEventListener('cancel', e => {e.preventDefault();dismiss()});
    toggle.setAttribute('aria-controls',dialog.id);
    toggle.setAttribute('aria-haspopup','dialog');
    toggle.addEventListener('click', () => {
      if (dialog.open) return dismiss();
      dialog.showModal();
      if (nav.animate && !reduced.matches) {
        entrance=nav.animate([{transform:'translateY(100%)'},{transform:'translateY(0)'}],
          {duration:460,easing:'cubic-bezier(.18,.82,.2,1)'});
        alba.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],
          {duration:280,delay:155,easing:'ease-out',fill:'backwards'});
      }
      setDestination();
      nav.scrollTop=0;
      toggle.setAttribute('aria-expanded','true');
      document.documentElement.classList.add('lk-sheet-open');
    });
    function sync() {
      const active = mobile.matches && toggle.getClientRects().length>0;
      document.documentElement.classList.toggle('lk-mobile-ready',active);
      if (!active && dialog.open) finish(); else fitFrame();
    }
    window.addEventListener('pagehide',finish);
    window.addEventListener('pageshow',sync);
    window.addEventListener('resize',sync,{passive:true});
    sync();
    const returnMenu=/^#lk-menu-([012])$/.exec(location.hash);
    if(returnMenu && mobile.matches){
      history.replaceState(history.state,'',location.pathname+location.search);
      expand(Number(returnMenu[1]));
      toggle.click();
    }
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
