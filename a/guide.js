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
  const ribbon = (P, W, ph) => { const pts = curve(P), out = []; let L = 0, side = [], other = [], face = null; const flush = () => { if (side.length > 1) out.push(`<path class="${face}" d="M${side.concat(other.reverse()).map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}Z"/>`); side = []; other = [] }
    pts.forEach((p, i) => { const q = pts[Math.min(pts.length - 1, i + 1)], o = pts[Math.max(0, i - 1)]; let x = q[0] - o[0], y = q[1] - o[1]; const l = Math.hypot(x, y) || 1; x /= l; y /= l; if (i) L += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1])
      const c = Math.cos(L / (W * 7) + 1.1 * Math.sin(L / (W * 17)) + ph), h = W / 2 * Math.max(.2, Math.abs(c)), f = c > 0 ? 'f' : 'b', a = [p[0] - y * h, p[1] + x * h], z = [p[0] + y * h, p[1] - x * h]; if (face && f !== face) { side.push(a); other.push(z); flush() } face = f; side.push(a); other.push(z) }); flush(); return out.join('') }
  const draw = () => {
    for (const s of $$('.rib')) { const w = s.clientWidth; const n = innerWidth < 1000 && s.dataset.n; s.innerHTML = ribbon((n || s.dataset.p).split(' ').map((p) => p.split(',').map((v, i) => (v.endsWith('%') ? parseFloat(v) / 100 * (i ? s.clientHeight : w) : +v))), n ? Math.min(20, w * .026) : Math.min(+s.dataset.w, w * .07 + 6), +s.dataset.ph) }
    const s = $('.split'), k = $('.knot .bow'); if (!s || !k) return
    const o = s.getBoundingClientRect(), b = k.getBoundingClientRect(), x = b.left + b.width / 2 - o.left, y = b.top + b.height * .39 - o.top, W = Math.max(13, Math.min(26, o.width / 40)), h1 = $('.hero h1').getBoundingClientRect(), right = o.width - Math.max(14, o.width * .035), clear = $('.hero .how').getBoundingClientRect().bottom - o.top + 14
    s.innerHTML = ribbon([[right - W, -40], [right, (h1.top - o.top) * .8], [right - W * .3, clear - 70], [right - (right - x) * .3, clear + (y - clear) * .35], [x + b.width * .3, y - 4], [x, y]], W, .4) + $$('.pair .ph-h').map((e, i) => { const r = e.getBoundingClientRect(), tx = r.left + r.width / 2 - o.left, ty = r.top - o.top + 30; return ribbon([[x, y], [x + (tx - x) * .3, y + (ty - y) * .42], [x + (tx - x) * .82, y + (ty - y) * .52], [tx, ty]], W, i * 2 + .5) }).join('')
  }
  draw(); document.fonts?.ready.then(draw); let w = innerWidth; new ResizeObserver(draw).observe(document.body); addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; draw() } })
})()
