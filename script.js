const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const list = a => a.map(x => `<li>${x}</li>`).join('');

const IMG = {EstateFlow: 'estate', RouteDesk: 'route', FlowPilot: 'flow', ClientSphere: 'client'};
const FBAR = n => `<div class="fbar"><button class="wb r" data-wb="r" aria-label="Close preview"></button><button class="wb y" data-wb="y" aria-label="Minimize preview"></button><button class="wb g" data-wb="g" aria-label="Open full view"></button><em>${ic('shield', 'ic lk')} ${n} · Dashboard</em></div>`;
const ui = p => `<div class="frame">${FBAR(p.name)}<div class="fbody"><img src="images/${IMG[p.name]}-960.webp" srcset="images/${IMG[p.name]}-960.webp 960w, images/${IMG[p.name]}-1920.webp 1920w" sizes="(max-width:900px) 92vw, 640px" width="1920" height="1080" alt="${p.name} dashboard" loading="lazy" decoding="async"></div></div>`;

const projects = [
 {name:'EstateFlow', cat:'Property management platform', color:'#7fc8a9',
  desc:'Brings property operations, tenant communication and maintenance into one place.',
  problem:'Requests arrive by phone, chat and email, so follow-ups get lost and owners lack a clear view.',
  solution:'One record per property, with tenants, requests and performance connected to it.',
  features:['Property overview','Tenant management','Maintenance requests','Status tracking','Performance overview','Role-based admin'],
  approach:'Model properties, units, tenants and requests; restrict access by role; log every status change.',
  menu:['Properties','Tenants','Requests'], kpis:[['24','Properties'],['91%','Occupied'],['7','Open jobs']], bars:[50,62,58,74,80,91],
  rows:[['Unit 4B: leaking tap','Assigned'],['Oak House: heating','In progress']]},
 {name:'RouteDesk', cat:'Logistics management software', color:'#6fb7ff',
  desc:'Organises shipments, dispatch and delivery status for transport teams.',
  problem:'Dispatchers juggle spreadsheets and calls to find out where each delivery stands.',
  solution:'A live shipment board with a detail page and history for every delivery.',
  features:['Shipment overview','Delivery tracking','Dispatch management','Customer records','Operational analytics','Shipment detail pages'],
  approach:'Define shipment states and allowed transitions, index by status and date, and keep an event timeline.',
  menu:['Shipments','Dispatch','Customers'], kpis:[['38','In transit'],['12','Due today'],['2','Delayed']], bars:[70,45,85,60,92,55],
  rows:[['RD-1042 Leeds','On route'],['RD-1043 Bristol','Loading']]},
 {name:'FlowPilot', cat:'Business workflow automation', color:'#c3a6ff',
  desc:'Simplifies repetitive processes and internal approvals.',
  problem:'Approvals sit in inboxes and nobody knows who needs to act next.',
  solution:'Reusable workflows with clear stages, owners and an audit trail.',
  features:['Workflow creation','Task assignments','Approvals','Activity logs','Team management','Workflow analytics'],
  approach:'Store workflows as ordered stages, check permissions at each step and record every action.',
  menu:['Workflows','Tasks','Team'], kpis:[['9','Workflows'],['14','Pending'],['31','Done']], bars:[35,48,66,52,78,84],
  rows:[['Purchase request','Manager review'],['New starter setup','IT tasks']]},
 {name:'ClientSphere', cat:'Client portal and CRM', color:'#ff9d76',
  desc:'Keeps project progress, documents and service requests together for clients.',
  problem:'Clients chase updates and files across long email threads.',
  solution:'A secure portal where each client sees only their own projects and next steps.',
  features:['Customer login','Client dashboard','Progress tracking','Documents','Service requests','Notifications and history'],
  approach:'Separate data by client account, protect file access and notify on meaningful changes.',
  menu:['Projects','Files','Requests'], kpis:[['3','Projects'],['68%','Progress'],['4','New files']], bars:[20,32,41,50,59,68],
  rows:[['Website proposal.pdf','Shared'],['Homepage feedback','Awaiting you']]}
];

const D = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
const chip = ([n, f, inv]) => `<img class="${inv ? 'inv' : ''}" src="${f.startsWith('si:') ? 'https://cdn.simpleicons.org/' + f.slice(3) : D + f + '.svg'}" alt="" width="22" height="22" loading="lazy" onerror="this.remove()">${n}`;
const core = [['Laravel','laravel/laravel-original'],['PHP','php/php-original'],['JavaScript','javascript/javascript-original'],['React','react/react-original'],['Next.js','nextjs/nextjs-original',1],['Node.js','nodejs/nodejs-original'],['Express','express/express-original',1],['Python','python/python-original'],['Django','django/django-plain',1],['MySQL','mysql/mysql-original'],['PostgreSQL','postgresql/postgresql-original'],['MongoDB','mongodb/mongodb-original']];
const more = [['TypeScript','typescript/typescript-original'],['Tailwind CSS','tailwindcss/tailwindcss-original'],['HTML5','html5/html5-original'],['CSS3','css3/css3-original'],['Git','git/git-original'],['GitHub','github/github-original',1],['Docker','docker/docker-original'],['Redis','redis/redis-original'],['Linux','linux/linux-original'],['GraphQL','graphql/graphql-plain'],['Postman','postman/postman-original'],['Figma','figma/figma-original'],['Vue.js','vuejs/vuejs-original'],['Angular','angular/angular-original'],['Bootstrap','bootstrap/bootstrap-original'],['Sass','sass/sass-original'],['Firebase','firebase/firebase-plain'],['Vite','vitejs/vitejs-original'],['Jest','jest/jest-plain'],['Nginx','nginx/nginx-original'],['SQLite','sqlite/sqlite-original'],['Bash','bash/bash-original',1]];

$('#stack').innerHTML = core.map(t => `<li>${chip(t)}</li>`).join('');
const plat = [['Shopify','si:shopify/95BF47'],['WordPress','si:wordpress/5BA4D8'],['WooCommerce','si:woocommerce/B77DD4'],['Webflow','si:webflow/6B7BFF'],['Wix','si:wix/FFFFFF'],['Elementor','si:elementor/E2498A'],['Stripe','si:stripe/8E86FF'],['Supabase','si:supabase/3FCF8E'],['Vercel','si:vercel/FFFFFF'],['Cloudflare','si:cloudflare/F38020']];
const row = a => [...a, ...a].map(t => `<span>${chip(t)}</span>`).join('');
$('#techCount').textContent = Math.floor((core.length + more.length + plat.length) / 5) * 5 + '+';
$('#t1').innerHTML = row(core); $('#t2').innerHTML = row(more); $('#t3').innerHTML = row(plat);
const cards = a => a.map(([i, t, d, c], n) => `<article class="item"><span class="n">0${n + 1}</span><span class="ico" aria-hidden="true">${ic(i)}</span><h3>${t}</h3><p>${d}</p>${c ? `<ul class="tags mini">${c.split(', ').map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</article>`).join('');
$('#serviceGrid').innerHTML = cards([
 ['code','Custom Web Applications','Applications built around your requirements, processes and workflows.','Workflow design, user roles, integrations'],
 ['layout','Business Dashboards & Portals','Internal dashboards, customer portals and admin panels.','Reporting, permissions, records'],
 ['server','Backend & API Development','Reliable architecture and database design.','APIs, authentication, third-party services'],
 ['rocket','SaaS & MVP Development','Turn a product idea into a practical first version that can grow.','Scoping, core features, launch']]);
$('#whyGrid').innerHTML = cards([
 ['target','Business-first thinking','We start with your goals, users and workflows, so every feature earns its place.','Goals, Users, Priorities'],
 ['layers','Clean, maintainable engineering','Readable, well-structured code with sensible conventions, so your product stays easy to extend.','Readable, Structured, Documented'],
 ['message','Clear communication','Plain-language updates, honest timelines and early warnings about risks and trade-offs.','Updates, Clarity, Honesty'],
 ['shield','Ownership from planning to deployment','One person accountable for scoping, building, testing, launching and the support agreed afterwards.','Scoping, Build, Launch, Support']]);
$('#steps').innerHTML = [['Discovery','Understand your goals, workflows and requirements.'],['Planning & Architecture','Define structure, database, integrations and roadmap.'],['Design & Development','Create the interface and build frontend and backend.'],['Testing & Refinement','Test, fix issues and refine the experience.'],['Deployment & Support','Launch and provide agreed post-launch support.']].map(([t,d],n) => `<li><span class="ico" aria-hidden="true">${ic(['search','compass','code','shield','rocket'][n])}</span><h3>${t}</h3><p class="muted">${d}</p></li>`).join('');

$('#projects').innerHTML = projects.map((p,i) => `<article class="project" data-i="${i}" style="--c:${p.color}"><div class="info"><span class="num">0${i+1}</span><p class="label">Case study</p><h3>${p.name}</h3><p class="muted">${p.cat}</p><p>${p.desc}</p><ul class="tags chips">${list(p.features.slice(0,3))}</ul><button class="btn ghost" data-case="${i}">View Case Study →</button></div><div class="shot">${ui(p)}</div></article>`).join('');

const box = $('#case'), cb = $('#caseBody');
const caseHTML = (p, i) => {
 const x = EXTRA[p.name], n = projects[(i + 1) % projects.length];
 return `<div class="chead"><div><p class="label">Case study</p><h2 id="caseTitle">${p.name}</h2><p class="muted">${p.cat}</p></div><button class="cclose" data-close aria-label="Close case study">${ic('close')}</button></div>
<div class="cprev" style="--c:${p.color}"><div class="frame">${FBAR(p.name)}<div class="fbody"><div class="zv" role="img" aria-label="${p.name} dashboard" style="background-image:url(images/${IMG[p.name]}-1920.webp)"></div></div></div><div class="zbtns">${[['Full view', '0% 0%', '100%'], ['Key metrics', '100% 0%', '210%'], ['Main panel', '45% 55%', '210%'], ['Data', '60% 100%', '210%']].map((z, k) => `<button class="zb${k ? '' : ' on'}" data-z="${z[1]}|${z[2]}">${z[0]}</button>`).join('')}</div></div>
<div class="meta">${[['Type','Web application'],['Focus',x.focus],['Users',x.roles.length + ' roles'],['Scope','Design and build plan']].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
<div class="two"><div class="box"><span class="ico">${ic('target')}</span><h3>The problem</h3><p>${p.problem}</p></div><div class="box"><span class="ico">${ic('rocket')}</span><h3>Proposed solution</h3><p>${p.solution}</p></div></div>
<h3>Key features</h3><ul class="feat">${p.features.map(f => `<li>${ic('check')}${f}</li>`).join('')}</ul>
<h3>How it would be built</h3><ol class="how">${x.steps.map(s => `<li>${s}</li>`).join('')}</ol>
<div class="two"><div class="box"><h3>User roles</h3><ul class="tags">${list(x.roles)}</ul></div><div class="box"><h3>Core data</h3><ul class="tags">${list(x.entities)}</ul></div></div>
<h3>Design goals</h3><ul class="goals">${x.goals.map(g => `<li>${ic('shield')}${g}</li>`).join('')}</ul>
<div class="cfoot"><button class="btn" data-go="${p.name}">Start a project like this</button><button class="btn ghost" data-next="${(i + 1) % projects.length}">Next: ${n.name}</button></div>`;
};
const openCase = i => { box.style.setProperty('--c', projects[i].color); cb.innerHTML = caseHTML(projects[i], i); if (!box.open) box.showModal(); box.scrollTop = 0; };
box.addEventListener('click', e => {
 const z = e.target.closest('[data-z]');
 if (z) { const [pos, size] = z.dataset.z.split('|'), v = cb.querySelector('.zv'); v.style.setProperty('--zp', pos); v.style.setProperty('--zs', size); cb.querySelectorAll('.zb').forEach(b => b.classList.toggle('on', b === z)); return; }
 const g = e.target.closest('[data-go]');
 if (g) { box.close(); const t = $('#form [name=details]'); if (!t.value) t.value = `I’d like something similar to ${g.dataset.go}: `; location.hash = '#contact'; return; }
 const nx = e.target.closest('[data-next]'); if (nx) return openCase(+nx.dataset.next);
 const r = box.getBoundingClientRect();
 if (e.target.closest('[data-close]') || (e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom))) box.close();
});
$('#projects').addEventListener('click', e => {
 const b = e.target.closest('[data-case]'); if (b) return openCase(+b.dataset.case);
 const f = e.target.closest('.project .frame'); if (f && !e.target.closest('.fbar')) openCase(+f.closest('.project').dataset.i);
});
box.addEventListener('close', () => box.classList.remove('full'));
document.addEventListener('click', e => {                         // window buttons: red closes, yellow minimizes, green expands
 const fr = e.target.closest('.frame'); if (!fr) return;
 const w = e.target.closest('[data-wb]'), k = w && w.dataset.wb, inBox = !!fr.closest('#case');
 if (!w) { if (e.target.closest('.fbar') && fr.matches('.closed,.mini')) fr.classList.remove('closed', 'mini'); return; }
 if (k === 'r') { if (inBox) return box.close(); fr.classList.remove('mini'); fr.classList.toggle('closed'); }
 if (k === 'y') { fr.classList.remove('closed'); fr.classList.toggle('mini'); }
 if (k === 'g') { fr.classList.remove('closed', 'mini'); if (inBox) box.classList.toggle('full'); else if (fr.closest('.stage')) $('#work').scrollIntoView({behavior: 'smooth'}); else openCase(+fr.closest('.project').dataset.i); }
});

const menu = $('#menu'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const onScroll = () => {
 $('#top').classList.toggle('scrolled', scrollY > 10);
 let current = 'home';
 $$('main section').forEach(s => { if (s.getBoundingClientRect().top < 160) current = s.id; });
 $$('nav a:not(.btn)').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
};
let tick = false;
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { onScroll(); tick = false; }); } }, {passive:true}); onScroll();

if ('IntersectionObserver' in window) {
 document.documentElement.classList.add('js');
 const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }));
 $$('section h2, .item, .project').forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Paste your free Web3Forms access key between the quotes to send straight from the form (web3forms.com).
const WEB3FORMS_KEY = 'bb5f3c53-a2d2-4d2e-bb6e-22c73def3d73';
// Integration point: to send without an email app, replace the mailto line
// with a fetch() POST to your form service or backend.
$('#form').addEventListener('submit', e => {
 e.preventDefault();
 const f = e.target, note = $('#note');
 const bad = [...f.elements].filter(el => el.name && (!el.checkValidity() || (el.required && el.value.trim().length < (el.minLength > 0 ? el.minLength : 1))));
 [...f.elements].forEach(el => el.setAttribute('aria-invalid', bad.includes(el)));
 if (bad.length) {
  note.className = 'error';
  note.textContent = 'Please complete the highlighted fields. The description needs at least 20 characters.';
  return bad[0].focus();
 }
 const d = Object.fromEntries(new FormData(f));
 const body = `Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company}\nBudget: ${d.budget}\n\n${d.details}`;
 const mailto = () => { location.href = `mailto:muhammadbinjabbar25@gmail.com?subject=${encodeURIComponent('Project enquiry: ' + d.type)}&body=${encodeURIComponent(body)}`; };
 if (!WEB3FORMS_KEY) { mailto(); note.className = ''; note.textContent = 'Your email draft should now open. Press send there to deliver it.'; return; }
 const btn = f.querySelector('button'); btn.disabled = true; btn.textContent = 'Sending...'; note.className = ''; note.textContent = '';
 fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
  body: JSON.stringify({access_key: WEB3FORMS_KEY, subject: 'Portfolio enquiry: ' + d.type, from_name: d.name, name: d.name, email: d.email, company: d.company, budget: d.budget, message: d.details})})
  .then(r => r.json()).then(r => { if (!r.success) throw 0; f.reset(); note.textContent = 'Thank you, your message has been sent. I will reply by email soon.'; })
  .catch(() => { note.className = 'error'; note.textContent = 'Sorry, that did not send. Please email muhammadbinjabbar25@gmail.com directly.'; })
  .finally(() => { btn.disabled = false; btn.textContent = 'Send message'; });
});
$('#year').textContent = new Date().getFullYear();

const bar = $('#bar'); let bt = false;
addEventListener('scroll', () => { if (!bt) { bt = true; requestAnimationFrame(() => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; bt = false; }); } }, {passive:true});

// Process line: a smooth wave follows the cursor along one continuous line instead of the blocks lifting
(() => {
 const ol = $('#steps'); if (!ol) return;
 ol.insertAdjacentHTML('afterbegin', '<li class="wl" aria-hidden="true"><svg viewBox="0 0 1000 28" preserveAspectRatio="none"><path class="g" d="M0,14L1000,14"/><path d="M0,14L1000,14"/></svg></li>');
 const [pg, pl] = ol.querySelectorAll('.wl path'), N = 120;
 let cx = .5, cT = .5, amp = 0, tgt = 0, ph = 0, run = false;
 const draw = () => {
  ph += .18; amp += (tgt - amp) * .08; cx += (cT - cx) * .14;
  let d = '';
  for (let i = 0; i <= N; i++) { const x = i / N, env = Math.exp(-Math.pow((x - cx) / .16, 2)); d += (i ? 'L' : 'M') + (x * 1000).toFixed(1) + ',' + (14 + amp * env * Math.sin((x - cx) * 46 - ph)).toFixed(2); }
  pg.setAttribute('d', d); pl.setAttribute('d', d);
  if (tgt > 0 || amp > .05) requestAnimationFrame(draw); else { run = false; pg.setAttribute('d', 'M0,14L1000,14'); pl.setAttribute('d', 'M0,14L1000,14'); }
 };
 ol.addEventListener('pointermove', e => {
  if (e.target.closest('li:not(.wl)')) { const r = ol.getBoundingClientRect(); cT = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); tgt = 9; if (!run) { run = true; requestAnimationFrame(draw); } } else tgt = 0;
 });
 ol.addEventListener('pointerleave', () => { tgt = 0; });
})();
