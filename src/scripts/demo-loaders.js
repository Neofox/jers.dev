export const demoLoaders = {
  meet: () => import("../demos/pivo-meet.js"),
  cs: () => import("../demos/cs.js"),
  cloud: () => import("../demos/cloud.js"),
  gleamstral: () => import("../demos/gleamstral.js"),
  beamo: () => import("../demos/beamo.js"),
  coaches: () => import("../demos/coaches.js"),
  kaltoe: () => import("../demos/kaltoe.js"),
  translater: () => import("../demos/translater.js"),
  neoharness: () => import("../demos/neoharness.js"),
  enhansAct: () => import("../demos/enhans-act.js"),
  enhansWorkflow: () => import("../demos/enhans-workflow.js"),
  enhansCompare: () => import("../demos/enhans-compare.js"),
  enhansRecorder: () => import("../demos/enhans-recorder.js"),
}

// These standalone experiments have no catalog entry or server-side reaction.
export const galleryLoaders = {
  ...demoLoaders,
  air: () => import("../demos/bedroom-air.js"),
  schema: () => import("../demos/jscheam.js"),
}
