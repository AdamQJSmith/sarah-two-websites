(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = matchMedia('(max-width:800px)');
const D = document.body.dataset, FR = D.lang === 'fr', BASE = document.currentScript.src.replace(/site\.js.*$/, '');
const make = (t, o = {}, ...kids) => { const e = Object.assign(document.createElement(t), o); e.append(...kids); return e; };

/* ---------- the ribbon ----------
   On the home page it leaves the river photograph and parts into four strands, one per room. The rest of it runs on to the letter.
   In a room it grows out of the open menu tab. Every section holds its own piece, so text always sits above it and pictures below.
   A stop is [x, y] in fractions of the section, or ['.selector', x, y] in fractions of an element inside it.
   'R' and 'L' are the empty margins. A y like '60px' counts from that top edge, 'g.5' is halfway down the section's top padding and 'b.5' halfway up its bottom padding.
   d = wide screens, m = phones. `out` is where it leaves the section. On the photography page it stays in the margins, off her pictures. */
const R0 = { stops: [['R', .5]], out: 'R' }, toR = [['R', '62px'], ['.t', 'R', .7]];
const ROUTES = {
  hero:   { d: { stops: [], out: 'R' }, m: { stops: [['.hero-t', 'R', .3], ['.hero-t', 'R', .85]], out: 'R' } },
  intro:  { d: { stops: [['.im', .94, .16], ['.im', .9, .5], ['.im', .16, .76], ['.im', .8, .95]], out: 'R' }, m: { stops: [['.t', 'R', .4], ['.im', .93, .2], ['.im', .82, .5], ['.im', .12, .72]], out: 'R' } },
  when:   { d: { stops: [['R', 'b1.1']], out: .9 }, m: R0 },
  book:   { d: { stops: [], end: '.thread i' }, m: { stops: [['.lead:not([hidden])', 'R', .8]], end: '.thread i' } },
  room:   { tab: 1, d: { stops: [['.im', .3, -.07], ['.im', .9, .22], ['.im', .16, .62], ['.im', .8, .95]], out: 'R' }, m: { stops: [...toR, ['.im', .9, .16], ['.im', .14, .6], ['.im', .8, .97]], out: 'R' } },
  ways:   { d: { stops: [['R', 'b1.35'], [.62, 'b.48']], out: .33 }, m: { stops: [['R', .5]], out: 'R' } },
  lead:   { tab: 1, d: { stops: [['.im', .1, '-30px'], ['.im', .09, .34], ['.im', .5, .72], ['.im', .9, .92]], out: 'R' }, m: { stops: [...toR, ['.im', .96, .2], ['.im', .86, .66], ['.im', .14, .74], ['.im', .97, .93]], out: 'R' } },
  steps:  { d: { stops: [['.im', .84, .34], ['.im', .8, .66], ['.im', .3, .84], ['.im', .72, .99], [.56, 'b.42']], out: .88 }, m: { stops: [['.im', .94, .5], ['.t', 'R', .3], ['.t', 'R', .9]], out: 'R' } },
  held:   { d: { stops: [['.p1 .im', .86, .1], ['.p1 .im', .2, .42], ['.p1 .im', .86, .74], ['R', .84]], out: 'R' }, m: { stops: [['.t', 'R', .5], ['.p1 .im', .9, .12], ['.p1 .im', .2, .5], ['.p1 .im', .94, .84]], out: 'R' } },
  uni:    { d: { stops: [['R', .3], ['R', 'b1.5'], [.72, 'b.56'], [.2, 'b.42']], out: 'L' }, m: R0 },
  bio:    { d: { stops: [['L', 'b1.5'], [.34, 'b.42'], [.8, 'b.46']], out: 'R' }, m: R0 },
  sheet:  { tab: 1, tail: 1, d: { stops: [['R', '52px'], ['R', .3], ['R', .7]] }, m: { stops: [['R', '46px'], ['R', .2], ['.st', 'R', .92]] } },
  gate:   { tab: 1, d: { stops: [['R', '60px'], ['R', .5]], out: 'R' }, m: { stops: [...toR, ['R', .7]], out: 'R' } },
  honey:  { d: R0, m: R0 },
  wall:   { d: { stops: [[.5, 'g.48'], [.1, 'g.62'], ['L', 'g1.5'], ['L', .7]], out: 'L' }, m: R0 },
  dts:    { tab: 1, d: { stops: [['.im', .9, .1], ['.im', .82, .46], ['.im', .1, .74], ['.im', .93, .96]], out: 'R' }, m: { stops: [['R', '62px'], ['R', .5]], out: 'R' } },
  river:  { d: { stops: [['L', .5]], out: 'L' }, m: R0 },
  women:  { d: { stops: [[.5, 'g.48'], [.9, 'g.62'], ['R', 'g1.5'], ['R', .6]], out: 'R' }, m: R0 },
  ptr:    { d: { stops: [['R', .5]], out: 'R' }, m: R0 },
  stage:  { tab: 1, d: { stops: [['.im', .16, '-34px'], ['.im', .06, .16], ['.im', .07, .42], ['.im', .5, .66], ['.im', .86, .84]], out: 'R' }, m: { stops: [...toR, ['.im', .6, '-17px'], ['.im', .07, .12], ['.im', .08, .42], ['.im', .5, .66], ['.im', .88, .84]], out: 'R' } },
  flam:   { d: R0, m: R0 },
  ritual: { d: { stops: [['.im', .86, .06], ['.im', .87, .5], ['.im', .74, .86], ['.p1', .5, 'b.5']], out: 'L' }, m: { stops: [['.im', .95, .3], ['.im', .74, .8], ['.im', .98, .97], ['.t', 'R', .5]], out: 'R' } },
  films:  { d: { stops: [['L', .3]], out: 'L' }, m: R0 },
  host:   { d: { stops: [['L', 'b1.5'], [.34, 'b.4'], [.8, 'b.44']], out: 'R' }, m: R0 },
  me:     { tab: 1, d: { stops: [['.im', .93, .06], ['.im', .86, .44], ['.im', .14, .66], ['.im', .95, .9]], out: 'R' }, m: { stops: [...toR, ['.im', .92, .12], ['.im', .86, .44], ['.im', .12, .7], ['.im', .86, .96]], out: 'R' } },
  quote:  { loop: 1, d: { stops: [[.8, .2], [.79, .44], [.91, .54], [.93, .38], [.81, .33], [.79, .6]], out: 'R' }, m: { stops: [[.62, '54px'], [.24, '120px'], [.4, '186px'], [.6, '120px'], ['R', '270px'], ['R', .8]], out: 'R' } },
  find:   { d: { stops: [['R', 'b1.1']], out: .9 }, m: R0 },
};
const svgs = $$('.ribbon[data-rb]'), NS = 'http://www.w3.org/2000/svg';
const N = v => v.toFixed(1); let parts = [], tip = 0, pour = 0, amp = 0, vel = 0, last = scrollY, raf = 0, t0 = 0;

// a smooth line through the stops, vertical where it crosses into the next section
function line(pts, L, { photo, loop, soft } = {}) {
  const n = pts.length, S = []; let y = -1e9;
  const d = i => { const p = pts[Math.max(0, i - 1)], q = pts[Math.min(n - 1, i + 1)], o = pts[i];
    if (pts[i][2]) return pts[i][2];
    if (i < 2 && photo) return [pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]].map(v => v * (i ? 1.5 : 1));
    if (i === 0 || i === n - 1) { const e = Math.abs(i ? o[1] - p[1] : q[1] - o[1]); return [0, soft ? Math.max(50, e * 1.2) : Math.max(210, e * .9)]; }
    if (loop) return [(q[0] - p[0]) * .5, (q[1] - p[1]) * .5];
    return [0, 1].map(c => (p[c] - o[c]) * (q[c] - o[c]) >= 0 ? 0 : (q[c] - p[c]) * .55); };
  for (let i = 0; i < n - 1; i++) { const a = pts[i], b = pts[i + 1], U = d(i), V = d(i + 1), far = Math.hypot(b[0] - a[0], b[1] - a[1]), cap = (t, own) => own ? t : t.map(c => c * Math.min(1, 1.5 * far / (Math.hypot(...t) || 1))), u = cap(U, a[2]), v = cap(V, b[2]), k = Math.min(900, Math.max(6, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 9)));
    for (let j = i ? 1 : 0; j <= k; j++) { const t = j / k, t2 = t * t, t3 = t2 * t, f = c => (2 * t3 - 3 * t2 + 1) * a[c] + (t3 - 2 * t2 + t) * u[c] + (-2 * t3 + 3 * t2) * b[c] + (t3 - t2) * v[c], x = f(0), yy = f(1), q = S.at(-1); if (q) L += Math.hypot(x - q.x, yy - q.y); y = Math.max(y, yy); S.push({ x, y: yy, L, my: y }); } }
  return S;
}
function measure() {
  const m = small.matches, W = m ? 9 : 17; let px = null, len = 0; parts = [];
  for (const svg of svgs) {
    const R = ROUTES[svg.dataset.rb], r = R[m ? 'm' : 'd'], sec = svg.parentNode, B = sec.getBoundingClientRect(), w = B.width, h = B.height, top = B.top + scrollY;
    const pad = parseFloat(getComputedStyle(document.documentElement).fontSize) && parseFloat(getComputedStyle($('.wrap,.hero-t', sec)).paddingLeft), gut = Math.max(9, pad * (m ? .4 : .42) + (w > 1600 && svg.dataset.rb !== 'hero' ? (w - 1600) / 2 : 0));
    const X = (v, box) => v === 'R' ? w - gut : v === 'L' ? gut : box ? box.left - B.left + v * box.width : v * w, vp = parseFloat(getComputedStyle($('.wrap,.hero-t', sec)).paddingTop), vb = parseFloat(getComputedStyle($('.wrap,.hero-t', sec)).paddingBottom), Y = (v, o = 0, t = 1) => typeof v !== 'string' ? o + v * t : v[0] === 'g' ? v.slice(1) * vp : v[0] === 'b' ? h - v.slice(1) * vb : o + parseFloat(v);
    const spot = s => { if (typeof s[0] === 'string' && s[0].length > 1) { const b = $(s[0], sec).getBoundingClientRect(); return [X(s[1], b), Y(s[2], b.top - B.top, b.height)]; } return [X(s[0]), Y(s[1], 0, h)]; };
    const part = { svg, top, h, strands: [], auto: !parts.length, from: len }, ph = $('.hero-ph img', sec);
    if (ph) { // start exactly where the ribbon in the photograph leaves the picture, then part
      const b = ph.getBoundingClientRect(), iw = +ph.getAttribute('width'), ih = +ph.getAttribute('height'), k = Math.max(b.width / iw, b.height / ih), nw = iw * k, nh = ih * k, x = f => b.right - B.left - (1 - f) * nw, y = f => b.bottom - B.top - (1 - f) * nh;
      const w0 = nw * .0205, grow = nh * .065, A = [x(.8958), y(.935)], P = [x(.8898), y(1)], doors = $$('.door', sec), boxes = doors.map(d => { const b = d.getBoundingClientRect(); return { l: b.left - B.left, r: b.right - B.left, t: b.top - B.top, b: b.bottom - B.top, h: b.height }; });
      const dps = doors.map(d => { const b = $('.dp', d).getBoundingClientRect(); return { t: b.top - B.top, h: b.height }; }), out = m ? w - 12 : w - gut, together = m ? [[w - gut - 12, P[1] + (boxes[0].t - P[1]) * .4], [out, boxes[0].t - 6]] : [];
      const add = (pts, W, tail, spin) => part.strands.push({ S: line(pts, 344, { photo: true }), W, w0, grow, start: 344, hold: 1, tail, spin });
      doors.forEach((d, i) => { const b = boxes[i];
        if (m) add([A, P, ...together, ...(i ? [[out, b.t - 12, [0, 40]]] : []), [out - 25, b.t + b.h * .5, [0, b.h * .7]], [out - 25, b.t + b.h * .78, [0, 12]]], 7.5, 1, i * 90);
        else { const pr = parseFloat(getComputedStyle(d).paddingRight), dx = b.r - (i < 3 ? pr * .52 : pr * .72), e = dps[i], fall = b.t - P[1]; add([A, [...P, [-10, fall * (1 + .5 * i)]], [dx, b.t + 24, [0, fall * (1.9 - .25 * i)]], [dx - 5, (b.t + e.t) / 2 + 20], [dx, e.t + e.h * .56, [2, 30]]], 13, 1, 130 + i * 170); } });
      add([A, P, ...together, ...(m ? [] : [[out, boxes[3].t + 10, [0, 260]]]), [out, h]], m ? 8.5 : 13); px = out; len = part.strands.at(-1).S.at(-1).L;
    } else {
      let pts = [[px, 0]];
      if (R.tab) { const t = $('.tabs .tab[aria-current],.more .tab[aria-current]').getBoundingClientRect(); pts = [[t.left - B.left + t.width / 2, 0]]; }
      pts.push(...r.stops.map(spot));
      if (r.end) { const b = $(r.end, sec).getBoundingClientRect(), ex = b.left - B.left + b.width / 2, ey = b.top - B.top; if (!m) pts.push([(pts[0][0] + ex) / 2, ey * .42]); pts.push([ex, ey]); }
      else if (!R.tail) { pts.push([X(r.out), h]); }
      px = pts.at(-1)[0]; const S = line(pts, len, { loop: R.loop, soft: R.tab }); len = S.at(-1).L;
      part.strands.push({ S, W, hold: R.tab, end: !!r.end, tail: R.tail });
    }
    part.to = Math.max(...part.strands.map(s => s.S.at(-1).L)); parts.push(part);
    while ($$('g', svg).length < part.strands.length) { const g = document.createElementNS(NS, 'g'); g.innerHTML = '<path class="r-s"/><path class="r-b"/><path class="r-f"/>'; svg.prepend(g); }
    svg.strands = part.strands;
  }
}
const turn = L => Math.cos(L / 150 + 1.1 * Math.sin(L / 390));   // how much of its face the ribbon shows
function draw(p) {
  p.done = true;
  p.strands.forEach((s, k) => {
    const lim = p.auto ? p.from + (p.to - p.from) * pour : 1e9, y = p.auto ? 1e9 : tip - p.top;
    let n = s.S.findIndex(q => q.my > y || q.L > lim); const whole = n < 0; if (!whole) p.done = false; else n = s.S.length;
    const S = s.S, A = calm ? 0 : amp * (small.matches ? .45 : 1), out = { f: '', b: '' }, sh = [[], []]; let side = [], other = [], face = null, a, b, c;
    const flush = () => { if (side.length > 1) out[face] += 'M' + side.join('L') + 'L' + other.reverse().join('L') + 'Z'; side = []; other = []; };
    for (let i = 0; i < n; i++) { const q = S[i], nx = S[Math.min(S.length - 1, i + 1)], pv = S[Math.max(0, i - 1)]; let tx = nx.x - pv.x, ty = nx.y - pv.y; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const co = turn(q.L + (s.spin ? s.spin * Math.min(1, (q.L - s.start) / 260) : 0)), f = co > 0 ? 'f' : 'b'; let hw = s.W / 2 * Math.max(s.w0 ? .34 : .16, Math.abs(co));
      if (s.w0) { const e = q.L - s.start, t = Math.min(1, e / 175); hw = (s.w0 / 2 * (1 - t) + hw * t) * Math.min(1, .3 + .7 * e / s.grow); }
      if (s.tail) hw = Math.max(hw, s.W * .5 * Math.max(0, 1 - (S.length - i) / 14));
      const dx = A * Math.sin((q.y + p.top) / 120 + amp * .05) * (s.hold ? Math.min(1, i / 14) : 1) * (s.end ? Math.min(1, (S.length - i) / 20) : 1), x = q.x + dx, u = -ty * hw, v = tx * hw;
      a = N(x + u) + ' ' + N(q.y + v); b = N(x - u) + ' ' + N(q.y - v); c = [x, q.y, u, v, tx, ty];
      if (face && f !== face) { side.push(a); other.push(b); flush(); } face = f; side.push(a); other.push(b); sh[0].push(N(x + u + 3) + ' ' + N(q.y + v + 5)); sh[1].push(N(x - u + 3) + ' ' + N(q.y - v + 5)); }
    if (s.tail && whole && c) { const [x, y, u, v, tx, ty] = c, e = s.W * 1.15; flush(); out[face] += `M${a}L${N(x + u + tx * e)} ${N(y + v + ty * e)}L${N(x + tx * e * .25)} ${N(y + ty * e * .25)}L${N(x - u + tx * e)} ${N(y - v + ty * e)}L${b}Z`; } else flush();
    const [shp, bk, fr] = p.svg.childNodes[k].children; bk.setAttribute('d', out.b); fr.setAttribute('d', out.f); shp.setAttribute('d', sh[0].length > 1 ? 'M' + sh[0].join('L') + 'L' + sh[1].reverse().join('L') + 'Z' : '');
  });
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
const goal = () => { const max = document.documentElement.scrollHeight - innerHeight; return calm ? 1e9 : scrollY + innerHeight * (.72 + .3 * Math.min(1, scrollY / Math.max(1, max))); };
function frame(now) {
  raf = 0; const g = goal(); t0 ||= now; pour = calm ? 1 : Math.min(1, (now - t0) / 1700); pour = pour < 1 ? 1 - (1 - pour) ** 2 : 1;
  if (g > tip) tip += Math.max(1, (g - tip) * .13); if (g > tip + 3 * innerHeight) tip = g - innerHeight;
  vel += -amp * .055; vel *= .93; amp += vel; if (Math.abs(amp) < .06 && Math.abs(vel) < .06) amp = vel = 0;
  const a = scrollY - 120, b = scrollY + innerHeight + 120;
  for (const p of parts) if ((p.top < b && p.top + p.h > a) || (p.top + p.h <= a && !p.done)) draw(p);
  let out = false; if (flap) { if (tip >= slitAt && loose < 1) { since ||= now; loose = Math.min(1, (now - since) / 1100); out = loose < 1; } if (slitAt < b && slitAt > a - 200) tail(); }
  if (tip < g - 1 || amp || vel || pour < 1 || out) raf = requestAnimationFrame(frame);
}
const kick = () => { raf ||= requestAnimationFrame(frame); };
function relay() { measure(); if (flap) tail(); parts.forEach(draw); kick(); }
if (svgs.length) {
  addEventListener('scroll', () => { const d = scrollY - last; last = scrollY; if (!calm) vel = Math.max(-3.2, Math.min(3.2, vel + d * .012)); kick(); }, { passive: true });
  let t; const later = () => { clearTimeout(t); t = setTimeout(relay, 90); };
  new ResizeObserver(later).observe(document.body); addEventListener('load', relay); document.fonts?.ready.then(relay); relay();
}

/* ---------- dates that have passed move to the last ones ---------- */
{ const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Toronto' });
  $$('.dates').forEach(b => { const next = $(':scope > .next', b), rest = $(':scope > .last', b); $$('.date', next).forEach(d => { if (d.dataset.end < today) { $('.da', d)?.remove(); rest ? rest.prepend(d) : d.remove(); } }); if (!next.children.length) { next.hidden = true; $('.none', b).hidden = false; } }); }

/* ---------- prints people have chosen, kept on their own device ---------- */
const slips = $('.slips'), KEY = 'sarah-prints'; let chosen = [], qty = {}, pos = { d: {}, m: {} };
const NAMES = slips ? JSON.parse(slips.dataset.names) : {}, PRICE = slips ? +slips.dataset.price : 0;
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { chosen = s.chosen.filter(i => NAMES[i]); qty = s.qty || {}; pos = { d: s.pos?.d || {}, m: s.pos?.m || {} }; } } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ chosen, qty, pos })); } catch {} }, many = id => qty[id] || 1;
const money = n => new Intl.NumberFormat(D.lang + '-CA', { style: 'currency', currency: D.cur, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n), fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]), src = (id, w = 560) => `${BASE}img/honey-${id}-${w}.webp`;
const total = () => { const n = chosen.reduce((s, id) => s + many(id), 0); return { n, price: money(PRICE), total: money(n * PRICE) }; };
const wall = $('.wall'), hung = $('.hung'), bar = $('.pickbar');
function toggle(id, on = !chosen.includes(id)) { chosen = chosen.filter(i => i !== id); if (on) chosen.push(id); else { delete pos.d[id]; delete pos.m[id]; delete qty[id]; } save(); paint(); }
const size = () => small.matches ? { k: 'm', w: 46, h: 62, x0: 3, x1: 43, mid: 21 } : { k: 'd', w: 96, h: 56, x0: 5, x1: 70, mid: 22 };
function place() { // a loose hang around eye level, unless they moved a print themselves
  const z = size(), n = chosen.length, cols = z.k === 'm' ? (n < 2 ? 1 : n < 5 ? 2 : 3) : n < 4 ? n : n === 4 ? 2 : n < 10 ? 3 : 4, rows = Math.ceil(n / cols), gx = 13.8, gy = 10;
  chosen.forEach((id, i) => { const b = $(`[data-id="${id}"]`, hung); if (!b) return; const r = Math.floor(i / cols), inRow = r === rows - 1 ? n - r * cols : cols, c = i % cols, at = pos[z.k][id] || [(z.x0 + z.x1) / 2 - (inRow * gx - 1.8) / 2 + c * gx, Math.max(2.4, z.mid - (rows * gy - 2) / 2) + r * gy + (c % 2 ? 1.1 : 0)]; b.style.setProperty('--x', at[0].toFixed(2)); b.style.setProperty('--y', at[1].toFixed(2)); });
}
function hang() {
  $$('button', hung).forEach(b => { if (!chosen.includes(b.dataset.id)) b.remove(); });
  for (const id of chosen) if (!$(`[data-id="${id}"]`, hung)) { const b = make('button', { type: 'button' }, make('img', { src: src(id), alt: '', draggable: false })); b.dataset.id = id; b.setAttribute('aria-label', NAMES[id]); b.setAttribute('aria-describedby', 'draghelp'); hung.append(b); }
  place();
}
const move = (b, x, y) => { const z = size(), at = [Math.max(0, Math.min(z.w - 12, x)), Math.max(0, Math.min(z.h - 14, y))]; b.style.setProperty('--x', at[0].toFixed(2)); b.style.setProperty('--y', at[1].toFixed(2)); pos[z.k][b.dataset.id] = at; };
const xy = b => ['--x', '--y'].map(p => +b.style.getPropertyValue(p));
if (hung) {
  let drag = null;
  hung.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; const [x, y] = xy(b); drag = { b, x, y, px: e.clientX, py: e.clientY, u: hung.clientWidth / size().w }; b.setPointerCapture(e.pointerId); hung.append(b); });
  hung.addEventListener('pointermove', e => { if (drag) move(drag.b, drag.x + (e.clientX - drag.px) / drag.u, drag.y + (e.clientY - drag.py) / drag.u); });
  for (const t of ['pointerup', 'pointercancel']) hung.addEventListener(t, () => { if (drag) save(); drag = null; });
  hung.addEventListener('keydown', e => { const b = e.target.closest('button'), d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!b) return; if (d) { e.preventDefault(); const [x, y] = xy(b); move(b, x + d[0], y + d[1]); save(); } if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); const n = b.nextElementSibling || b.previousElementSibling; toggle(b.dataset.id, false); (n || $('.wclear')).focus(); } });
  small.addEventListener('change', place);
  $('.wclear').addEventListener('click', () => { chosen = []; qty = {}; pos = { d: {}, m: {} }; save(); paint(); });
  $$('.wcol input').forEach(i => { i.addEventListener('change', () => { $('.wallbox').dataset.w = i.value; }); if (i.checked) $('.wallbox').dataset.w = i.value; });
  $$('.print .pickb').forEach(b => b.addEventListener('click', () => toggle(b.closest('.print').dataset.id)));
  let near = false; new IntersectionObserver(es => { wall.near = es.at(-1).isIntersecting; near = [wall, $('.book')].some(e => e.near); bar.hidden = near || !chosen.length; }, { rootMargin: '0px 0px -45% 0px' }).observe($('.wallbox')); // the bar goes once the wall itself is in view
  new IntersectionObserver(es => { $('.book').near = es[0].isIntersecting; bar.hidden = wall.near || $('.book').near || !chosen.length; }).observe($('.book'));
}
const chips = ul => ul.replaceChildren(...chosen.map(id => { const b = make('button', { type: 'button', className: 'chipx' }, make('span', { className: 'vh', textContent: slips.dataset.remove + ' ' }), NAMES[id] + (many(id) > 1 ? ` × ${many(id)}` : '')); b.addEventListener('click', () => { toggle(id, false); ($('button', ul) || ul.closest('section').querySelector('a,button')).focus({ preventScroll: true }); }); return make('li', {}, b); }));
// in the letter each print has its own number of copies. One fewer than one takes it out
const counts = ul => ul.replaceChildren(...chosen.map((id, i) => { const n = many(id), S = slips.dataset, step = (d, sign, label) => { const b = make('button', { type: 'button', textContent: sign }); b.dataset.q = d; b.setAttribute('aria-label', `${label} ${NAMES[id]}`); b.addEventListener('click', () => { if (n + d < 1) toggle(id, false); else { qty[id] = Math.min(99, n + d); save(); paint(); } ($(`li:nth-child(${Math.min(i + 1, chosen.length)}) [data-q="${d}"]`, ul) || $('a', slips)).focus({ preventScroll: true }); }); return b; };
  return make('li', {}, make('img', { src: src(id), alt: '' }), make('span', { className: 'sn2', textContent: NAMES[id] }), step(-1, '−', n > 1 ? S.less : S.remove), make('b', { textContent: n }), step(1, '+', S.more)); }));
function paint() {
  const t = total();
  $$('.print').forEach(p => { const on = chosen.includes(p.dataset.id), b = $('.pickb', p); b.setAttribute('aria-pressed', on); b.firstChild.textContent = on ? b.dataset.chosen : b.dataset.choose; });
  if (hung) { hang(); $('.wempty').hidden = !!t.n; $('.wclear').hidden = $('.wall .tag').hidden = !t.n; const s = t.n ? fill(t.n === 1 ? wall.dataset.one : wall.dataset.many, t) : ''; $('.wsum').textContent = s; chips($('.chips')); bar.hidden = !t.n || wall.near || $('.book').near; $('.pbn').textContent = s; }
  if (slips) {
    const p = $('.picked'), q = chosen.map(i => (FR ? `«\u00a0${NAMES[i]}\u00a0»` : `“${NAMES[i]}”`) + (many(i) > 1 ? ' ' + fill(p.dataset.copies, { n: many(i) }) : '')); p.dataset.none ??= p.textContent;
    const and = p.dataset.and, list = q.length < 2 ? q[0] : q.slice(0, -1).join(', ') + ` ${and} ` + q.at(-1); p.textContent = q.length ? fill(q.length === 1 ? p.dataset.one : p.dataset.many, { list }) : p.dataset.none;
    counts($('ul', slips)); $('.meta', slips).textContent = t.n ? fill(slips.dataset.meta, t) : '';
  }
}

/* ---------- on a phone a series is a row that slides ---------- */
$$('.row').forEach(r => { const t = $('[data-row]', r), items = [...t.children], out = $('.rn', r), [prev, next] = $$('.rnav button', r); let at = 0;
  const x = i => items[i].offsetLeft - items[0].offsetLeft, see = () => { const max = t.scrollWidth - t.clientWidth; at = t.scrollLeft > max - 4 && max > 0 ? items.length - 1 : items.reduce((b, _, i) => Math.abs(x(i) - t.scrollLeft) < Math.abs(x(b) - t.scrollLeft) ? i : b, 0); out.textContent = fill(out.dataset.t, { i: at + 1, n: items.length }); prev.disabled = at === 0; next.disabled = at === items.length - 1; };
  for (const b of [prev, next]) b.addEventListener('click', () => { const i = Math.max(0, Math.min(items.length - 1, at + +b.dataset.d)); t.scrollTo({ left: x(i), behavior: calm ? 'auto' : 'smooth' }); });
  t.addEventListener('scroll', see, { passive: true }); new ResizeObserver(see).observe(t); see(); });

/* ---------- the letter ----------
   What someone types stays in this browser tab, so changing the language, opening another page or pressing Back never loses it. */
const DRAFT = 'sarah-letter', recall = () => { try { return JSON.parse(sessionStorage.getItem(DRAFT)) || {}; } catch { return {}; } }, keep = o => { try { sessionStorage.setItem(DRAFT, JSON.stringify(o)); } catch {} };
const form = $('.letter');
if (form) {
  const F = form.elements, kind = () => form.querySelector('[name=kind]:checked')?.value || '', has = (e, k) => e.dataset.k.split(' ').includes(k || 'none'), fields = [...F].filter(i => i.name && i.name !== 'kind');
  const show = k => { if (k) form.querySelector(`[name=kind][value=${k}]`).checked = true; $$('[data-k]', form.closest('section')).forEach(e => { e.hidden = !has(e, kind()); }); { const post = F.how.selectedIndex === 2; $('.town', form).hidden = !post; $('.fs', form).hidden = post; } F.more.placeholder = kind() ? F.more.dataset.ph : F.more.dataset.none; if (kind()) $('.kinds', form).classList.remove('bad'); };
  const store = picked => { const o = recall(); o.f = {}; for (const i of fields) { const v = i.matches('select') ? i.selectedIndex : i.value; if (v) o.f[i.name] = v; } if (picked) { o.k = { ...o.k, [D.page]: kind() }; o.last = kind(); } keep(o); };
  form.addEventListener('change', e => { if (e.target.name === 'kind' || e.target.name === 'how') show(); store(e.target.name === 'kind'); });
  form.addEventListener('input', e => { e.target.classList.remove('bad'); store(); });
  $$('[data-kind]:not(form)').forEach(a => a.addEventListener('click', () => { show(a.dataset.kind); if (a.dataset.pick) { const [n, i] = a.dataset.pick.split(':'); F[n].selectedIndex = +i; } store(true); }));
  const q = new URLSearchParams(location.search), about = q.get('about'), draft = recall(), known = k => k && [...F.kind].some(i => i.value === k) ? k : '';
  for (const i of fields) { const v = draft.f?.[i.name]; if (v) { if (i.matches('select')) i.selectedIndex = v; else i.value = v; } }
  for (const n of ['org', 'count', 'month']) if (q.get(n)) F[n].value = q.get(n);
  // which subject: the link, what they chose on this page, what the page is about, what they last chose
  paint(); show(known(about) || known(draft.k?.[D.page]) || form.dataset.kind || known(draft.last)); if (q.size) store(); addEventListener('pageshow', () => show());
  $$('.line', form).forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true', s = b.textContent, v = F.more.value; F.more.value = on ? (v.trim() ? v.trim() + ' ' : '') + s : v.replace(s, '').replace(/ {2,}/g, ' ').trim(); b.setAttribute('aria-pressed', on); store(); }));
  const lit = () => $$('.line', form).forEach(b => b.setAttribute('aria-pressed', F.more.value.includes(b.textContent))); F.more.addEventListener('input', lit); lit();
  const read = n => { let s = ''; for (const c of n.childNodes) { if (c.nodeType === 3) { s += c.data; continue; } if (c.nodeType !== 1 || c.hidden) continue; if (c.matches('.alt')) { const before = c.previousElementSibling; if (before.hidden || !$('input', before).value.trim()) s += '.'; } /* the full stop of a line whose last blank is empty */ else if (c.matches('input,select,textarea')) s += c.value.trim(); else if ('opt' in c.dataset) { const i = $('input,select', c), off = i.closest('[hidden]'); if (!off && i.value.trim()) s += read(c); } else s += read(c); } return s; };
  const text = () => $$('.body > p', form).filter(p => !p.hidden).map(p => read(p).replace(/[ \n]+/g, ' ').replace(/ ([.,])/g, '$1').replace(/([?!.])\.$/, '$1').trim()).filter(Boolean).join('\n\n');
  const copy = async s => { try { await navigator.clipboard.writeText(s); return true; } catch { return false; } }, area = s => make('textarea', { value: s, readOnly: true });
  const ready = st => { if (!kind()) { const k = $('.kinds', form); k.classList.add('bad'); st.textContent = D.needkind; k.focus({ preventScroll: true }); k.scrollIntoView({ block: 'center' }); return false; } const need = [F.name, F.contact]; if (kind() === 'print' && F.how.selectedIndex === 2) need.splice(1, 0, F.town); const bad = need.filter(i => !i.value.trim()); st.replaceChildren(); if (!bad.length) return true; bad.forEach(i => i.classList.add('bad')); st.textContent = D.need; bad[0].focus(); return false; };
  form.noValidate = true;
  form.addEventListener('submit', async e => { // opens their email app with the letter written and keeps a copy for people who use webmail
    e.preventDefault(); const st = $('.status', form); if (!ready(st)) return;
    const msg = text(), subject = `${$('[name=kind]:checked + span', form).textContent} (${F.name.value.trim()})`, ok = await copy(msg);
    st.append((ok ? D.mailed : D.mailedraw) + ' ', make('a', { href: 'mailto:' + D.email, textContent: D.email })); if (!ok) st.append(area(msg));
    const a = make('a', { href: `mailto:${D.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg.replace(/\n/g, '\r\n'))}` }); form.append(a); a.click(); a.remove();
  });
  $('.ig', form).addEventListener('click', async () => { const st = $('.status', form); if (!ready(st)) return; const msg = text(), href = 'https://ig.me/m/' + D.ig, ok = await copy(msg), l = make('a', { href, target: '_blank', rel: 'noopener', textContent: D.igopen });
    if (ok) { st.append(D.igdone + ' ', l); open(href, '_blank', 'noopener'); } else { const t = area(msg); st.append(D.igfail, t, l); t.select(); } });
}
$$('.copy').forEach(b => b.addEventListener('click', async () => { const p = document.getElementById(b.dataset.of), l = b.firstChild, was = l.textContent; try { await navigator.clipboard.writeText(p.textContent); l.textContent = b.dataset.copied; setTimeout(() => { l.textContent = was; }, 1800); } catch { getSelection().selectAllChildren(p); } }));

/* ---------- the one-page sheet ---------- */
const sheet = $('.fill');
if (sheet) { const link = $('.toletter'), base = link.getAttribute('href').split('#')[0], was = recall(); for (const i of sheet.elements) if (was.f?.[i.name]) i.value = was.f[i.name];
  const up = () => { const q = new URLSearchParams(base.split('?')[1] || ''), o = recall(); o.f ||= {}; let any = false; for (const i of sheet.elements) { const v = i.value.trim(), out = $(`[data-f=${i.name}]`); out.textContent = v && out.dataset.l ? `${v} ${out.dataset.l.toLowerCase()}` : v; if (v) { q.set(i.name, v); o.f[i.name] = v; any = true; } else delete o.f[i.name]; } keep(o); $('.pf').hidden = !any; link.href = base.split('?')[0] + (q.size ? '?' + q : '') + '#write'; };
  sheet.addEventListener('input', up); sheet.addEventListener('submit', e => e.preventDefault()); up(); $('.printer').addEventListener('click', () => print()); }

/* ---------- pictures at full size ---------- */
const lb = $('.lb'), shots = $$('.shot');
if (lb) { let i = 0; const im = $('img', lb), pk = $('.lbpick', lb), state = () => { const id = shots[i].dataset.print; pk.hidden = !id; if (id) { const b = $(`.print[data-id="${id}"] .pickb`), on = chosen.includes(id); pk.textContent = on ? b.dataset.chosen : b.dataset.choose; pk.setAttribute('aria-pressed', on); } };
  const go = n => { i = (n + shots.length) % shots.length; const s = shots[i]; im.src = s.dataset.full; im.alt = $('img', s).alt; lb.style.background = s.dataset.c + ''; lb.style.background = `color-mix(in srgb, ${s.dataset.c} 22%, #0f0b0a)`; $('p', lb).textContent = s.dataset.cap; state(); };
  shots.forEach((s, n) => s.addEventListener('click', () => { go(n); lb.showModal(); })); $('.lbn', lb).addEventListener('click', e => { const d = e.target.dataset.d; if (d === '0') lb.close(); else if (d === 'pick') { toggle(shots[i].dataset.print); state(); } else if (d) go(i + +d); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); }); let x0; im.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); im.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) go(i + (d < 0 ? 1 : -1)); }); lb.addEventListener('close', () => { shots[i].focus({ preventScroll: true }); shots[i].scrollIntoView({ block: 'nearest' }); }); }
})();
/* ---------- notes for Sarah, only in a preview. build.mjs leaves this file out of the live site ---------- */
(() => { const nb = document.querySelector('.notes'), all = s => document.querySelectorAll(s); if (!nb) return;
  const set = on => { document.body.classList.toggle('noting', on); all('.note').forEach(n => { n.hidden = !on; }); nb.textContent = on ? nb.dataset.off : nb.dataset.on; nb.setAttribute('aria-pressed', on); };
  let on = new URLSearchParams(location.search).has('notes');
  if (on) { set(true); all('a[href]').forEach(a => { const h = a.getAttribute('href'); if (/^\.\.?\//.test(h) && !/\.(ics|pdf)/.test(h)) a.setAttribute('href', h.replace(/(#.*)?$/, '?notes$1')); }); }
  nb.addEventListener('click', () => { on = !on; set(on); });
})();
