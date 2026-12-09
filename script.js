document.getElementById('year').textContent=new Date().getFullYear();const menu=document.querySelector('.menu'),nav=document.querySelector('.nav nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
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

/* Lazy load 3D only when the visitor reaches its section */
const demo3d=document.getElementById('demo3d');
if(demo3d){if('IntersectionObserver' in window){const lazy3d=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){demo3d.src=demo3d.dataset.src;lazy3d.disconnect()}},{rootMargin:'250px'});lazy3d.observe(demo3d)}else{demo3d.src=demo3d.dataset.src}}
