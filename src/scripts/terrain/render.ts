/// <reference types="@vgpu/wgsl/wgsl-types" />
import { draw, frame, init, surface } from "vgpu"
import waves from "./terrain.wgsl"

export async function mount(canvas: HTMLCanvasElement, onLost: () => void) {
  const gpu = await init({ powerPreference: "low-power" })
  try {
    const target = surface(gpu, canvas, {
      alphaMode: "premultiplied",
      clearColor: [0, 0, 0, 0],
      dpr: Math.min(devicePixelRatio, 1.6),
    })
    const water = draw(gpu, {
      shader: waves,
      vertices: 6,
      instances: 360 * 90,
      blend: "alpha",
      set: { p: { control: [0, 0, 0, 0], tone: [0, 0, 0, 0] } },
    })
    await water.compile(target)
    gpu.lost.then(onLost)
    return (control: number[], tone: number[]) => {
      water.set({ p: { control, tone } })
      frame(gpu, (f) => f.pass(target, water))
    }
  } catch (error) {
    gpu.dispose()
    throw error
  }
}
