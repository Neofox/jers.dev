import assert from "node:assert/strict"
import test from "node:test"
import { collections } from "../src/data/work.ts"
import { demoLoaders, galleryLoaders } from "../src/scripts/demo-loaders.js"
import { demoPortraitItems } from "../src/data/project-visuals.js"

const entries = collections.flatMap((group) => group.entries)

test("Gallery links are unique, translated and reach every working demo", async () => {
  const ids = entries.map((entry) => entry.slug)
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(entries.flatMap((item) => (item.demo ? [item.demo] : [])).sort(), Object.keys(galleryLoaders).sort())
  for (const item of entries) {
    assert.ok(item.topic[0] && item.topic[1] && item.description[0] && item.description[1], item.slug)
    if (item.repository) {
      assert.equal(item.repository, "https://github.com/Neofox/" + item.slug)
      assert.equal(demoPortraitItems[item.demo], undefined)
    } else {
      assert.ok(item.article.startsWith("/"), item.slug)
      if (item.demo) assert.ok(demoLoaders[item.demo] && demoPortraitItems[item.demo], item.slug)
    }
    if (item.demo) assert.equal(typeof (await galleryLoaders[item.demo]()).mount, "function", item.slug)
  }
})
