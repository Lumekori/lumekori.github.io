
(()=>{const template=document.getElementById('lost-es');
if(location.pathname.startsWith('/es/')){
 document.documentElement.lang='es';
 document.title='Página no encontrada | Lumekori';
 const page=document.getElementById('lost');
 page.querySelector('h1').textContent='Página no encontrada';
 page.querySelector('p').textContent='La página que solicitaste no existe.';
 const home=page.querySelector('a');home.href='/es/';home.lastChild.textContent='Ir al inicio';
 for(const sel of ['header.lmk-site-header','#mobile-site-menu','.lk-site-end']){
  const current=document.querySelector(sel),localized=template.content.querySelector(sel);
  if(current&&localized)current.replaceWith(localized);
 }
}
template.remove()})();
