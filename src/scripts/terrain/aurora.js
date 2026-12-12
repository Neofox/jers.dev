import { ctxOf } from "../canvas.js"
export function mountAurora(home) {
  const art = home.querySelector(".art"),
    $ = (selector) => art.querySelector(selector)
  const { PI, cos, sin, sqrt } = Math,
    tau = 2 * PI
  let seed = 941
  function rand() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const spark = Array.from({ length: 2250 }, () => [rand(), rand(), rand(), rand(), rand()])

  function point(c, x, y, s, a) {
    c.globalAlpha = Math.min(1, Math.max(0, a))
    c.fillRect(x - s * 0.5, y - s * 0.5, s, s)
  }
  function icons() {
    home.querySelectorAll(".choices canvas").forEach((canvas, i) => {
      const c = ctxOf(canvas)
      if (!c) return
      const w = canvas.clientWidth,
        r = w * 0.47
      c.fillStyle = getComputedStyle(canvas).color
      c.strokeStyle = c.fillStyle
      function p(x, y, v = 0.8, size = 0.8) {
        point(c, w * 0.5 + r * x, w * 0.5 + r * y, Math.max(0.55, (w / 50) * size), v)
      }
      if (i === 0) {
        for (let layer = -1; layer <= 1; layer++)
          for (let a = -10; a <= 10; a++)
            for (let b = -10; b <= 10; b++) {
              const edge = Math.abs(a) === 10 || Math.abs(b) === 10
              p((a - b) * 0.044, layer * 0.46 + (a + b) * 0.02, edge ? 0.96 : 0.23 + layer * 0.07, edge ? 1.15 : 0.79)
            }
      }
      if (i === 1) {
        for (let k = 0; k < 20; k++) {
          const u = (k * tau) / 20
          c.beginPath()
          for (let n = 0; n <= 100; n++) {
            const t = (tau * n) / 100
            const ra = 0.65 + 0.235 * cos(u + 3 * t)
            const x = ra * cos(t),
              z = ra * sin(t),
              y = 0.235 * sin(u + 3 * t) + 0.18 * sin(2 * t)
            const b = 0.72 * z + 0.75 * y
            c.lineTo(w * 0.5 + r * (0.89 * x + b * 0.46), w * 0.5 + r * (b * 0.89 - 0.46 * x))
          }
          c.globalAlpha = 0.68
          c.lineWidth = 0.59
          c.stroke()
        }
      }
      if (i === 2) {
        for (let j = 0; j < 22; j++) {
          const phi = (tau * j) / 22
          for (let k = 0; k < 44; k++) {
            const t = (PI * k) / 44,
              rad = sin(t) * (0.73 + 0.17 * cos(3 * phi + 6 * t))
            p(
              rad * cos(phi) + 0.11 * sin(5 * t),
              0.83 * cos(t) + 0.08 * sin(phi * 3) * sin(t),
              0.58 + 0.3 * sin(phi),
              1.14,
            )
          }
        }
      }
      if (i === 3) {
        for (let k = 0; k < 3; k++) {
          const phase = (tau * k) / 3 - PI / 2
          for (let n = 0; n < 6; n++)
            for (let a = 0; a < 62; a++) {
              const t = (a * tau) / 62,
                rad = 0.52 - n * 0.036
              p(0.42 * cos(phase) + rad * cos(t), 0.42 * sin(phase) + rad * sin(t), 1 - n * 0.14, 0.89)
            }
        }
      }
      c.globalAlpha = 1
    })
  }
  const abs = Math.abs
  const aurora = ["#77ffdf", "#28bfae", "#7496ff", "#0d5765", "#dafff0", "#123451", "#0a222e"]

  let ocean = null,
    gpuTried = false
  const bound = (x) => Math.min(1, Math.max(0, x))
  function lamp(c, x, y, r, col, strength) {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, col)
    g.addColorStop(0.33, col + "74")
    g.addColorStop(1, col + "00")
    c.globalAlpha = strength
    c.fillStyle = g
    c.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  function backdrop() {
    const c = ctxOf($(".back"))
    if (!c) return
    const w = art.clientWidth,
      h = art.clientHeight,
      small = home.clientWidth <= 660
    const X = w * (small ? 0.5 : 0.515),
      Y = h * 0.431,
      R = Math.min(h * 0.343, w * 0.317)
    const [ice, tide, pink, deep, star, cloud, sea] = aurora
    const g = c.createLinearGradient(0, 0, 0, h)
    for (const [p, s] of [
      [0, "#07141d00"],
      [0.25, cloud + "60"],
      [0.55, deep],
      [0.69, tide],
      [0.737, sea],
      [1, "#07141d00"],
    ])
      g.addColorStop(p, s)
    c.fillStyle = g
    c.fillRect(0, 0, w, h)
    c.globalCompositeOperation = "lighter"
    lamp(c, X + R * 0.64, Y + R * 0.41, R * 1.8, ice, 0.12)
    lamp(c, X - R * 0.7, Y + R * 0.13, R * 1.4, pink, 0.17)
    lamp(c, X, Y, R * 1.49, tide, 0.15)
    seed = 47119
    const count = Math.ceil(w * 1.7)
    for (let k = 0; k < count; k++) {
      const u = k / count
      const a = 0.24 + 0.31 * u + 0.089 * sin(9 * u) + 0.03 * sin(19 * u)
      const x = u * w,
        dy = h * (a + 0.04 * rand()),
        v = 0.65 + 0.22 * sin(46 * u) + 0.12 * sin(159 * u)
      const light = c.createLinearGradient(x, dy - h * (0.49 + 0.21 * rand()), x, dy)
      light.addColorStop(0, pink + "00")
      light.addColorStop(0.75, tide + "85")
      light.addColorStop(0.96, ice)
      light.addColorStop(1, tide + "00")
      c.fillStyle = light
      c.globalAlpha = (0.009 + 0.095 * rand()) * v * (0.6 + 0.4 * sin(12 * u))
      c.fillRect(x, 0, w / count + 1, dy)
    }
    for (const [a, b, q, d, e] of spark) {
      if (d < 0.38) continue
      const x = a * w,
        y = b * h * 0.716,
        s = 0.22 + q ** 6 * 1.12
      if (d > 0.3 && s > 0.8) lamp(c, x, y, s * 3.4, star, 0.17 * e)
      c.fillStyle = d > 0.6 ? star : ice
      point(c, x, y, s, e * 0.51)
      if (e > 0.985 && q > 0.95) {
        lamp(c, x, y, 9, ice, 0.19)
        c.fillStyle = star
        c.fillRect(x - 0.35, y - 3.8, 0.7, 7.6)
        c.fillRect(x - 2.9, y - 0.35, 5.8, 0.7)
      }
    }
    c.globalCompositeOperation = "source-over"
    c.globalAlpha = 1
    c.save()
    c.beginPath()
    c.rect(0, 0, w, h * 0.724)
    c.clip()
    const orb = c.createRadialGradient(X - R * 0.12, Y + R * 0.24, R * 0.1, X, Y, R)
    for (const [p, col] of [
      [0, deep],
      [0.67, sea],
      [0.87, cloud],
      [0.975, deep],
      [1, tide],
    ])
      orb.addColorStop(p, col)
    c.beginPath()
    c.arc(X, Y, R, 0, tau)
    c.fillStyle = orb
    c.fill()
    c.save()
    c.clip()
    c.globalCompositeOperation = "lighter"
    for (let i = 0; i < 6300; i++) {
      const x = rand() * 2 - 1,
        y = rand() * 2 - 1
      const z = sqrt(Math.max(0, 1 - x * x - y * y)),
        p = x * 7 + y * 2 + sin(y * 7 + z * 4)
      const v = 0.009 + 0.063 * Math.pow(0.5 + 0.5 * cos(p + cos(p * 2 + y * 7) + sin(y * 11 + 3 * z)), 4)
      c.fillStyle = i % 3 === 0 ? ice : pink
      point(c, X + x * R, Y + y * R, rand() * 1.5 + 1, v)
    }
    lamp(c, X + R * 0.73, Y - R * 0.62, R * 0.93, pink, 0.24)
    lamp(c, X - R * 0.71, Y + R * 0.19, R * 0.65, ice, 0.34)
    c.restore()
    c.globalCompositeOperation = "lighter"
    for (const [r, o, l] of [
      [1, 0.065, 10],
      [1, 0.13, 4],
      [1, 0.78, 1.15],
    ]) {
      c.beginPath()
      c.arc(X, Y, R * r, 0, tau)
      c.strokeStyle = ice
      c.lineWidth = l
      c.globalAlpha = o
      c.stroke()
    }
    lamp(c, X - R * 0.88, Y - R * 0.47, R * 0.39, ice, 0.28)
    lamp(c, X + R * 0.88, Y + R * 0.47, R * 0.38, star, 0.31)
    c.globalCompositeOperation = "source-over"
    c.globalAlpha = 1
    c.restore()
    const shore = 0.724 * h
    const portrait = $(".portrait-home")
    portrait.style.setProperty(
      "--shore",
      Math.min(portrait.clientHeight, shore - portrait.offsetTop + portrait.clientHeight / 2) + "px",
    )
    const blend = c.createLinearGradient(0, shore, 0, shore + h * 0.145)
    blend.addColorStop(0, sea)
    blend.addColorStop(1, sea + "00")
    c.fillStyle = blend
    c.fillRect(0, shore, w, h * 0.145)
    for (let j = 0; j < 4; j++) {
      const step = 0.85,
        points = [],
        id = j * 3.71
      let running = 0
      for (let x = -1; x < w + 1; x += step) {
        const t = x / w,
          dist = Math.min(1, abs(t - 0.51) * 2.7)
        running = running * 0.85 + (rand() - 0.5) * 2
        const ridge =
          abs(sin(13 * t + id + sin(t * 5))) * 0.047 +
          0.023 * cos(25 * t + id) +
          abs(cos(41 * t + j)) * 0.025 +
          0.006 * sin(120 * t + id) +
          0.002 * sin(320 * t)
        const ht = (0.035 + 0.045 * (3 - j) + ridge) * (0.22 + dist * 0.83)
        points.push([x, shore - ht * h + running])
      }
      const mountain = c.createLinearGradient(0, h * 0.48, 0, shore)
      mountain.addColorStop(0, [deep, cloud, sea, "#081822"][j])
      mountain.addColorStop(1, [tide, deep, sea, "#060f1a"][j])
      c.fillStyle = mountain
      c.beginPath()
      c.moveTo(-2, shore)
      for (const v of points) c.lineTo(...v)
      c.lineTo(w + 2, shore)
      c.fill()
      c.beginPath()
      for (const v of points) c.lineTo(...v)
      c.globalAlpha = 0.54 - 0.085 * j
      c.strokeStyle = ice
      c.lineWidth = 0.68
      c.stroke()
      c.globalAlpha = 1
      for (let i = 1; i < points.length; i++) {
        const [x, y] = points[i],
          gain = bound((y - points[i - 1][1]) * 0.76)
        if (gain > 0.2) {
          c.globalAlpha = 0.19 * gain
          c.fillStyle = ice
          c.fillRect(x, y, 0.7, rand() * (shore - y) * 0.25)
        }
        if (j > 1 && rand() < 0.25) {
          const py = shore - rand() * (shore - y) * 0.55
          if (rand() < 0.24) lamp(c, x, py, 3, star, 0.37)
          c.fillStyle = rand() > 0.4 ? star : "#ffe1a3"
          point(c, x, py, rand() * 1.35 + 0.4, rand() * 0.94)
        }
        c.globalAlpha = 1
      }
    }
    c.globalCompositeOperation = "lighter"
    lamp(c, X, shore, R * 0.64, ice, 0.28)
    const line = c.createLinearGradient(0, 0, w, 0)
    line.addColorStop(0, ice + "00")
    line.addColorStop(0.51, star)
    line.addColorStop(1, ice + "00")
    c.fillStyle = line
    c.fillRect(0, shore, w, 0.85)
    c.globalAlpha = 1
    c.globalCompositeOperation = "source-over"
  }

  const water = $(".floor"),
    surface = $(".gpu")
  const tint = aurora[0]
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
  let inView = false,
    raf = 0,
    previous = 0,
    elapsed = 0
  let aimX = 0.515,
    aimY = 0.4,
    cx = aimX,
    cy = aimY,
    strength = 0,
    lastTouch = -9999
  let waves = null
  function lakeFrame() {
    const w = art.clientWidth,
      h = art.clientHeight
    if (home.hidden || !w || !h) return
    if (ocean) {
      try {
        ocean([cx, cy, elapsed, strength], [...tint, w])
        if (!water.hidden) water.hidden = true
        return
      } catch {
        loseOcean()
        return
      }
    }
    const fc = ctxOf(water)
    if (!fc) return
    if (!waves) {
      seed = 46197
      waves = Array.from({ length: 78 }, (_, j) => {
        const d = (j / 78) ** 1.57
        return {
          d,
          brightness: (1 - d) ** 1.58,
          points: Array.from({ length: 161 }, (_, k) => {
            const u = (k + rand()) / 161,
              z = rand() ** 3
            return { u, z, phase: rand() * tau, offset: rand() * 0.0025 }
          }),
        }
      })
    }
    const t = elapsed
    fc.fillStyle = aurora[0]
    for (const { d, brightness, points } of waves) {
      const shift = 0.001 + 0.006 * d,
        shine = 0.033 + 0.142 * d
      const m = cos(82 * d - 0.64 * t),
        offset = 0.018 * sin(d * 731)
      for (const { u, z, phase, offset: noise } of points) {
        const x = u + shift * sin(25 * d + 4 * u - t * 0.51)
        const dist = (x - cx) ** 2 + ((d - cy) * 0.23) ** 2
        const glimmer =
          strength > 0.005 && dist < 0.038 ? strength * Math.exp(-115 * dist) * sin(65 * sqrt(dist) - 1.75 * t) : 0
        const swell =
          sin(x * 14 + d * 8 + t * 0.43) * 0.004 +
          cos(x * 26 - 16 * d - t * 0.57) * 0.0025 +
          sin(x * 48 + 33 * d + t * 0.77) * 0.0014
        const y = h * (0.724 + d * (0.29 + swell + noise + glimmer * 0.0006))
        const wave = sin(19 * x + 44 * d + 0.87 * t) + m
        const shimmer = Math.exp(-abs(x - 0.515 + 0.012 * wave + offset) / shine)
        fc.globalAlpha = bound(
          (0.048 + z * 0.26 + shimmer * 0.58) *
            (0.86 + 0.23 * sin(phase + 0.92 * t + wave) + wave * 0.11) *
            brightness +
            brightness * 0.035 * glimmer,
        )
        fc.fillRect(w * x, y, ((1.2 + z * 3.9) * (1 + 1.9 * d) * w) / 365, 0.63 + d)
      }
    }
    fc.globalAlpha = 1
  }
  function loseOcean() {
    ocean = null
    surface.hidden = true
    water.hidden = false
    lakeFrame()
  }
  async function initOcean() {
    if (gpuTried || !navigator.gpu || home.hidden) return
    gpuTried = true
    try {
      ocean = await import("./render").then(({ mount }) => mount(surface, loseOcean))
      lakeFrame()
    } catch {
      loseOcean()
    }
  }
  function paint() {
    if (!home.hidden) {
      backdrop()
      lakeFrame()
      icons()
    }
  }
  function moving() {
    return !home.hidden && inView && !document.hidden && document.documentElement.dataset.motion === "on"
  }
  function animate(now) {
    raf = 0
    if (!moving()) return
    const delta = now - previous
    if (delta >= (ocean ? 32 : 48)) {
      const dt = Math.min(0.1, delta / 1000)
      previous = now
      elapsed += dt
      const ease = 1 - Math.exp(-dt * 4)
      cx += (aimX - cx) * ease
      cy += (aimY - cy) * ease
      strength += ((now - lastTouch < 340 ? 1 : 0) - strength) * (1 - Math.exp(-dt * 3))
      lakeFrame()
    }
    raf = requestAnimationFrame(animate)
  }
  function syncOcean() {
    if (!moving()) {
      cancelAnimationFrame(raf)
      raf = 0
      lastTouch = -9999
      strength = 0
    } else if (!raf) {
      previous = performance.now()
      raf = requestAnimationFrame(animate)
    }
  }
  art.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !moving()) return
    const box = art.getBoundingClientRect(),
      x = (e.clientX - box.left) / box.width,
      y = (e.clientY - box.top) / box.height
    if (y < 0.724 || y > 0.96 || e.target.closest(".skybar")) {
      lastTouch = -9999
      return
    }
    aimX = bound(x)
    aimY = bound((y - 0.724) / 0.291)
    if (strength < 0.01) {
      cx = aimX
      cy = aimY
    }
    lastTouch = performance.now()
  })
  art.addEventListener("pointerleave", () => (lastTouch = -9999))

  new ResizeObserver(paint).observe(home)
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    if (inView) initOcean()
    syncOcean()
  }).observe(art)
  const observer = new MutationObserver(syncOcean)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] })
  observer.observe(home, { attributes: true, attributeFilter: ["hidden"] })
  document.addEventListener("visibilitychange", syncOcean)
  window.addEventListener("pageshow", syncOcean)
  window.addEventListener("pagehide", () => {
    cancelAnimationFrame(raf)
    raf = 0
  })
  paint()
}
