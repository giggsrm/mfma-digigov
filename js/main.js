(function(){
  'use strict';
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header=document.querySelector('[data-site-header]');
  const anchorLinks=document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link)=>link.addEventListener('click',(event)=>{
    const id=link.getAttribute('href');
    if(!id||id==='#')return;
    const target=document.querySelector(id);
    if(!target)return;
    event.preventDefault();
    const offset=header?header.offsetHeight:0;
    const top=target.getBoundingClientRect().top+window.scrollY-offset;
    window.scrollTo({top,behavior:reduceMotion?'auto':'smooth'});
    if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
  }));
  const items=document.querySelectorAll('[data-reveal]');
  if(reduceMotion||!('IntersectionObserver'in window)){items.forEach((item)=>item.classList.add('is-visible'));return}
  const observer=new IntersectionObserver((entries)=>entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -30px'});
  items.forEach((item)=>observer.observe(item));
})();
