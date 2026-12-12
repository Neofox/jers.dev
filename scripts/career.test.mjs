import assert from "node:assert/strict"
import test from "node:test"
import { careerChapters } from "../src/data/career.js"
import { collections } from "../src/data/work.ts"

const english = careerChapters("en")
const korean = careerChapters("ko")

test("Both career timelines keep the same chronology, locations and Work links", () => {
  const entries = (roles) => roles.map(({ id, start, end, places, project }) => ({ id, start, end, places, project }))
  assert.deepEqual(entries(korean), entries(english))
  const groups = new Set(collections.map(({ id }) => id))
  for (const [i, role] of english.entries()) {
    if (i) assert.ok(role.start < english[i - 1].start, role.id)
    if (role.project) assert.ok(groups.has(role.project), role.id)
    assert.ok(role.skills.every(Boolean) && korean[i].skills.every(Boolean))
    assert.notDeepEqual(role.skills, korean[i].skills)
  }
})

test("Career dates preserve both 2015 starts and localize same-year and open ranges", () => {
  assert.deepEqual(english.filter((role) => role.year === "2015").map((role) => role.month), ["Nov", "Mar"])
  assert.equal(english.find((role) => role.id === "wcoding").date, "Mar — Nov 2023")
  assert.equal(korean.find((role) => role.id === "wcoding").date, "2023년 3월 — 11월")
  assert.match(english[0].date, / — Present$/)
  assert.match(korean[0].date, / — 현재$/)
})

test("The two cross-border roles offer both countries with different opening scenes", () => {
  const shared = english.filter((role) => role.places.length > 1)
  assert.deepEqual(shared.map((role) => role.id), ["redspher", "flash"])
  for (const role of shared) assert.deepEqual(role.places.toSorted(), ["france", "luxembourg"])
  assert.notEqual(shared[0].places[0], shared[1].places[0])
})
