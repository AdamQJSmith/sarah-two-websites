(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- the ribbon ----------
   One ribbon runs down the whole page. Every section holds its own piece, so the text always sits above it and the pictures below.
   A stop is [x, y] in fractions of the section, or ['.selector', x, y] in fractions of an element inside it.
   'R' and 'L' are the empty margins. A height below zero is counted in pixels from the foot of the section. d = wide screens, m = phones. The last number of `out` is where it leaves the section. */
const LOW = [.5, 'low'];   // 'turn' and 'low' are heights in the empty strip at the foot of a section, where the ribbon can cross to the other side
const ROUTES = {
  hero:     { d: { stops: [], out: 'R' }, m: { stops: [['R', .5], ['R', .75]], out: 'R' } },
  around:   { d: { stops: [], out: 'R' }, m: { stops: [], out: 'R' } },
  me:       { d: { stops: [['.p1', .97, .4], ['.p1', .62, .74], ['.p1', .06, .97], [.52, 'low']], out: 'L' }, m: { stops: [['.t', 'R', .4], ['.t', 'R', .95], ['.p1', .97, .5], ['.p1', .1, .86], ['.p1', .8, 1.04]], out: 'R' } },
  when:     { d: { stops: [['L', 'turn'], LOW], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  phead:    { from: [.985, 0], d: { stops: [['R', 'turn'], LOW], out: 'L' }, m: { stops: [], out: 'R' } },
  'phead-workshops':   { from: [.985, 0], d: { stops: [['.p1', .93, .2], ['.p1', .62, .74], ['.p1', .06, .9], [.3, 'low']], out: 'L' }, m: { stops: [['.t', 'R', .5], ['.p1', .94, .1], ['.p1', .12, .82], ['.p1', .75, 1.05]], out: 'R' } },
  'phead-photography': { from: ['L', 0], d: { stops: [['L', .5]], out: 'L' }, m: { stops: [['L', .5]], out: 'L' } },   // on her photographs the ribbon keeps to the margins
  'phead-dance':       { from: [.026, 0], fromM: [.985, 0], d: { stops: [['L', 'turn'], [.42, 'low'], ['.p1', .4, .93], ['.p1', .95, .985]], out: 'R' }, m: { stops: [['.t', 'R', .5], ['.t', 'R', .95], ['.p1', .745, .14], ['.p1', .75, .42], ['.p1', .95, .7]], out: 'R' } },
  'phead-about':       { from: [.985, 0], d: { stops: [['.p1', .94, .5], ['.p1', .1, .97], [.54, 'low']], out: 'L' }, m: { stops: [['.t', 'R', .5], ['.p1', .95, .5], ['.p1', .14, .93], ['.p1', .75, 1.05]], out: 'R' } },
  'phead-dates':       { from: [.985, 0], d: { stops: [], out: 'R' }, m: { stops: [], out: 'R' } },
  kindsof:  { d: { stops: [['L', 'turn'], LOW], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  steps:    { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [], out: 'R' } },
  led:      { d: { stops: [['L', 'turn'], LOW], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  host:     { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  come:     { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  honey:    { d: { stops: [['L', .5]], out: 'L' }, m: { stops: [['L', .5]], out: 'L' } },
  line:     { d: { stops: [['.rail', .015, .02], ['.rail', .5, .085], ['.rail', .985, .03]], out: 'R' }, m: { stops: [['.rail', .03, .02], ['.rail', .5, .08], ['.rail', .97, .03]], out: 'R' } },
  river:    { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  yours:    { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  women:    { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  flamenco: { d: { stops: [['.c', .86, .66], ['.c', .2, .84], ['.b', .82, .74], ['.b', .14, .9], ['.a', .4, .86], ['.a', 'L', 1.07]], out: 'L' }, m: { stops: [['.b', .95, .2], ['.b', .74, .5], ['.b', .2, .84], ['.b', .84, .96], ['.c', .95, .75], ['.wrap', 'R', .3]], out: 'R' } },
  ritual:   { d: { stops: [['L', .5]], out: 'L' }, m: { stops: [['R', .5]], out: 'R' } },
  watch:    { d: { stops: [['L', 'turn'], LOW], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  perform:  { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .7]], out: 'R' } },
  gone:     { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  quote:    { d: { stops: [['L', 'turn'], LOW], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  trees:    { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  find:     { d: { stops: [['R', .5]], out: 'R' }, m: { stops: [['R', .5]], out: 'R' } },
  book:     { d: { stops: [], end: '.thread i' }, m: { stops: [['.lead', 'R', .8]], end: '.thread i' } },
};
const svgs = $$('.ribbon[data-rb]'), small = matchMedia('(max-width:900px)');
let parts = [], tip = 0, amp = 0, vel = 0, last = scrollY, raf = 0;

function measure() {
  const m = small.matches, W = m ? 9 : 17; let px = null, len = $('.hero-ph') ? 344 : 0, w0 = null, grow = 1; const start = len; parts = [];
  for (const svg of svgs) {
    const R = ROUTES[`${svg.dataset.rb}-${document.body.className.split(' ')[0]}`] || ROUTES[svg.dataset.rb], r = R[m ? 'm' : 'd'], sec = svg.parentNode, B = sec.getBoundingClientRect(), w = B.width, h = B.height, top = B.top + scrollY;
    const wp = $('.wrap,.hero-t', sec), gut = Math.max(9, parseFloat(getComputedStyle(wp).paddingLeft) * (m ? .36 : .4) + (w > 1600 ? (w - 1600) / 2 : 0));
    const foot = parseFloat(getComputedStyle(wp).paddingBottom);
    const X = (v, box) => v === 'R' ? w - gut : v === 'L' ? gut : box ? box.left - B.left + v * box.width : v * w;
    const spot = s => { if (typeof s[0] === 'string' && s[0] !== 'R' && s[0] !== 'L') { const b = $(s[0], sec).getBoundingClientRect(); return [X(s[1], b), b.top - B.top + s[2] * b.height]; } return [X(s[0]), s[1] === 'turn' ? h - foot + 6 : s[1] === 'low' ? h - foot * .42 : s[1] < 0 ? h + s[1] : s[1] * h]; };
    let pts = [];
    const ph = $('.hero-ph img', sec);
    if (ph) { // start exactly where the ribbon in the photograph leaves the picture
      const b = ph.getBoundingClientRect(), iw = +ph.getAttribute('width'), ih = +ph.getAttribute('height'), k = Math.max(b.width / iw, b.height / ih), nw = iw * k, nh = ih * k;
      const x = f => b.right - B.left - (1 - f) * nw, y = f => b.bottom - B.top - (1 - f) * nh; pts = [[x(.8925), y(.935)], [x(.8862), y(1)]]; w0 = nw * .0205; grow = nh * .065;
    } else pts = [[px ?? X((m && R.fromM || R.from)[0]), 0]];
    pts.push(...r.stops.map(spot));
    if (r.end) { const b = $(r.end, sec).getBoundingClientRect(), ex = b.left - B.left + b.width / 2, ey = b.top - B.top; if (!m) pts.push([(pts[0][0] + ex) / 2, ey * .42]); pts.push([ex, ey]); }
    else pts.push([X(r.out), h]);
    px = pts.at(-1)[0];
    // smooth curve through the stops, vertical where it crosses into the next section
    const n = pts.length, d = i => { const p = pts[Math.max(0, i - 1)], q = pts[Math.min(n - 1, i + 1)], o = pts[i]; if (i === 0 && ph) return [(q[0] - p[0]), (q[1] - p[1])]; if (i === 0 || i === n - 1) { const e = Math.abs((i ? o[1] - p[1] : q[1] - o[1])); return [0, e < 80 ? 90 : Math.max(210, e * .9)]; } if (R.loop) return [(q[0] - p[0]) * .5, (q[1] - p[1]) * .5]; return [0, 1].map(c => (p[c] - o[c]) * (q[c] - o[c]) >= 0 ? 0 : (q[c] - p[c]) * .55); };
    const S = []; let L = len, y = -1e9;
    for (let i = 0; i < n - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], u = d(i), v = d(i + 1), k = Math.min(900, Math.max(6, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 9) || 6));
      for (let j = i ? 1 : 0; j <= k; j++) { const t = j / k, t2 = t * t, t3 = t2 * t, f = c => (2 * t3 - 3 * t2 + 1) * a[c] + (t3 - 2 * t2 + t) * u[c] + (-2 * t3 + 3 * t2) * b[c] + (t3 - t2) * v[c]; const x = f(0), yy = f(1), q = S.at(-1); if (q) L += Math.hypot(x - q.x, yy - q.y); y = Math.max(y, yy); S.push({ x, y: yy, L, my: y }); } }
    len = L; if (!r.end) { const z = S.at(-1); S.push({ ...z, y: z.y + 2 }); }   // two pixels into the next section, so no seam shows
    parts.push({ svg, top, h, S, W, w0, grow, start, first: !!ph, end: !!r.end, drawn: -1 });
  }
  svgs.forEach((s, i) => { if (!s.firstChild) s.innerHTML = '<path class="r-s"/><path class="r-b"/><path class="r-f"/>'; });
}
const turn = L => Math.cos(L / 150 + 1.1 * Math.sin(L / 390));   // how much of its face the ribbon shows
function draw(p) {
  const n = p.S.findIndex(s => s.my + p.top > tip), S = n < 0 ? p.S : p.S.slice(0, n), A = calm ? 0 : amp;
  const out = { f: '', b: '' }; let side = [], other = [], face = null; const all = [[], []];
  const flush = () => { if (side.length > 1) out[face] += 'M' + side.join('L') + 'L' + other.reverse().join('L') + 'Z'; side = []; other = []; };
  for (let i = 0; i < S.length; i++) { const s = S[i], q = S[Math.min(S.length - 1, i + 1)], o = S[Math.max(0, i - 1)]; let tx = q.x - o.x, ty = q.y - o.y; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    let c = turn(s.L), hw = p.W / 2 * Math.max(.16, Math.abs(c)), f = c > 0 ? 'f' : 'b';
    if (p.w0) { const e = s.L - p.start, t = Math.min(1, e / 175); hw = (p.w0 / 2 * (1 - t) + hw * t) * Math.min(1, .45 + .55 * e / p.grow); }
    const g = s.y + p.top, dx = A * Math.sin(g / 120 + amp * .05) * (p.first ? Math.min(1, i / 14) : 1) * (p.end ? Math.min(1, (p.S.length - i) / 20) : 1);
    const a = (s.x + dx - ty * hw).toFixed(1) + ' ' + (s.y + tx * hw).toFixed(1), b = (s.x + dx + ty * hw).toFixed(1) + ' ' + (s.y - tx * hw).toFixed(1);
    if (face && f !== face) { side.push(a); other.push(b); flush(); } face = f; side.push(a); other.push(b); all[0].push((s.x + dx - ty * hw + 3).toFixed(1) + ' ' + (s.y + tx * hw + 5).toFixed(1)); all[1].push((s.x + dx + ty * hw + 3).toFixed(1) + ' ' + (s.y - tx * hw + 5).toFixed(1)); }
  flush();
  const [sh, bk, fr] = p.svg.children; bk.setAttribute('d', out.b); fr.setAttribute('d', out.f); sh.setAttribute('d', all[0].length > 1 ? 'M' + all[0].join('L') + 'L' + all[1].reverse().join('L') + 'Z' : '');
  p.drawn = S.length;
}
/* ---------- the end of the ribbon ----------
   It slips behind the letter, comes out through a slit in the paper and ends loose across the top of the sheet. The end is free, so it stirs a little when the page moves. */
const flap = $('.thread'); let loose = 0, since = 0, slitAt = 1e9;
function tail() {
  const w = flap.clientWidth, h = flap.clientHeight, W = small.matches ? 10 : 17, B = [[.52, .3], [.48, .78], [.4, .86], [.31, .5], [.22, .14], [.16, .12], [.08, .6]].map(p => [p[0] * w, p[1] * h]), S = []; let L = 0;
  slitAt = $('i', flap).getBoundingClientRect().top + scrollY;
  for (let s = 0; s < 2; s++) for (let j = s ? 1 : 0; j <= 50; j++) { const t = j / 50, u = 1 - t, [x, y] = [0, 1].map(c => u * u * u * B[s * 3][c] + 3 * u * u * t * B[s * 3 + 1][c] + 3 * u * t * t * B[s * 3 + 2][c] + t * t * t * B[s * 3 + 3][c]), q = S.at(-1); if (q) L += Math.hypot(x - q[0], y - q[1]); S.push([x, y, L]); }
  const n = Math.round((calm ? 1 : 1 - (1 - loose) ** 3) * (S.length - 1)), o = { f: '', b: '' }, sh = [[], []], A = calm ? 0 : amp, at = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1); let a = [], b = [], face = null;
  const flush = () => { if (a.length > 1) o[face] += 'M' + a.join('L') + 'L' + b.reverse().join('L') + 'Z'; a = []; b = []; };
  for (let i = 0; n > 1 && i <= n; i++) { const p = S[i], q = S[Math.min(100, i + 1)], r = S[Math.max(0, i - 1)], l = Math.hypot(q[0] - r[0], q[1] - r[1]) || 1, x = (q[0] - r[0]) / l, y = (q[1] - r[1]) / l, t = p[2] / L, c = Math.cos(t * 4.15 - .1), k = W / 2 * Math.max(.17, Math.abs(c)), f = c > 0 ? 'f' : 'b', dy = A * .7 * t * t * Math.sin(t * 5 + 1), cut = i === n ? W * .8 : 0;
    const e = [p[0] - y * k + x * cut, p[1] + dy + x * k + y * cut], g = [p[0] + y * k, p[1] + dy - x * k]; if (face && f !== face) { a.push(at(e)); b.push(at(g)); flush(); } face = f; a.push(at(e)); b.push(at(g)); sh[0].push(at([e[0] + 2, e[1] + 4])); sh[1].push(at([g[0] + 2, g[1] + 4])); }
  flush(); const [sl, sd, bk, fr] = $('svg', flap).children, z = W * .9;
  sl.setAttribute('d', `M${-z} 0Q0 ${-W * .2} ${z} 0Q0 ${W * .16} ${-z} 0Z`); sl.setAttribute('transform', `translate(${at(S[0])}) rotate(30)`); bk.setAttribute('d', o.b); fr.setAttribute('d', o.f); sd.setAttribute('d', sh[0].length ? 'M' + sh[0].join('L') + 'L' + sh[1].reverse().join('L') + 'Z' : '');
}
const goal = () => { const first = parts[0]?.first ? parts[0].top + parts[0].h : 0; const max = document.documentElement.scrollHeight - innerHeight; return calm ? 1e9 : Math.max(first, scrollY + innerHeight * (.72 + .3 * Math.min(1, scrollY / Math.max(1, max)))); };
function frame(now) {
  raf = 0; const g = goal(), was = tip; if (g > tip) tip += Math.max(1, (g - tip) * .13); if (g > tip + 3 * innerHeight) tip = g - innerHeight;
  vel += -amp * .055; vel *= .93; amp += vel; if (Math.abs(amp) < .06 && Math.abs(vel) < .06) amp = vel = 0;
  const a = scrollY - 120, b = scrollY + innerHeight + 120;
  for (const p of parts) if (p.top < b && p.top + p.h > a) draw(p); else if (p.top + p.h <= a && p.drawn < p.S.length) draw(p);
  let out = false; if (flap) { if (tip >= slitAt && loose < 1) { since ||= now; loose = Math.min(1, (now - since) / 1100); out = loose < 1; } if (slitAt < b && slitAt > a - 200) tail(); }
  if (tip < g - 1 || amp || vel || out) raf = requestAnimationFrame(frame);
}
const kick = () => { raf ||= requestAnimationFrame(frame); };
function relay() { measure(); if (flap) tail(); for (const p of parts) if (p.drawn < 0) draw(p); kick(); }
if (svgs.length) {
  addEventListener('scroll', () => { const d = scrollY - last; last = scrollY; if (!calm) vel = Math.max(-3.2, Math.min(3.2, vel + d * .012)); kick(); }, { passive: true });
  let t; const later = () => { clearTimeout(t); t = setTimeout(relay, 90); };
  new ResizeObserver(later).observe(document.body); addEventListener('load', relay); document.fonts?.ready.then(relay); const h = $('.hero-ph img'); h && !h.complete && h.addEventListener('load', relay); relay();
}

/* ---------- small helpers ---------- */
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const keep = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } } };
const copy = async t => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };

/* ---------- the browser drops the change between two pages when someone taps fast; that's fine and needs no message in the console ---------- */
for (const n of ['pageswap', 'pagereveal']) addEventListener(n, e => { const v = e.viewTransition; if (v) for (const x of [v.ready, v.finished, v.updateCallbackDone]) x.catch(() => {}); });

/*<notes>*/
/* ---------- notes for Sarah: on with ?notes, and they stay on from page to page until she hides them ---------- */
const bar = $('.nbar'), ses = v => { try { return v === undefined ? sessionStorage.getItem('notes') : sessionStorage.setItem('notes', v); } catch { return null; } };
if (bar) { const nb = $('.notes'); let on = new URLSearchParams(location.search).has('notes') || ses() === '1';
  const set = () => { document.body.classList.toggle('noting', on); $$('.note,[data-note],.nall').forEach(n => { n.hidden = !on; }); nb.textContent = on ? nb.dataset.off : nb.dataset.on; nb.setAttribute('aria-pressed', on); ses(on ? '1' : '0'); };
  if (on || ses() !== null) { bar.hidden = false; set(); if (on && location.hash.startsWith('#note-')) $(location.hash)?.scrollIntoView({ block: 'center' }); }
  nb.addEventListener('click', () => { on = !on; set(); }); }
/*</notes>*/

/* ---------- dates move to "Before" by themselves ---------- */
$$('.past').forEach(u => $$('.date', u).forEach(d => { d.hidden = new Date(d.dataset.over) > new Date(); }));
$$('.next').forEach(n => { let live = 0; $$('.up .date', n).forEach(d => { const gone = new Date(d.dataset.over) <= new Date(); d.hidden = gone; if (!gone) live++; }); const e = $('.env', n); if (e) e.hidden = live > 0; });

/* ---------- the letter ----------
   Everything someone types stays in this tab until they close it: on another page, in the other language and after Back.
   box.f holds the blanks and box.k holds what the letter on each page is about. */
const form = $('.letter'), P = form ? JSON.parse(form.dataset.prints) : [], names = Object.fromEntries(P), num = p => P.findIndex(x => x[0] === p) + 1;
const memo = n => ({ get() { try { return JSON.parse(sessionStorage.getItem(n)) || {}; } catch { return {}; } }, set(v) { try { sessionStorage.setItem(n, JSON.stringify(v)); } catch { /* private window */ } } });
const post = memo('letter'); let box = { f: {}, k: {}, ...post.get() };
// chosen prints and how many of each: { 'honey-lily': 2 }
const readPrints = () => { const v = keep.get('prints', {}), o = {}; for (const [p, n] of Array.isArray(v) ? v.map(p => [p, 1]) : Object.entries(v)) if ((names[p] || !form) && n > 0) o[p] = Math.min(99, Math.floor(n)); return o; };
let hung = readPrints(); const ids = () => Object.keys(hung), copies = () => ids().reduce((s, p) => s + hung[p], 0);
// a link on another page can set up a letter before that page opens: data-for="photography" data-with="kind=portrait&sitter=me"
document.addEventListener('click', e => { const a = e.target.closest('a[data-for]'); if (!a) return; for (const [k, v] of new URLSearchParams(a.dataset.with)) if (k === 'kind') box.k[a.dataset.for] = v; else box.f[k] = v; post.set(box); });
if (form) {
  const F = form.elements, D = form.dataset, page = D.page, blanks = $$('.body [name]', form), lines = $$('.lines button', form), kind = () => $('[name=kind]:checked', form)?.value || '';
  const holds = c => !c || c.split('&').every(x => { const [, k, no, v] = /^(\w+)(!?)=(\w+)$/.exec(x); return (F[k].value === v) === !no; });
  const show = () => { const k = kind(); $$('[data-k]', form).forEach(e => { e.hidden = e.dataset.k !== k || !holds(e.dataset.if); }); $$('.corner .sw', form).forEach(e => e.classList.toggle('on', e.classList.contains('ls-' + k))); const by = $('.lead.by'); by.innerHTML = JSON.parse(by.dataset.by)[k]; lines.forEach(b => b.setAttribute('aria-pressed', F.more.value.includes(b.textContent))); };
  const save = () => { blanks.forEach(i => { box.f[i.name] = i.type === 'checkbox' ? i.checked : i.value; }); if (kind() !== D.kind || box.k[page]) box.k[page] = kind(); post.set(box); };
  const restore = () => { box = { f: {}, k: {}, ...post.get() }; const k = box.k[page] || D.kind; $$('[name=kind]', form).forEach(r => { r.checked = r.value === k; });
    blanks.forEach(i => { const v = box.f[i.name]; if (v === undefined) return; if (i.type === 'checkbox') i.checked = v; else if (i.tagName !== 'SELECT' || [...i.options].some(o => o.value === v)) i.value = v; });
    lines.forEach(b => { if (F.more.value.includes(b.dataset.was)) F.more.value = F.more.value.replace(b.dataset.was, b.textContent); });   // a borrowed line follows the language
    if (ids().length && box.f.photo === undefined) F.photo.value = 'prints'; show(); };
  form.addEventListener('change', () => { save(); show(); }); form.addEventListener('input', e => { e.target.classList.remove('bad'); save(); if (e.target === F.more) show(); });
  // every button that leads here can say what the letter is about: data-set="kind=workshops&workshop=earth"
  const fill = q => { for (const [k, v] of new URLSearchParams(q)) { if (k === 'kind') { const r = $(`[name=kind][value="${v}"]`, form); if (r) r.checked = true; } else if (F[k]) F[k].value = v; } save(); show(); };
  document.addEventListener('click', e => { const a = e.target.closest('a[data-set]'); if (a) fill(a.dataset.set); });
  lines.forEach(b => b.addEventListener('click', () => { const s = b.textContent, v = F.more.value; F.more.value = v.includes(s) ? v.replace(s, '').replace(/ {2,}/g, ' ').trim() : (v.trimEnd() + ' ' + s).trimStart(); save(); show(); }));
  const kid = n => { let s = ''; for (const c of n.childNodes) { if (c.nodeType === 3) s += c.data; else if (c.nodeType !== 1 || c.hidden) continue; else if (c.matches('input[type=checkbox]')) { if (!c.checked) return ''; } else if (c.matches('input,select')) s += c.tagName === 'SELECT' ? c.selectedOptions[0].textContent : c.value.trim() || c.placeholder; else if (c.dataset.opt && !F[c.dataset.opt].value.trim()) continue; else s += kid(c); } return s; };
  const money = n => D.money.replace('{x}', n), text = () => $$('.body > *', form).filter(p => !p.hidden && !p.matches('[data-hint]')).map(p => {
    if (p.matches('.enc')) return ids().length ? ids().map(c => `${D.no} ${num(c)}, ${names[c]}${D.printstext}${hung[c] > 1 ? D.printsmany.replace('{n}', hung[c]) : ''}`).join('\n') + '\n' + D.printssum.replace('{s}', money(copies() * D.price)) : '';
    if ($('textarea', p)) return $('textarea', p).value.trim();
    return kid(p).replace(/\s+/g, ' ').replace(/ ([.,)])/g, '$1').trim(); }).filter(Boolean).join('\n\n');
  form.addEventListener('submit', e => {
    e.preventDefault(); const st = $('.status', form), bad = [F.name, F.contact].filter(i => !i.value.trim()); st.replaceChildren(); $$('.bad', form).forEach(b => { b.classList.remove('bad'); b.removeAttribute('aria-invalid'); });
    if (!kind()) { st.textContent = D.needkind; $('[name=kind]', form).focus(); return; }
    if (bad.length) { bad.forEach(i => { i.classList.add('bad'); i.setAttribute('aria-invalid', 'true'); }); st.textContent = D.need; bad[0].focus(); return; }
    const msg = text(), to = D.email, subject = `${$('[name=kind]:checked + span', form).textContent} (${F.name.value.trim()})`, enc = encodeURIComponent;
    const say = el('p', { className: 'say2' }), b = el('button', { type: 'button', className: 'copy', textContent: D.copy });
    b.addEventListener('click', async () => { const ok = await copy(msg); say.textContent = (ok ? D.copied : D.copyfail).replace('{x}', to); if (!ok && !$('textarea', st)) st.append(el('textarea', { value: msg, readOnly: true })); });
    st.append(el('p', { textContent: D.sent }), el('p', { textContent: D.noapp }), el('p', { className: 'cps' }, el('a', { className: 'copy', target: '_blank', rel: 'noopener', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${enc(subject)}&body=${enc(msg)}`, textContent: D.gmail }), b), say);
    const a = el('a', { href: `mailto:${to}?subject=${enc(subject)}&body=${enc(msg.replace(/\n/g, '\r\n'))}` }); form.append(a); a.click(); a.remove();
  });

  /* ---------- prints: chosen here, hung on the ribbon and listed in the letter ---------- */
  const thumb = p => el('img', { src: `${D.img}${p}-560.webp`, alt: '', width: 560, height: 373 });
  // minus, how many, plus. One less than one takes the print down.
  const step = p => { const one = (c, t, l, d) => { const b = el('button', { type: 'button', className: c, textContent: t, ariaLabel: l.replace('{x}', names[p]) }); b.addEventListener('click', () => { const from = b.closest('ul'); put(p, hung[p] + d); if (!b.isConnected) ($('button', from) || $('.lnk.back') || F.photo)?.focus?.({ preventScroll: true }); }); return b; }; const e = el('p', { className: 'qty' }, one('q-less', '\u2212', D.less, -1), el('b', {}), one('q-more', '+', D.plus, 1)); return e; };
  const off = (p, ul) => { const b = el('button', { type: 'button', className: 'off', textContent: D.down.replace('{x}', names[p]) }); b.addEventListener('click', () => { put(p, 0); ($('button', ul) || $('.lnk.back') || F.photo)?.focus?.({ preventScroll: true }); }); return b; };
  const count = (e, n) => (n === 1 ? e.dataset.one : e.dataset.many).replace('{n}', n).replace('{s}', money(n * D.price));
  const list = (ul, make) => { if (!ul) return; const had = new Map([...ul.children].map(c => [c.dataset.p, c])); ids().forEach((p, i) => { const li = had.get(p) || make(p); li.dataset.p = p; $('.qty b', li).textContent = hung[p]; if (ul.children[i] !== li) ul.insertBefore(li, ul.children[i] || null); had.delete(p); }); had.forEach(c => c.remove()); };
  const paint = () => { const n = copies(), some = n > 0;
    $$('.pick[data-print]').forEach(b => b.setAttribute('aria-pressed', b.dataset.print in hung));
    const hangs = $('.hangs'); if (hangs) { list(hangs, p => el('li', {}, thumb(p), el('p', { textContent: names[p] }), step(p), off(p, hangs))); $('.rail .none').hidden = some; const tot = $('.tot'); tot.textContent = some ? count(tot, n) : ''; $('.go').hidden = !some; }
    list($('.enc ul', form), p => el('li', {}, thumb(p), el('span', { textContent: `${D.no} ${num(p)}, ${names[p]}` }), step(p))); $('.enc .none', form).hidden = some; $('.enc .cost', form)?.remove();
    if (some) $('.enc', form).append(el('p', { className: 'cost', textContent: D.printssum.replace('{s}', money(n * D.price)) }));
    if (pb) { $('.n', pb).textContent = count(pb, n); near(); }
  };
  const pb = $('.bar'), seen = new Set(), near = () => { if (pb) pb.hidden = !copies() || seen.size > 0; };
  if (pb) for (const s of ['#prints', '#letter']) new IntersectionObserver(l => { l.forEach(x => seen[x.isIntersecting ? 'add' : 'delete'](x.target)); near(); }).observe($(s));
  const put = (p, n) => { const first = !hung[p]; if (n > 0) hung[p] = Math.min(99, n); else delete hung[p]; keep.set('prints', hung); paint(); if (first && page === 'photography') fill('kind=photography&photo=prints'); };
  document.addEventListener('click', e => { const b = e.target.closest('.pick[data-print]'); if (b) put(b.dataset.print, b.dataset.print in hung ? 0 : 1); });
  const again = () => { hung = readPrints(); restore(); paint(); };
  addEventListener('storage', e => { if (e.key === 'prints') { hung = readPrints(); paint(); } });
  addEventListener('pageshow', again); again();
}

/* ---------- a row of pictures you slide on a phone ---------- */
$$('.wall.row').forEach(u => { const b = $('button', u.nextElementSibling), s = $('span', u.nextElementSibling), li = [...u.children]; const at = () => { const c = u.scrollLeft + u.clientWidth / 2; return u.scrollLeft + u.clientWidth > u.scrollWidth - 4 ? li.length - 1 : Math.max(0, li.findIndex(x => x.offsetLeft - u.offsetLeft + x.offsetWidth > (u.scrollLeft < 4 ? 1 : c))); };
  const say = () => { s.textContent = `${at() + 1} / ${li.length}`; }; u.addEventListener('scroll', say, { passive: true }); say();
  b.addEventListener('click', () => { const i = at(), n = i === li.length - 1 ? 0 : i + 1; u.scrollTo({ left: li[n].offsetLeft - li[0].offsetLeft - (n ? 24 : 0), behavior: calm ? 'auto' : 'smooth' }); }); });

/* ---------- the one-page sheet keeps the course someone types on it ---------- */
const prep = $('.prep'); if (prep) { const m = memo('sheet'), v = m.get(); $$('input', prep).forEach(i => { if (v[i.name]) i.value = v[i.name]; i.addEventListener('input', () => { v[i.name] = i.value; m.set(v); }); }); }

/* ---------- copy a bio, print the sheet ---------- */
$$('button.copy[data-text]').forEach(b => b.addEventListener('click', async () => { const was = b.textContent; if (await copy(b.dataset.text)) { b.textContent = b.dataset.done; setTimeout(() => { b.textContent = was; }, 1800); } else { const t = el('textarea', { value: b.dataset.text, readOnly: true, rows: 6 }); t.style.width = '100%'; b.closest('.bio').append(t); t.select(); } }));
$('.print')?.addEventListener('click', () => print());

/*<notes>*/
/* ---------- Sarah's list of notes ---------- */
if (document.body.classList.contains('fs')) { const saved = keep.get('answers', {}), items = $$('[data-id]');
  items.forEach(i => { const k = (i.type === 'checkbox' ? 'done-' : 'say-') + i.dataset.id; if (saved[k]) i[i.type === 'checkbox' ? 'checked' : 'value'] = saved[k]; i.addEventListener('input', () => { saved[k] = i.type === 'checkbox' ? i.checked : i.value; keep.set('answers', saved); }); });
  $('#gather').addEventListener('click', async () => { const out = $$('main ol li').map(l => { const a = $('textarea', l).value.trim(), ok = $('input', l).checked; return a || ok ? `${$('span', l).textContent}\n> ${a || 'Yes, this is right.'}` : ''; }).filter(Boolean).join('\n\n'), s = $('.acts [role=status]'); if (!out) { s.textContent = 'Tick a note or write an answer first.'; return; } if (await copy(out)) s.textContent = 'Copied. Paste it into a message to Adam.'; else { s.textContent = 'Copy your answers from here into a message to Adam.'; $('.acts').after(el('textarea', { value: out, readOnly: true, rows: 12 })); } }); }
/*</notes>*/

/* ---------- pictures at full size ---------- */
const lb = $('.lb'), shots = $$('.shot');
if (lb && shots.length) { let set = shots, i = 0; const im = $('img', lb), pk = $('.pick', lb);
  const go = n => { i = (n + set.length) % set.length; const s = set[i], a = $('img', s).alt; im.src = s.dataset.full; im.alt = a; $('.cap', lb).textContent = [s.dataset.cap, s.dataset.by].filter(Boolean).join('. '); if (s.dataset.print) { pk.hidden = false; pk.dataset.print = s.dataset.print; pk.setAttribute('aria-pressed', s.dataset.print in hung); } else { pk.hidden = true; delete pk.dataset.print; } };
  shots.forEach(s => s.addEventListener('click', () => { set = $$('.shot', s.closest('.wall')); go(set.indexOf(s)); lb.showModal(); }));
  $('.lbn', lb).addEventListener('click', e => { const d = e.target.closest('button')?.dataset.d; if (d === '0') lb.close(); else if (d) go(i + +d); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); }); let x0; im.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); im.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) go(i + (d < 0 ? 1 : -1)); }); lb.addEventListener('close', () => { im.removeAttribute('src'); set[i].focus(); }); }
})();
