import { galleryLoaders } from "./demo-loaders.js"
import { paintTiles } from "./project-icons.js"
import { uiText as t } from "../demos/demo-locale.js"
import { demoPortraitItems } from "../data/project-visuals.js"
import { selectAnalyticsStudy, watchDemoInteraction } from "./analytics.js"

const gallery = document.querySelector("#page-intro")
const sections = Array.from(gallery.querySelectorAll(".collection"))
const tabs = Array.from(gallery.querySelectorAll(".collections a"))
const players = Array.from(document.querySelectorAll(".demo-player"))
const title = document.title
let active = null
let cleanup
let revision = 0

async function launch(player) {
  const ticket = ++revision
  const stage = player.querySelector("[data-player]")
  const key = stage.dataset.player
  // Don't flash a loading message for modules already in the browser cache.
  stage.replaceChildren()
  const waiting = setTimeout(() => {
    if (revision === ticket) stage.textContent = t("Loading demo…", "데모를 불러오는 중…")
  }, 180)
  try {
    const { mount } = await galleryLoaders[key]()
    if (revision !== ticket) return
    let dispose
    function start() {
      dispose?.()
      dispose = mount(stage)
      const reset = stage.querySelector("[data-demo-reset]")
      reset?.addEventListener("click", () => {
        start()
        stage.querySelector("[data-demo-reset]")?.focus({ preventScroll: true })
      })
    }
    start()
    const stopTracking = watchDemoInteraction(stage)
    cleanup = () => {
      stopTracking()
      dispose?.()
      stage.replaceChildren()
    }
    const itemId = demoPortraitItems[key]
    if (itemId) stage.dataset.openItem = itemId
    if (itemId) document.dispatchEvent(new CustomEvent("portrait:trigger", { detail: { action: "open_demo", itemId } }))
  } catch {
    if (revision !== ticket) return
    const retry = document.createElement("button")
    retry.className = "button button-outline"
    retry.textContent = t("Try opening the demo again", "데모 다시 열기")
    retry.onclick = () => launch(player)
    stage.replaceChildren(retry)
  } finally {
    clearTimeout(waiting)
  }
}

// Warm a single demo on intent. Only launch() mounts it or records an interaction.
if (!navigator.connection?.saveData && !navigator.connection?.effectiveType?.includes("2g")) {
  for (const link of document.querySelectorAll('a[href^="#demo/"]')) {
    const player = players.find(node => link.hash === "#demo/" + node.dataset.caseStudy)
    if (!player) continue
    const key = player.querySelector("[data-player]").dataset.player
    const warm = () => galleryLoaders[key]().catch(() => {})
    for (const event of ["pointerenter", "focus"]) link.addEventListener(event, warm, { once: true })
  }
}

function render(initial = false) {
  const hash = location.hash.slice(1)
  const player = players.find((node) => "demo/" + node.dataset.caseStudy === hash)
  if (player && player === active) return
  const last = active?.dataset.caseStudy
  if (active) {
    revision++
    cleanup?.()
    cleanup = null
    active.hidden = true
  }
  active = player
  gallery.hidden = Boolean(player)
  if (player) {
    player.hidden = false
    const heading = player.querySelector("h1")
    document.title = heading.textContent + " — " + title
    selectAnalyticsStudy(player.dataset.caseStudy)
    launch(player)
    if (!initial) heading.focus({ preventScroll: true })
  } else {
    document.title = title
    selectAnalyticsStudy(null)
    // Old links to a project or employer still select its collection.
    const target = document.getElementById(hash)
    const section = target?.closest(".collection") ?? sections[0]
    sections.forEach((node, i) => {
      node.hidden = node !== section
      if (node === section) tabs[i].setAttribute("aria-current", "true")
      else tabs[i].removeAttribute("aria-current")
    })
    paintTiles(section, sections.indexOf(section))
    if (last) {
      const entry = document.getElementById(last)?.querySelector(".entry")
      const focusTarget = entry && !entry.closest("[hidden]") ? entry : tabs[sections.indexOf(section)]
      focusTarget.focus({ preventScroll: true })
    }
  }
  window.scrollTo({ top: 0, behavior: "instant" })
  if (!player) {
    const target = document.getElementById(hash)
    const entry = target?.matches("li") ? target : document.getElementById(last)
    if (entry && !entry.closest("[hidden]")) entry.scrollIntoView({ block: "nearest" })
  }
}

// Do not let a second press of the active tab jump past the navigation.
for (const tab of tabs)
  tab.addEventListener("click", (event) => {
    if (location.hash === tab.hash) event.preventDefault()
  })
window.addEventListener("hashchange", () => render())
new ResizeObserver(() => {
  const section = sections.find((s) => !s.hidden)
  if (!gallery.hidden && section) paintTiles(section, sections.indexOf(section))
}).observe(gallery)
render(true)
