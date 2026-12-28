(() => {
 const mm = q => window.matchMedia && matchMedia(q).matches, rm = mm('(prefers-reduced-motion:reduce)'), fine = mm('(hover:hover) and (pointer:fine)');
 const ptr = {x: -999, y: -999}, webs = [];
 addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; }, {passive: true});
 addEventListener('pointerdown', e => webs.forEach(w => w.click(e.clientX, e.clientY)));
 ['.hero', '#why', '#contact'].forEach(s => { const el = document.querySelector(s); if (el) webs.push(make(el)); });

 function make(sec) {
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  cv.className = 'web'; cv.setAttribute('aria-hidden', 'true'); sec.classList.add('hasweb'); sec.prepend(cv);
  let W = 0, H = 0, pts = [], rings = [], flash = 0, run = false;
  const size = () => {
   const r = sec.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
   if (!r.width || !r.height) return;
   W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
   const n = Math.round(Math.min(W < 700 ? 26 : 70, W * H / 15000));
   pts = Array.from({length: n}, () => ({x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4, r: 1 + Math.random() * 1.5}));
   if (rm) draw(-999, -999);
  };
  const draw = (mx, my) => {
   ctx.clearRect(0, 0, W, H);
   const L = 125, C = 190, fl = 1 + flash;
   for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (!rm) {
     p.x += p.vx; p.y += p.vy; p.vx *= .992; p.vy *= .992;
     if (Math.abs(p.vx) + Math.abs(p.vy) < .12) { p.vx += (Math.random() - .5) * .06; p.vy += (Math.random() - .5) * .06; }
     if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
     const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy);
     if (d < C && d > 40) { p.vx += dx / d * .012; p.vy += dy / d * .012; }    // threads are gently pulled toward the cursor
    }
    for (let j = i + 1; j < pts.length; j++) {
     const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
     if (d < L) { ctx.strokeStyle = `rgba(255,140,100,${(1 - d / L) * .26 * fl})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
    }
    const dm = Math.hypot(p.x - mx, p.y - my);
    if (dm < C) { ctx.strokeStyle = `rgba(255,173,131,${(1 - dm / C) * .7})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,170,130,.75)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
   }
   if (mx > -900) { const g = ctx.createRadialGradient(mx, my, 0, mx, my, 46); g.addColorStop(0, 'rgba(255,120,79,.35)'); g.addColorStop(1, 'rgba(255,120,79,0)'); ctx.fillStyle = g; ctx.fillRect(mx - 46, my - 46, 92, 92); }
   rings = rings.filter(o => (o.t += 1) < 50);
   rings.forEach(o => { ctx.strokeStyle = `rgba(255,150,110,${(1 - o.t / 50) * .8})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(o.x, o.y, o.t * 5, 0, 6.283); ctx.stroke(); });
   flash *= .93;
  };
  const loop = () => {
   if (!run) return;
   const r = sec.getBoundingClientRect(), mx = ptr.x - r.left, my = ptr.y - r.top, inside = fine && mx > 0 && my > 0 && mx < W && my < H;
   draw(inside ? mx : -999, inside ? my : -999); requestAnimationFrame(loop);
  };
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(sec); else addEventListener('resize', size);
  size();
  if (!rm && 'IntersectionObserver' in window) new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !run) { run = true; loop(); } else if (!v) run = false; }).observe(sec);
  return {click(x, y) {                                              // click: shockwave pushes the web outward and lights it up
   if (rm) return; const r = sec.getBoundingClientRect(), cx = x - r.left, cy = y - r.top;
   if (cx < 0 || cy < 0 || cx > W || cy > H) return;
   rings.push({x: cx, y: cy, t: 0}); flash = 1.2;
   pts.forEach(p => { const dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy) || 1; if (d < 240) { const f = (1 - d / 240) * 5; p.vx += dx / d * f; p.vy += dy / d * f; } });
  }};
 }
})();
