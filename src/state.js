import deepmerge from 'deepmerge'

// Single global state. Any module calls setGlobalState(diff) to deep-merge and re-render.
// Arrays are replaced, not concatenated.
const mergeable = (v) => !!v && typeof v === 'object' && !v.$$typeof
  && /^\[object (Object|Array)\]$/.test(Object.prototype.toString.call(v))
export const merge = (a, b) => deepmerge(a, b, { arrayMerge: (_, src) => src, isMergeableObject: mergeable })

export let globalState = { query: "", category: "All", copied: null }
let render = () => {}
export function wireUpGlobalState(s, set) { globalState = s; render = set }
export function setGlobalState(diff) { globalState = merge(globalState, diff); render(globalState) }
export function setGlobalStateFull(s) { globalState = s; render(s) }
