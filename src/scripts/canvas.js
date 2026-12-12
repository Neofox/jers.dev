// Draw in CSS pixels on a high-density backing store.
export function ctxOf(node) {
  const w = node.clientWidth,
    h = node.clientHeight
  if (!w || !h) return null
  const ratio = Math.min(2, Math.max(1.5, devicePixelRatio || 1)),
    x = Math.round(w * ratio),
    y = Math.round(h * ratio)
  if (node.width !== x || node.height !== y) {
    node.width = x
    node.height = y
  }
  const c = node.getContext("2d")
  c.setTransform(x / w, 0, 0, y / h, 0, 0)
  c.clearRect(0, 0, w, h)
  return c
}
