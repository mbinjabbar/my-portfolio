const P = {
 code:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
 layout:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
 server:'<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
 rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
 message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/>',
 phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
 linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
 arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 close:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 up:'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'
};
const ic = (n, c = 'ic') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n].replace(/<(path|rect|circle|polyline|polygon|line)/g, '<$1 pathLength="1"')}</svg>`;

(() => {
 const $$ = s => [...document.querySelectorAll(s)], rm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
 [['about', 'About'], ['services', 'Services'], ['work', 'Portfolio'], ['process', 'Process'], ['why', 'Why work with me'], ['contact', 'Contact']].forEach(([id, t], i) => {
  const h = document.querySelector('#' + id + ' h2'); if (h) h.insertAdjacentHTML('beforebegin', `<p class="eyebrow"><span>0${i + 1}</span>${t}</p>`);
 });
 $$('.reach a').forEach((a, i) => { a.innerHTML = `<span class="ico">${ic(['mail', 'phone', 'linkedin'][i])}</span><span>${a.innerHTML}</span>`; });
 $$('a.btn[href="#contact"]').forEach(a => a.insertAdjacentHTML('beforeend', ic('arrow', 'arr')));
 const foot = document.querySelector('footer small');
 if (foot) foot.insertAdjacentHTML('beforebegin', `<div class="soc"><a href="mailto:muhammadbinjabbar25@gmail.com" aria-label="Email">${ic('mail')}</a><a href="tel:+923354636417" aria-label="Phone">${ic('phone')}</a><a href="https://www.linkedin.com/in/muhammad-bin-jabbar/" target="_blank" rel="noopener" aria-label="LinkedIn">${ic('linkedin')}</a></div>`);
 const up = document.createElement('button'); up.className = 'totop'; up.setAttribute('aria-label', 'Back to top'); up.innerHTML = ic('up');
 up.onclick = () => scrollTo({top: 0, behavior: 'smooth'}); document.body.appendChild(up);
 let lastY = scrollY, lock = 0; const hd = document.querySelector('header'), nv = document.getElementById('nav');
 document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) lock = Date.now(); });
 let t = false; addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(() => { up.classList.toggle('show', scrollY > 700); const d = scrollY - lastY; if (Math.abs(d) > 6) { hd.classList.toggle('hide', d > 0 && scrollY > 400 && Date.now() - lock > 1600 && !(nv && nv.classList.contains('open'))); lastY = scrollY; } const mc = document.querySelector('.mobcta'); if (mc) mc.classList.toggle('show', scrollY > 600); t = false; }); } }, {passive: true});
 addEventListener('load', () => $$('.stats b').forEach(b => {      // count-up numbers
  const m = /^(\d+)(\D*)$/.exec(b.textContent.trim()); if (!m || rm) return;
  const n = +m[1], t0 = performance.now(), run = now => { const p = Math.min(1, (now - t0) / 1400); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + m[2]; if (p < 1) requestAnimationFrame(run); };
  b.textContent = '0' + m[2]; requestAnimationFrame(run);
 }));
})();
(() => {                                                                    // pause the moving rows while they are off screen
 const m = document.querySelector('.marq'); if (!m || !('IntersectionObserver' in window)) return;
 new IntersectionObserver(es => m.classList.toggle('off', !es[0].isIntersecting)).observe(m);
})();
