import { ctxOf } from "./canvas.js"
export function paintTiles(section, group) {
  const { PI, abs, sin, cos } = Math,
    tau = 2 * PI
  section.querySelectorAll("canvas").forEach((canvas, i) => {
    const c = ctxOf(canvas)
    if (!c) return
    const idx = (i + group * 4) % 8,
      kid = canvas.dataset.icon
    const a = ["#76ffd3", "#89bdff", "#c5b1ff", "#ffd997", "#9eeaff", "#efabff", "#ffaca2", "#bfebff"][idx]
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    c.save()
    c.scale(w / 100, h / 100)
    c.fillStyle = a + "11"
    c.fillRect(0, 0, 100, 100)
    c.translate(50, 50)
    c.lineWidth = 1.25
    c.strokeStyle = a
    c.fillStyle = a
    c.lineJoin = "round"
    function circ(x, y, r) {
      c.beginPath()
      c.arc(x, y, r, 0, tau)
      c.stroke()
    }
    function path(points) {
      c.beginPath()
      for (const q of points) c.lineTo(...q)
      c.stroke()
    }
    if (kid === "meet") {
      for (let j = 0; j < 9; j++) {
        c.globalAlpha = 0.3 + j * 0.055
        circ(0, 0, 36 - j * 1.3)
      }
      c.globalAlpha = 1
      path([
        [-7, -13],
        [14, 0],
        [-7, 13],
        [-7, -13],
      ])
      c.fill()
    } else if (kid === "cloud") {
      for (let j = -1; j < 2; j++)
        for (let k = -1; k < 2; k++) {
          c.globalAlpha = 1 - Math.abs(k - j) * 0.31
          c.beginPath()
          c.roundRect(j * 25 - 10, k * 22 - 9, 20, 18, 3)
          c.stroke()
          path([
            [j * 25 - 3, k * 22 - 4],
            [j * 25 + 4, k * 22],
            [j * 25 - 3, k * 22 + 4],
            [j * 25 - 3, k * 22 - 4],
          ])
          c.fill()
        }
    } else if (kid === "cs" || kid === "enhansRecorder") {
      for (let j = -1; j < 2; j++) {
        c.globalAlpha = j === 0 ? 1 : 0.45
        c.beginPath()
        c.roundRect(-34, 22 * j - 8, 68, 16, 4)
        c.stroke()
        circ(-25, j * 22, 3.5)
        path([
          [-15, j * 22],
          [16 + j * 7, j * 22],
        ])
      }
    } else if (kid === "enhansWorkflow" || kid === "supplier") {
      for (let j = -1; j <= 1; j++) {
        c.globalAlpha = j === 0 ? 1 : 0.72
        circ(23 * j, 22 * j, 11)
        circ(23 * j, 22 * j, 7)
        if (j === 1) break
        path([
          [23 * j, 22 * j + 11],
          [23 * j, 22 * (j + 1)],
          [23 * (j + 1) - 11, 22 * (j + 1)],
        ])
      }
    } else if (kid === "enhansCompare" || kid === "rubi") {
      for (let j = 0; j < 8; j++) {
        c.fillStyle = a
        c.globalAlpha = 0.48 + j * 0.065
        c.fillRect(-35 + j * 9, 33 - Math.sin(j * 1.35) * 14 - j * 4 - 23, 6, Math.sin(j * 1.35) * 14 + j * 4 + 23)
      }
    } else if (idx === 0) {
      for (let j = 0; j < 26; j++) {
        c.globalAlpha = 0.23 + 0.65 * abs(sin(j * 0.19))
        path(
          Array.from({ length: 88 }, (_, k) => [
            k - 44,
            (j - 13) * 1.5 + sin(k * 0.081 + j * 0.08) * cos(k * 0.025 - 1) * 15 + sin(k * 0.16 - j * 0.053) * 5,
          ]),
        )
      }
    } else if (idx === 1) {
      c.font = "500 42px Sora, sans-serif"
      c.fillText("A", -34, 2)
      c.fillText("한", -5, 30)
      c.globalAlpha = 0.5
      path([
        [-31, 13],
        [-31, 23],
        [-12, 23],
      ])
      path([
        [9, -25],
        [23, -25],
        [23, -15],
      ])
    } else if (idx === 2) {
      for (let j = 0; j < 8; j++) {
        c.rotate(PI / 4)
        circ(0, 18, 19)
      }
      circ(0, 0, 6)
    } else if (idx === 3) {
      for (let j = 0; j < 40; j++) {
        c.rotate(tau / 40)
        c.globalAlpha = j < 28 ? 1 : 0.21
        c.fillRect(-1.1, -36, 2.2, 11)
      }
      c.globalAlpha = 1
      path([
        [0, -15],
        [0, 0],
        [11, 6],
      ])
    } else if (idx === 4) {
      for (let j = 0; j < 12; j++) {
        c.globalAlpha = 0.4 + j * 0.045
        path([
          [-7 + j * 1.2, -35],
          [32, -16 + j * 3],
          [32, 18],
          [0, 36],
          [-32, 18],
          [-32, -17 + j * 3],
          [-7 + j * 1.2, -35],
        ])
      }
    } else if (idx === 5) {
      c.textAlign = "center"
      c.font = '400 45px "Plex Mono", monospace'
      c.fillText("{ }", 0, 13)
      circ(0, 0, 4)
    } else if (idx === 6) {
      for (let j = -1; j <= 1; j++)
        for (let k = -1; k <= 1; k++) {
          c.globalAlpha = (j + k + 3) / 5
          c.beginPath()
          c.roundRect(j * 24 - 9, k * 24 - 9, 18, 18, 5)
          c.fill()
        }
    } else
      for (let j = 0; j < 18; j++) {
        c.globalAlpha = 0.52
        c.rotate(PI / 18)
        c.beginPath()
        c.ellipse(0, 0, 15, 38, 0, 0, tau)
        c.stroke()
      }
    c.restore()
  })
}
