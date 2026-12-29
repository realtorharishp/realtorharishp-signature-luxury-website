/* Seasonal theme (Texas time): Christmas December 1 to 25, New Year December 26 to January 15, then off. */
(function () {
  var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date())
  var get = function (t) { return +p.find(function (x) { return x.type === t }).value }
  var m = get('month'), d = get('day')
  if (!(m === 12 || (m === 1 && d <= 15))) return
  document.documentElement.classList.add('holiday')
  var christmas = m === 12 && d <= 25
  var year = get('year') + (m === 12 ? 1 : 0)
  if (!christmas) document.documentElement.classList.add('newyear')

  function closed() { try { return sessionStorage.getItem('holidayBar') === 'closed' } catch (e) { return false } }
  function greeting() {
    if (closed()) return
    var bar = document.createElement('div')
    bar.className = 'holidayBar'
    bar.textContent = christmas ? 'Merry Christmas and happy holidays from Harish Patel' : 'Happy New Year ' + year + ' from Harish Patel'
    var x = document.createElement('button')
    x.type = 'button'; x.setAttribute('aria-label', 'Close greeting'); x.innerHTML = '&times;'
    x.onclick = function () { bar.remove(); try { sessionStorage.setItem('holidayBar', 'closed') } catch (e) {} }
    bar.appendChild(x)
    document.body.insertBefore(bar, document.body.firstChild)
  }

  function lights() {
    var nav = document.querySelector('.navbar, header.top')
    if (!nav || nav.querySelector('.holidayLights')) return !!nav
    var colors = christmas ? ['#c8203a', '#e6b93c', '#1f7a55', '#f4ead0'] : ['#e6b93c', '#f6e7b4', '#c9cfdb', '#d4a017'], wire = 'M0 2', bulbs = ''
    for (var i = 0; i < 40; i++) {
      var x = i * 60
      wire += ' Q' + (x + 30) + ' 18 ' + (x + 60) + ' 2'
      bulbs += '<g class="b"><rect x="' + (x + 27) + '" y="9" width="6" height="5" fill="#26332d"/><ellipse cx="' + (x + 30) + '" cy="20" rx="5" ry="7" fill="' + colors[i % 4] + '"/></g>'
    }
    var el = document.createElement('div')
    el.className = 'holidayLights'; el.setAttribute('aria-hidden', 'true')
    el.innerHTML = '<svg viewBox="0 0 2400 30"><path d="' + wire + '" fill="none" stroke="#b8963a" stroke-width="2"/>' + bulbs + '</svg>'
    // First child, because the menu script treats the last child as the button area.
    nav.insertBefore(el, nav.firstChild)
    return true
  }

  function snow() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    var c = document.createElement('canvas'), g = c.getContext('2d'), w, h, flakes = []
    c.className = 'holidaySnow'; c.setAttribute('aria-hidden', 'true')
    document.body.appendChild(c)
    function size() {
      w = c.width = innerWidth; h = c.height = innerHeight
      var n = Math.min(70, Math.round(w / 16))
      while (flakes.length < n) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.4, s: 18 + Math.random() * 34, p: Math.random() * 6 })
      flakes.length = n
    }
    size(); addEventListener('resize', size)
    var last = 0
    requestAnimationFrame(function tick(t) {
      var dt = Math.min((t - last) / 1000, 0.05); last = t
      if (scrollY > h) return requestAnimationFrame(tick)
      g.clearRect(0, 0, w, h)
      g.fillStyle = 'rgba(255,255,255,.9)'; g.shadowColor = 'rgba(40,80,70,.55)'; g.shadowBlur = 3
      flakes.forEach(function (f) {
        f.y += f.s * dt; f.x += Math.sin(t / 1400 + f.p) * 10 * dt
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w }
        g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill()
      })
      requestAnimationFrame(tick)
    })
  }

  // Home page only: a short set of fireworks, then it stops.
  function fireworks() {
    if (location.pathname !== '/' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    var c = document.createElement('canvas'), g = c.getContext('2d'), w, h, sparks = [], left = 12, next = 0.6, clock = 0, last = 0
    var gold = ['#f0c94f', '#fff3c4', '#ffffff', '#e8b04a']
    c.className = 'holidaySnow'; c.setAttribute('aria-hidden', 'true')
    document.body.appendChild(c)
    function size() { w = c.width = innerWidth; h = c.height = innerHeight }
    size(); addEventListener('resize', size)
    function burst() {
      var wide = w > 768, x = w * (wide ? 0.5 + Math.random() * 0.45 : 0.15 + Math.random() * 0.7), y = h * (0.22 + Math.random() * 0.26)
      var n = wide ? 64 : 40, power = (wide ? 190 : 120) * (0.75 + Math.random() * 0.5), color = gold[left % 4]
      for (var i = 0; i < n; i++) {
        var a = i / n * 6.283, v = power * (i % 2 ? 1 : 0.6)
        sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color: color })
      }
    }
    requestAnimationFrame(function tick(t) {
      var dt = Math.min((t - last) / 1000, 0.05); last = t; clock += dt
      if (left && clock > next) { left--; next = clock + 0.7 + Math.random() * 0.8; burst() }
      g.clearRect(0, 0, w, h)
      sparks = sparks.filter(function (s) { return s.life > 0 })
      sparks.forEach(function (s) {
        var px = s.x, py = s.y, drag = 1 - 1.5 * dt
        s.vx *= drag; s.vy = s.vy * drag + 46 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt / 1.7
        g.globalAlpha = Math.sqrt(Math.max(s.life, 0)); g.strokeStyle = s.color; g.lineWidth = 2.6; g.lineCap = 'round'
        g.beginPath(); g.moveTo(px - s.vx * 0.14, py - s.vy * 0.14); g.lineTo(s.x, s.y); g.stroke()
      })
      g.globalAlpha = 1
      if (left || sparks.length) requestAnimationFrame(tick); else c.remove()
    })
  }

  function start() {
    greeting(); if (christmas) snow(); else fireworks()
    if (lights()) return
    var o = new MutationObserver(function () { if (lights()) o.disconnect() })
    o.observe(document.body, { childList: true, subtree: true })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start()
})()
