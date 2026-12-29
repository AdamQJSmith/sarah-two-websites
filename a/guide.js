// The clips, the ribbons and Sarah's answers. Answers stay in this browser until she sends them herself. Nothing goes to a server.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches
  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {} } catch { return {} } }, save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true } catch { return false } }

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
    const o = s.getBoundingClientRect(), b = k.getBoundingClientRect(), x = b.left + b.width / 2 - o.left, y = b.top + b.height * .39 - o.top, W = Math.max(13, Math.min(26, o.width / 40)), h1 = $('.hero h1').getBoundingClientRect(), right = o.width - Math.max(14, o.width * .035), clear = $('.hero .lead').getBoundingClientRect().bottom - o.top + 14
    s.innerHTML = ribbon([[right - W, -40], [right, (h1.top - o.top) * .8], [right - W * .3, clear - 70], [right - (right - x) * .3, clear + (y - clear) * .35], [x + b.width * .3, y - 4], [x, y]], W, .4) + $$('.pair .ph-h').map((e, i) => { const r = e.getBoundingClientRect(), tx = r.left + r.width / 2 - o.left, ty = r.top - o.top + 30; return ribbon([[x, y], [x + (tx - x) * .3, y + (ty - y) * .42], [x + (tx - x) * .82, y + (ty - y) * .52], [tx, ty]], W, i * 2 + .5) }).join('')
  }
  draw(); document.fonts?.ready.then(draw); let w = innerWidth; new ResizeObserver(draw).observe(document.body); addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; draw() } })

  // answers. The two guides share them, so the same question is never asked twice.
  const A = load('sarah-answers'), C = load('sarah-choice'), site = document.body.dataset.site
  const given = (x) => x && x.v && x.v.trim() && (x.ok || !x.eg || x.v.trim() !== x.eg.trim())
  const block = (x) => `${x.ask}\n${x.v.trim()}`
  const done = (k) => given(A[k])
  const message = () => {
    if (site) { const mine = $$('.q[data-q]').map((e) => e.dataset.q), yes = mine.filter(done), no = mine.filter((k) => !done(k)); return `Hi Adam, here are my answers for “${document.body.dataset.name}”.\n\n${yes.length ? yes.map((k) => block({ ...A[k], ask: $(`.q[data-q="${k}"]`).dataset.ask })).join('\n\n') : 'I haven’t answered anything yet.'}${no.length ? `\n\nNot answered yet:\n${no.map((k) => '• ' + $(`.q[data-q="${k}"]`).dataset.ask).join('\n')}` : ''}` }
    const f = $('[data-choice]'), p = f.pick.value ? $('input:checked', f) : null, all = Object.values(A).filter(given), l = ['Hi Adam,']
    if (p) l.push(p.value === 'unsure' ? 'I’m not sure yet which website feels like me.' : `The website that feels like me is “${p.dataset.name}”.`)
    if (f.take.value.trim()) l.push(`From the other one I’d take:\n${f.take.value.trim()}`); if (f.change.value.trim()) l.push(`I’d change:\n${f.change.value.trim()}`)
    if (all.length) l.push('My answers from the guides:', ...all.map(block)); return l.join('\n\n')
  }
  const paint = () => {
    for (const a of $$('.list a')) { const ks = a.dataset.for.split(' ').filter(Boolean), n = ks.filter((k) => !done(k)).length; a.classList.toggle('done', !n); a.nextElementSibling.textContent = n ? `${n} ${n === 1 ? 'question' : 'questions'}${n < ks.length ? ' left' : ''}` : 'Answered' }
    const t = $('.tally'); if (t) { const all = $$('.q[data-q]'), n = all.filter((e) => done(e.dataset.q)).length; t.textContent = n ? `You’ve answered ${n} of ${all.length}. You can send them now and do the rest later.` : `There are ${all.length} questions. You can send a few now and do the rest later.` }
    const m = $('.with'), n = Object.values(A).filter(given).length; if (m) { m.hidden = !n; m.textContent = `Your ${n === 1 ? 'answer' : n + ' answers'} from the guides will be in the message too.` }
    for (const o of $$('.out')) o.value = message()
  }
  let warned = false; const keep = (k, v) => { if (!save(k, v) && !warned) { warned = true; $$('.said').forEach((s) => (s.textContent = 'This browser can’t save your answers. Send them before you close the page.')) } paint() }
  for (const e of $$('.q[data-q]')) {
    const k = e.dataset.q, t = $('textarea', e), ok = $('.ok', e), eg = e.dataset.eg || '', tag = $('.note b', e)
    const see = () => { const x = A[k], own = x && x.v.trim() && x.v.trim() !== eg.trim(); if (ok) { ok.setAttribute('aria-pressed', !!(x && x.ok)); ok.hidden = !!own && !x.ok } if (tag) tag.hidden = !!(own || (x && x.ok)) }
    if (A[k] && A[k].v != null) t.value = A[k].v
    t.addEventListener('input', () => { A[k] = { v: t.value, eg, ask: e.dataset.ask }; keep('sarah-answers', A); see() })
    if (ok) ok.onclick = () => { const on = ok.getAttribute('aria-pressed') !== 'true'; if (on && !t.value.trim()) t.value = eg; A[k] = { v: t.value, eg, ask: e.dataset.ask, ok: on }; keep('sarah-answers', A); see() }
    see()
  }
  const f = $('[data-choice]')
  if (f) { if (C.pick) $$('input[name=pick]', f).forEach((i) => (i.checked = i.value === C.pick)); for (const n of ['take', 'change']) f[n].value = C[n] || ''; const s = () => { C.pick = f.pick.value; C.take = f.take.value; C.change = f.change.value; keep('sarah-choice', C) }; f.addEventListener('input', s); f.addEventListener('change', s) }
  for (const f of $$('form')) f.addEventListener('submit', (e) => e.preventDefault())
  for (const box of $$('.send')) {
    const said = (t) => { const s = $('.said', box); s.textContent = ''; setTimeout(() => (s.textContent = t), 30) }
    const copy = async () => { const t = message(), o = $('.out', box); o.value = t; try { await navigator.clipboard.writeText(t); said('Copied. Paste it in a message to Adam.') } catch { $('details', box).open = true; o.focus(); o.select(); let yes = false; try { yes = document.execCommand('copy') } catch {} said(yes ? 'Copied. Paste it in a message to Adam.' : 'Copy the text below and paste it in a message to Adam.') } }
    $('[data-copy]', box).onclick = copy
    $('[data-send]', box).onclick = async () => { const t = message(); if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ text: t }); said('Thank you, Sarah.') } catch (e) { if (e.name !== 'AbortError') copy() } } else copy() }
  }
  paint()
  // the same answer open in two tabs stays the same in both
  addEventListener('storage', (e) => { if (e.key === 'sarah-answers' || e.key === 'sarah-choice') { if (!document.hasFocus()) location.reload() } })
})()
