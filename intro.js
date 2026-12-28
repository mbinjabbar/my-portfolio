(() => {
 const root = document.documentElement, el = document.getElementById('intro');
 if (!el) { root.classList.remove('intro-on'); return; }
 if (!root.classList.contains('intro-on')) { el.remove(); return; }       // reduced motion: skip the intro
 const typed = document.getElementById('typed'), pct = document.getElementById('pct'), text = 'Muhammad Bin Jabbar';
 let done = false, i = 0;
 scrollTo(0, 0);
 setTimeout(() => { const t = setInterval(() => { typed.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(t); }, 48); }, 650);
 const t0 = performance.now(), D = 2500;
 (function tick(now) {
  if (done) return;
  const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 2.2);
  pct.textContent = Math.round(e * 100) + '%';
  if (p < 1) requestAnimationFrame(tick); else setTimeout(finish, 350);
 })(t0);
 function finish() {
  if (done) return; done = true;
  el.classList.add('out');                                                // curtain lifts away
  setTimeout(() => { root.classList.remove('intro-on'); scrollTo(0, 0); }, 380);   // hero animates in as the curtain clears
  setTimeout(() => el.remove(), 1100);
 }
 el.addEventListener('click', finish);
 addEventListener('keydown', e => { if (['Enter', ' ', 'Escape'].includes(e.key)) finish(); });
})();
