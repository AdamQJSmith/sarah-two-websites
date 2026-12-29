// The clips and the ribbons.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches

  // clips play while they're on screen. A press stops or starts one. A missing one leaves its words behind.
  const gone = (box, words) => { const p = document.createElement('p'); p.className = 'gone'; p.textContent = words; box.replaceWith(p) }
  for (const box of $$('.clip')) {
    const v = $('video', box), b = document.createElement('button'); let stopped = calm
    v.muted = true; v.controls = false; b.type = 'button'
    b.innerHTML = '<i><svg class="pl" viewBox="0 0 16 16"><path d="M3.5 1.6 14 8 3.5 14.4z"/></svg><svg class="pa" viewBox="0 0 16 16"><path d="M3 2h3.6v12H3zM9.4 2H13v12H9.4z"/></svg></i>'
    const show = () => { b.toggleAttribute('data-on', !v.paused); b.setAttribute('aria-label', (v.paused ? 'Play' : 'Pause') + ' the clip: ' + box.dataset.what) }
    const play = () => v.play().catch(() => {})
    v.addEventListener('play', show); v.addEventListener('pause', show); v.addEventListener('error', () => gone(box, 'This clip is missing. Everything else works.')); show()
    b.onclick = () => { stopped = !v.paused; stopped ? v.pause() : play() }; box.append(b)
    new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); else if (!stopped) play() }, { threshold: .4 }).observe(box)
  }
  for (const v of $$('.film video')) { v.addEventListener('error', () => gone(v, 'The film is missing. Every part still has its own clip below.')); v.addEventListener('play', () => $$('.clip video').forEach((x) => x.pause())) }

  // her ribbon: it turns as it goes, so its width and its colour change along the way
  const curve = (P, k = 40) => { const out = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < k; j++) { const t = j / k, f = (q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); out.push([f(0), f(1)]) } } out.push(P.at(-1)); return out }
  // round arcs through the points, level at every top and bottom
  const arcs = (P) => { const d = (i) => { const o = P[i], a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], v = [0, 1].map((c) => (i && i < P.length - 1 && (a[c] - o[c]) * (b[c] - o[c]) >= 0 ? 0 : b[c] - a[c])), l = Math.hypot(...v) || 1; return v.map((n) => n / l) }, out = [P[0]]
    for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], u = d(i), v = d(i + 1), far = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let j = 1; j <= 40; j++) { const t = j / 40, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((c) => (2 * t3 - 3 * t2 + 1) * a[c] + (t3 - 2 * t2 + t) * u[c] * far + (3 * t2 - 2 * t3) * b[c] + (t3 - t2) * v[c] * far)) } } return out }
  const long = (p) => p.reduce((n, q, i) => (i ? n + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0)
  const ribbon = (P, W, ph, end) => { const pts = end ? P : curve(P), T = end && long(pts), out = [], sh = [[], []]; let L = 0, side = [], other = [], face = null; const flush = () => { if (side.length > 1) out.push(`<path class="${face}" d="M${side.concat(other.reverse()).map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}Z"/>`); side = []; other = [] }
    pts.forEach((p, i) => { const q = pts[Math.min(pts.length - 1, i + 1)], o = pts[Math.max(0, i - 1)]; let x = q[0] - o[0], y = q[1] - o[1]; const l = Math.hypot(x, y) || 1; x /= l; y /= l; if (i) L += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1])
      const c = end ? end.turn(L / T) : Math.cos(L / (W * 7) + 1.1 * Math.sin(L / (W * 17)) + ph), h = W / 2 * Math.max(.2, Math.abs(c)), f = c > 0 ? 'f' : 'b', e = end && i === pts.length - 1 ? W * end.cut : 0, a = [p[0] - y * h + x * e, p[1] + x * h + y * e], z = [p[0] + y * h, p[1] - x * h]; if (end) { sh[0].push([a[0] + 2, a[1] + 4]); sh[1].push([z[0] + 2, z[1] + 4]) } if (face && f !== face) { side.push(a); other.push(z); flush() } face = f; side.push(a); other.push(z) }); flush(); return (end ? `<path class="s" d="M${sh[0].concat(sh[1].reverse()).map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}Z"/>` : '') + out.join('') }
  const draw = () => {
    for (const s of $$('.rib')) { const w = s.clientWidth; const n = innerWidth < 1000 && s.dataset.n; s.innerHTML = ribbon((n || s.dataset.p).split(' ').map((p) => p.split(',').map((v, i) => (v.endsWith('%') ? parseFloat(v) / 100 * (i ? s.clientHeight : w) : +v))), n ? Math.min(20, w * .026) : Math.min(+s.dataset.w, w * .07 + 6), +s.dataset.ph) }
    // the start page: two ribbons come down as one and part, one to each website
    const s = $('.split'); if (s) { const o = s.getBoundingClientRect(), W = Math.max(13, Math.min(26, o.width / 40)), h1 = $('.hero h1').getBoundingClientRect(), right = o.width - Math.max(14, o.width * .035), clear = $('.hero .how').getBoundingClientRect().bottom - o.top, [l, r] = $$('.pair .ph-h').map((e) => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2 - o.left, b.top - o.top] })
      const top = (d) => [[right - W - d, -40], [right - d, (h1.top - o.top) * .8], [right - W * .3 - d * .4, clear - 60]], y = r[1], d = y - clear
      s.innerHTML = ribbon([...top(W * .5), [right - (right - r[0]) * .34, clear + d * .22], [l[0] + (r[0] - l[0]) * .62, clear + d * .5], [l[0] + (r[0] - l[0]) * .12, clear + d * .74], [l[0], l[1] + 30]], W, .4) + ribbon([...top(0), [right - (right - r[0]) * .5, clear + d * .52], [r[0], y + 30]], W, 1.9) }
    // a sheet of paper: one ribbon comes over its top edge and ends loose across the sheet, as on both websites
    for (const e of $$('.thread')) { const b = e.getBoundingClientRect(); if (!b.width) continue; const v = $('.into', e.closest('.petal')), o = v.getBoundingClientRect(), W = b.width < 520 ? 10 : 15, at = (x, y) => [b.left - o.left + x * b.width, b.top - o.top + y * b.height], c = at(.6, 0)
      const P = [[o.width + 20, -6], [o.width - (o.width - c[0]) * .3, c[1] * .42], c, at(.42, .72), at(.19, .26), at(.065, .6)], S = arcs(P), edge = long(S.slice(0, 81)) / long(S)
      v.innerHTML = ribbon(S, W, 0, { cut: .8, turn: (q) => Math.cos(q < edge ? (q - edge) * 5 : (q - edge) / (1 - edge) * 3.75) }) }
  }
  draw(); document.fonts?.ready.then(draw); let w = innerWidth; new ResizeObserver(draw).observe(document.body); addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; draw() } })
})()
