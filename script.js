document.getElementById('year').textContent=new Date().getFullYear();const menu=document.querySelector('.menu'),nav=document.querySelector('.nav nav');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}
menu.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!e.target.closest('.nav'))closeMenu()});
/* IntersectionObserver: anima ao entrar e reseta ao sair */
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
const sections=document.querySelectorAll('.reveal');
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>entry.target.classList.toggle('is-visible',entry.isIntersecting))},{threshold:0.12,rootMargin:'0px 0px -24px 0px'});
sections.forEach(section=>observer.observe(section));
document.documentElement.classList.add('js-reveal');
}

/* Revelação por elemento: entrada e saída com replay */
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
const selectors=['.section-head > *','.feature','.split > div > *','.steps > div','#faq > .kicker','#faq > h2','.faq > details','.cta-panel > *'];
const targets=[...document.querySelectorAll(selectors.join(','))];
targets.forEach((el,i)=>{el.classList.add('reveal-item');el.style.setProperty('--reveal-delay',((i%3)*90)+'ms')});
const itemObserver=new IntersectionObserver(entries=>{for(const entry of entries){entry.target.classList.toggle('is-visible',entry.isIntersecting)}},{threshold:0.08,rootMargin:'0px 0px -15px 0px'});
targets.forEach(el=>itemObserver.observe(el));
}

/* O iframe 3D carrega diretamente; o navegador administra sua exibição. */