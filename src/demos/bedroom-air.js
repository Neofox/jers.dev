import { demoShell } from "./shared.js"
import { uiText as label } from "./demo-locale.js"
import { ctxOf } from "../scripts/canvas.js"
export function mount(stage) {
  const $ = (selector, root) => root.querySelector(selector)
  stage.innerHTML = demoShell(
    "air",
    "Bedroom Air",
    '<div class="sensor"><div class="cap">' +
      label("Overnight CO₂", "야간 CO₂") +
      '</div><div class="airhead"><div><strong></strong> <span>ppm</span></div><span class="hour"></span><button aria-pressed="false">' +
      label("Compare nights", "전날과 비교") +
      '</button></div><p class="overlay"></p><canvas role="img" aria-label="' +
      label("Simulated overnight carbon dioxide readings", "야간 이산화탄소 예시 측정값") +
      '"></canvas><input aria-label="' +
      label("Time of night", "시간") +
      '" type="range" min="0" max="96" value="61"><div class="airhead"><span>23:00</span><span>03:00</span><span>07:00</span></div>' +
      "</div>",
  )
  const el = stage.querySelector(".sensor")
  const { sin, cos } = Math,
    tau = Math.PI * 2
  const slider = $("input", el),
    compare = $("button", el),
    canvas = $("canvas", el)
  function plot() {
    const c = ctxOf(canvas)
    if (!c) return
    const w = canvas.clientWidth,
      h = canvas.clientHeight,
      n = Number(slider.value)
    const series = (t, d) =>
      Math.round(
        540 +
          780 * (1 - Math.exp(-t * 0.023)) -
          (d ? 130 : 0) +
          sin(t * 0.14 + d) * 28 +
          cos(t * 0.41 + d) * 10 -
          Math.max(0, t - (d ? 68 : 78)) * (d ? 12 : 18),
      )
    const compareOn = compare.getAttribute("aria-pressed") === "true"
    $(".overlay", el).style.visibility = compareOn ? "visible" : "hidden"
    $(".overlay", el).textContent = label("– –  Previous night · ", "– –  전날 밤 · ") + series(n, 1) + " ppm"
    const xx = (i) => 2 + ((w - 4) * i) / 96,
      yy = (v) => h - 13 - ((v - 370) / 980) * (h - 36)
    const minutes = (23 * 60 + n * 5) % 1440
    $(".hour", el).textContent =
      String(Math.floor(minutes / 60)).padStart(2, "0") + ":" + String(minutes % 60).padStart(2, "0")
    $("strong", el).textContent = series(n, 0)
    slider.setAttribute("aria-valuetext", $(".hour", el).textContent + ", " + series(n, 0) + " ppm")
    c.strokeStyle = "#ceeaf322"
    c.lineWidth = 1
    for (let j = 1; j <= 4; j++) {
      c.beginPath()
      c.moveTo(0, (h * j) / 5)
      c.lineTo(w, (h * j) / 5)
      c.stroke()
    }
    for (let d = 0; d <= +(compare.getAttribute("aria-pressed") === "true"); d++) {
      c.beginPath()
      for (let j = 0; j <= 96; j++) c.lineTo(xx(j), yy(series(j, d)))
      c.setLineDash(d ? [4, 5] : [])
      c.lineWidth = 2
      c.strokeStyle = d ? "#c2abff" : "#74efc6"
      c.stroke()
      if (!d) {
        const g = c.createLinearGradient(0, 0, 0, h)
        g.addColorStop(0, "#73f6c751")
        g.addColorStop(1, "#73f6c700")
        c.lineTo(w, h)
        c.lineTo(0, h)
        c.fillStyle = g
        c.fill()
      }
    }
    c.setLineDash([])
    c.lineWidth = 1
    c.strokeStyle = "#defcff85"
    c.beginPath()
    c.moveTo(xx(n), 4)
    c.lineTo(xx(n), h)
    c.stroke()
    c.fillStyle = "#fff"
    c.beginPath()
    c.arc(xx(n), yy(series(n, 0)), 4, 0, tau)
    c.fill()
  }
  slider.oninput = plot
  compare.onclick = () => {
    compare.setAttribute("aria-pressed", String(compare.getAttribute("aria-pressed") !== "true"))
    plot()
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    pick(e)
  }
  function pick(e) {
    slider.value = Math.round((96 * (e.clientX - canvas.getBoundingClientRect().left)) / canvas.clientWidth)
    plot()
  }
  canvas.onpointermove = (e) => {
    if (e.buttons) pick(e)
  }
  const ro = new ResizeObserver(plot)
  ro.observe(canvas)
  plot()
  return () => ro.disconnect()
}
