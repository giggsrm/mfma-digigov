(function(){
  'use strict';
  document.documentElement.classList.add('js');
  const toggle=document.querySelector('[data-menu-toggle]');
  const navigation=document.querySelector('[data-navigation]');
  if(!toggle||!navigation)return;
  const setOpen=(open)=>{
    toggle.setAttribute('aria-expanded',String(open));
    toggle.classList.toggle('is-open',open);
    navigation.classList.toggle('is-open',open);
    document.body.classList.toggle('menu-open',open);
  };
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  navigation.addEventListener('click',(event)=>{if(event.target.closest('a'))setOpen(false)});
  document.addEventListener('keydown',(event)=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus()}});
  window.addEventListener('resize',()=>{if(window.innerWidth>992)setOpen(false)},{passive:true});
})();
