(() => {
 const root = document.documentElement, $ = s => document.querySelector(s);
 const mm = q => window.matchMedia ? matchMedia(q).matches : false, rm = mm('(prefers-reduced-motion:reduce)');
 const bl = document.createElement('div'); bl.className = 'blobs'; bl.setAttribute('aria-hidden', 'true'); bl.innerHTML = '<i></i><i></i><i></i>'; document.body.prepend(bl);
 document.addEventListener('visibilitychange', () => root.classList.toggle('tabhidden', document.hidden));   // pause animations in background tabs
 const box = document.getElementById('case'), host = () => (box && box.open ? box : document.body);
 const FLD = 'input,textarea';
 const burst = (x, y, n) => {                                                  // click / tap effect: ring + sparks
  if (rm) return;
  const r = document.createElement('div'); r.className = 'rip'; r.style.left = x + 'px'; r.style.top = y + 'px'; host().appendChild(r); setTimeout(() => r.remove(), 650);
  for (let i = 0; i < n; i++) { const s = document.createElement('span'); s.className = 'sp'; s.style.cssText = `left:${x}px;top:${y}px;--a:${i * (360 / n) + Math.random() * 20}deg`; host().appendChild(s); setTimeout(() => s.remove(), 650); }
 };
 if (!mm('(hover:hover) and (pointer:fine)')) {                                // touch devices: native behaviour plus a light tap effect
  addEventListener('pointerdown', e => { if (!e.target.closest(FLD)) burst(e.clientX, e.clientY, 6); }, {passive: true});
  return;
 }
 root.classList.add('cc');
 const mk = c => { const e = document.createElement('div'); e.className = 'cur ' + c; e.innerHTML = '<i></i>'; document.body.appendChild(e); return e; };
 const dot = mk('dot'), ring = mk('ring'), stage = $('.stage'), glow = document.createElement('div');
 glow.className = 'hglow'; document.body.appendChild(glow);
 const IA = 'a,button,select,summary,[data-case],[data-go],label[for]', TX = 'h1,h2,h3,h4,p,li,small,.lead,.label,.num';
 let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, dx = x, dy = y, T = null, lastT = null, S = {}, shown = false, moved = false, pxv = 0, pyv = 0, awake = false, calm = 0, touch = false, rw = 0, rh = 0;
 const cache = new Map(), rect = el => { let r = cache.get(el); if (!r) { r = el.getBoundingClientRect(); cache.set(el, r); } return r; };
 const set = (el, k, v) => el.style.setProperty(k, v);
 const wake = () => { calm = 0; if (!awake) { awake = true; requestAnimationFrame(loop); } };

 // Events only record the pointer. Reads and writes happen once per frame, and positions are re-measured every frame so nothing goes stale.
 addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') { if (!touch) { touch = true; root.classList.add('c-touch'); } return; }
  if (touch) { touch = false; root.classList.remove('c-touch'); }
  x = e.clientX; y = e.clientY; T = e.target; moved = true;
  if (!shown) { shown = true; rx = dx = x; ry = dy = y; root.classList.add('cc-on'); }
  wake();
 }, {passive: true});
 addEventListener('scroll', () => { moved = true; wake(); }, {passive: true, capture: true});   // capture also catches the popup's own scrolling
 addEventListener('resize', wake, {passive: true});

 const classify = t => {
  if (!t || !t.closest) { S = {}; return; }
  const fld = t.closest(FLD), hov = !fld && t.closest(IA), txt = !fld && !hov && t.closest(TX), snap = fld ? null : t.closest('.btn,.reach a,#menu,.wb'), btn = t.closest('.btn'), fr = t.closest('.pwrap');
  if (S.btn && S.btn !== btn) { set(S.btn, '--bx', '0px'); set(S.btn, '--by', '0px'); }
  if (S.fr && S.fr !== fr) ['--rx', '--ry', '--ix', '--iy'].forEach(k => S.fr.style.removeProperty(k));
  S = {fld, hov, txt, snap, btn, fr, sp: t.closest('.item,.project .frame'), em: t.closest('h1 em'), hero: t.closest('.hero')};
  glow.classList.toggle('on', !!S.hero);
  root.classList.toggle('c-fld', !!fld); root.classList.toggle('c-hov', !!hov); root.classList.toggle('c-txt', !!txt); root.classList.toggle('c-snap', !!snap);
 };
 const fx = () => {
  if (S.sp) { const r = rect(S.sp); set(S.sp, '--mx', x - r.left + 'px'); set(S.sp, '--my', y - r.top + 'px'); }
  if (S.em) { const r = rect(S.em); set(S.em, '--tx', x - r.left + 'px'); set(S.em, '--ty', y - r.top + 'px'); }
  if (S.btn) { const r = rect(S.btn); set(S.btn, '--px', x - r.left + 'px'); set(S.btn, '--py', y - r.top + 'px'); if (!rm) { set(S.btn, '--bx', (x - r.left - r.width / 2) * .22 + 'px'); set(S.btn, '--by', (y - r.top - r.height / 2) * .35 + 'px'); } }
  glow.style.transform = `translate3d(${x - 260}px,${y - 260}px,0)`;
  if (S.fr) { const r = rect(S.fr.firstElementChild), px = (x - r.left) / r.width - .5, py = (y - r.top) / r.height - .5; set(S.fr, '--ry', px * 10 + 'deg'); set(S.fr, '--rx', -py * 8 + 'deg'); set(S.fr, '--ix', px * -14 + 'px'); set(S.fr, '--iy', py * -14 + 'px'); }
 };
 function loop() {
  cache.clear();                                                               // fresh measurements every frame
  if (T !== lastT) { lastT = T; classify(T); }
  let tx = x, ty = y;
  if (S.snap && S.snap.isConnected) {
   const r = rect(S.snap), cx = r.left + r.width / 2, cy = r.top + r.height / 2; tx = cx + (x - cx) * .22; ty = cy + (y - cy) * .22;
   if (Math.abs(r.width - rw) > .5 || Math.abs(r.height - rh) > .5) { rw = r.width; rh = r.height; set(ring, '--rw', rw + 16 + 'px'); set(ring, '--rh', rh + 16 + 'px'); }
  }
  const k = rm ? 1 : .16;
  rx += (tx - rx) * k; ry += (ty - ry) * k; dx += (x - dx) * (rm ? 1 : .5); dy += (y - dy) * (rm ? 1 : .5);
  dot.style.transform = `translate3d(${dx}px,${dy}px,0)`; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
  if (moved) { moved = false; fx(); }
  let par = 0;
  if (!rm) {
   const gx = x / innerWidth - .5, gy = y / innerHeight - .5; par = Math.abs(gx - pxv) + Math.abs(gy - pyv);
   if (par > .0008) { pxv += (gx - pxv) * .06; pyv += (gy - pyv) * .06; bl.style.translate = `${pxv * 50}px ${pyv * 36}px`; if (stage) stage.style.translate = `${pxv * -16}px ${pyv * -12}px`; }
  }
  const still = Math.abs(tx - rx) + Math.abs(ty - ry) + Math.abs(x - dx) + Math.abs(y - dy) < .3 && par < .0008;
  calm = still ? calm + 1 : 0;
  if (calm > 45) { awake = false; return; }                                    // sleeps when idle, wakes on the next movement
  requestAnimationFrame(loop);
 }
 addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { touch = true; root.classList.add('c-touch'); } root.classList.add('c-down'); if (!e.target.closest(FLD)) burst(e.clientX, e.clientY, 8); wake(); });
 addEventListener('pointerup', () => root.classList.remove('c-down'));
 document.addEventListener('mouseleave', () => { root.classList.remove('cc-on', 'c-snap'); S.snap = null; });
 document.addEventListener('mouseenter', () => { if (shown) root.classList.add('cc-on'); wake(); });
 if (box) new MutationObserver(() => { root.classList.toggle('dlg', box.open); (box.open ? box : document.body).append(dot, ring); wake(); }).observe(box, {attributes: true, attributeFilter: ['open']});
})();
