// Sample the same metre-scale geometry that the ruler raycasts. All variation
// is baked once, so the scan stays fixed in space while the camera moves.
const pitch = 0.023
const clamp = (v) => Math.max(0, Math.min(1, v))
const seam = (v) => Math.abs(v - Math.round(v))

function material(id, face, x, y, z, edge) {
  if (id === 1) {
    // Glazing projects two bands of light across the tile grid.
    const u = x - 0.21 * (4 - y)
    const v = (4 - y) / 1.52
    const pane = Math.min(u - 2, 4 - u, v - 0.9, 2 - v, Math.abs(u - 3) - 0.042, Math.abs(v - 1.62) - 0.032)
    const sun = clamp(0.5 + 19 * pane) * clamp((4.7 - x) * 6)
    const shade = clamp(2.8 * Math.hypot(Math.max(0, Math.abs(x - 4.8) - 0.2), Math.max(0, Math.abs(y - 1.2) - 0.2)))
    const grid = Math.min(seam(2 * x), seam(2 * y)) < 0.024
    const light = (0.47 + 0.53 * shade) * (0.6 + (0.45 * y) / 4 + 0.12 * Math.sin(2 * x + y))
    if (edge < 0.025) return [136, 218, 241]
    if (grid) return [115 + 90 * sun, 174 + 45 * sun, 205 + 30 * sun]
    return [49 * light + 171 * sun, 116 * light + 95 * sun, 163 * light + 40 * sun]
  }
  if (id === 7) {
    const frame = Math.min(edge, Math.abs(x - 3), Math.abs(z - 1.62))
    if (frame < 0.028) return [236, 255, 255]
    if (frame < 0.076) return [22, 68, 95]
    const sky = clamp(z - 0.88 + Math.sin(x * 12 + z * 7) * 0.06)
    return [57 + 132 * sky, 153 + 95 * sky, 255]
  }
  if (id === 6) {
    if (Math.abs(z - 1) < 0.029 && Math.abs(y - 1.39) < 0.1) return [248, 251, 242]
    if (edge < 0.046) return [255, 220, 159]
    const slat = 0.8 + 0.18 * Math.sin(y * 85) + z * 0.07
    return [224 * slat, 141 * slat, 86 * slat]
  }
  if (id === 8) {
    if (edge < 0.021 || Math.abs(z - 0.12) < 0.018) return [174, 237, 247]
    const light = [0.57, 0.82, 0.97, 0.71, 1.18][face] * (0.75 + (0.29 * z) / 2.8)
    return [125 * light, 182 * light, 216 * light]
  }
  if (edge < 0.025 || Math.abs(z - 0.125) < 0.018) return [135, 211, 233]
  // Cool skylight, a warm door reveal, and recessed wall panel joints.
  const north = id === 2
  const along = north || id === 3 ? x : y
  const spill = north ? Math.exp(-Math.max(0, Math.abs(x - 3) - 1) * 2 - Math.abs(z - 1.55)) : 0
  const warm = id === 4 ? Math.exp(-Math.max(0, Math.abs(y - 1.65) - 0.45) * 4 - Math.max(0, z - 2.1) * 4) : 0
  const joint = seam(along / 1.2) < 0.012 || z < 0.12
  const light =
    (joint ? 0.45 : 0.6 + 0.4 * clamp(edge * 2.1)) * (0.54 + (0.48 * z) / 2.8 + 0.075 * Math.cos(along * 5.24))
  return [
    (north ? 56 : 98) * light + 103 * warm + 30 * spill,
    (north ? 166 : 134) * light + 60 * warm + 98 * spill,
    202 * light + 27 * warm + 65 * spill,
  ]
}

function sampleRoom(elements) {
  let seed = 47
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return elements.flatMap((element) =>
    element.faces.map(([o, a, , b], face) => {
      const u = a.map((v, k) => v - o[k])
      const v = b.map((v, k) => v - o[k])
      const width = Math.hypot(...u),
        height = Math.hypot(...v)
      const cols = Math.ceil(width / pitch),
        rows = Math.ceil(height / pitch)
      const points = new Float32Array(rows * cols * 3)
      const rgb = new Uint8ClampedArray(points.length)
      const id = element.id
      let i = 0
      for (let j = 0; j < rows; j++) {
        for (let k = 0; k < cols; k++) {
          const s = (k + 0.1 + random() * 0.8) / cols,
            t = (j + 0.1 + random() * 0.8) / rows
          const x = o[0] + u[0] * s + v[0] * t
          const y = o[1] + u[1] * s + v[1] * t
          const z = o[2] + u[2] * s + v[2] * t
          if (id === 2 && x > 2 && x < 4 && z > 0.9 && z < 2) continue
          if (id === 4 && y > 1.2 && y < 2.1 && z < 2.1) continue
          if (id === 1 && x > 4.6 && x < 5 && y > 1 && y < 1.4) continue
          const edge = Math.min(width * Math.min(s, 1 - s), height * Math.min(t, 1 - t))
          if (edge > 0.03 && random() < 0.08) continue
          const color = material(id, face, x, y, z, edge)
          const gain = 0.7 + random() * 0.54
          points[i] = x
          points[i + 1] = y
          points[i + 2] = z
          for (const channel of color) rgb[i++] = channel * gain
        }
      }
      return { element, points: points.subarray(0, i), rgb }
    }),
  )
}

export function createRoomScan(canvas, elements, visible, near) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return null
  const surfaces = sampleRoom(elements)
  // A downsampled pass softens the gaps between points without blurring their edges.
  const glow = canvas.ownerDocument.createElement("canvas")
  const haze = glow.getContext("2d")
  let frame, depth, previous
  function draw(camera, vw, vh, limits) {
    const { pos, fwd, right, up, focal } = camera
    const ratio = Math.min(2, Math.sqrt(2700000 / (vw * vh)))
    const key = [vw, vh, ratio, ...pos, ...fwd, focal, ...limits].join()
    if (key === previous) return
    previous = key
    const w = Math.round(vw * ratio),
      h = Math.round(vh * ratio)
    if (frame?.width !== w || frame?.height !== h) {
      canvas.width = w
      canvas.height = h
      glow.width = Math.ceil(w / 6)
      glow.height = Math.ceil(h / 6)
      frame = ctx.createImageData(w, h)
      depth = new Float32Array(w * h)
    }
    const pixels = frame.data
    pixels.fill(0)
    depth.fill(Infinity)
    for (const { element, points, rgb } of surfaces) {
      if (!visible(camera, element)) continue
      for (let i = 0; i < points.length; i += 3) {
        if (points[i] > limits[0] || points[i + 1] > limits[1] || points[i + 2] > limits[2]) continue
        const x = points[i] - pos[0],
          y = points[i + 1] - pos[1],
          z = points[i + 2] - pos[2]
        const d = x * fwd[0] + y * fwd[1] + z * fwd[2]
        if (d <= near) continue
        const scale = (focal * ratio) / d
        const sx = w / 2 + scale * (x * right[0] + y * right[1] + z * right[2])
        const sy = h / 2 - scale * (x * up[0] + y * up[1] + z * up[2])
        if (sx < 0 || sy < 0 || sx >= w || sy >= h) continue
        // Keep the closest return per pixel. Distant samples merge, nearby
        // ones separate into individual splats as you walk up to a surface.
        const radius = Math.max(0.58, Math.min(5, scale * pitch * 0.44))
        const x0 = Math.max(0, Math.floor(sx - radius))
        const x1 = Math.min(w, Math.ceil(sx + radius))
        const y0 = Math.max(0, Math.floor(sy - radius))
        const y1 = Math.min(h, Math.ceil(sy + radius))
        const opacity = 255 / (radius * radius + 0.35)
        for (let py = y0; py < y1; py++) {
          const dy = py + 0.5 - sy
          for (let px = x0; px < x1; px++) {
            const offset = py * w + px
            const dx = px + 0.5 - sx
            const alpha = 320 - (dx * dx + dy * dy) * opacity
            if (alpha < 16 || depth[offset] <= d) continue
            depth[offset] = d
            pixels[offset * 4] = rgb[i]
            pixels[offset * 4 + 1] = rgb[i + 1]
            pixels[offset * 4 + 2] = rgb[i + 2]
            pixels[offset * 4 + 3] = alpha
          }
        }
      }
    }
    ctx.putImageData(frame, 0, 0)
    if (haze) {
      haze.globalCompositeOperation = "copy"
      haze.imageSmoothingQuality = "medium"
      haze.drawImage(canvas, 0, 0, glow.width, glow.height)
      ctx.globalCompositeOperation = "destination-over"
      ctx.globalAlpha = 0.68
      ctx.drawImage(glow, 0, 0, w, h)
    }
  }
  return { draw, count: surfaces.reduce((sum, s) => sum + s.points.length / 3, 0) }
}
