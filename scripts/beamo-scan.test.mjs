import assert from "node:assert/strict"
import test from "node:test"
import { createRoomScan } from "../src/demos/beamo-scan.js"

test("scan stays anchored while orbiting, clipping and returning to the same camera", () => {
  // Read the actual projected pixels before the optional glow pass.
  let frames = 0,
    pixels
  const ctx = {
    createImageData: (width, height) => ({ width, height, data: new Uint8ClampedArray(width * height * 4) }),
    putImageData(image) {
      frames++
      pixels = image.data.slice()
    },
  }
  const canvas = {
    getContext: () => ctx,
    ownerDocument: { createElement: () => ({ getContext: () => null }) },
  }
  const slab = {
    id: 1,
    faces: [
      [
        [0, 0, 0],
        [1, 0, 0],
        [1, 1, 0],
        [0, 1, 0],
      ],
    ],
  }
  const camera = { pos: [0.5, 0.5, 1], fwd: [0, 0, -1], right: [1, 0, 0], up: [0, 1, 0], focal: 80 }
  const scan = createRoomScan(canvas, [slab], () => true, 0.05)
  const draw = (options = {}, limits = [1, 1, 1]) => scan.draw({ ...camera, ...options }, 100, 100, limits)
  draw()
  const original = pixels
  assert(original.some(Boolean))
  draw()
  assert.equal(frames, 1, "the ruler can move without redrawing the room")
  draw({}, [0.5, 1, 1])
  assert(pixels.some(Boolean))
  assert(!pixels.some((v, i) => v && Math.floor(i / 4) % 200 > 103), "right half is clipped")
  draw({ fwd: [0, 0, 1] })
  assert(!pixels.some(Boolean), "no points behind the camera")
  draw()
  assert.deepEqual(pixels, original)
})
