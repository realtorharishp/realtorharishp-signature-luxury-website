/* Seasonal theme: runs December 1 to January 1 (Texas time), then switches itself off. */
(function () {
  var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', month: 'numeric', day: 'numeric' }).formatToParts(new Date())
  var get = function (t) { return +p.find(function (x) { return x.type === t }).value }
  var m = get('month'), d = get('day')
  if (!(m === 12 || (m === 1 && d === 1))) return
  document.documentElement.classList.add('holiday')
  var christmas = m === 12 && d <= 25

  function closed() { try { return sessionStorage.getItem('holidayBar') === 'closed' } catch (e) { return false } }
  function greeting() {
    if (closed()) return
    var bar = document.createElement('div')
    bar.className = 'holidayBar'
    bar.textContent = christmas ? 'Merry Christmas and happy holidays from Harish Patel' : 'Happy New Year from Harish Patel'
    var x = document.createElement('button')
    x.type = 'button'; x.setAttribute('aria-label', 'Close greeting'); x.innerHTML = '&times;'
    x.onclick = function () { bar.remove(); try { sessionStorage.setItem('holidayBar', 'closed') } catch (e) {} }
    bar.appendChild(x)
    document.body.insertBefore(bar, document.body.firstChild)
  }

  function lights() {
    var nav = document.querySelector('.navbar, header.top')
    if (!nav || nav.querySelector('.holidayLights')) return !!nav
    var colors = ['#c8203a', '#e6b93c', '#1f7a55', '#f4ead0'], wire = 'M0 2', bulbs = ''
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

  function start() {
    greeting(); snow()
    if (lights()) return
    var o = new MutationObserver(function () { if (lights()) o.disconnect() })
    o.observe(document.body, { childList: true, subtree: true })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start()
})()
