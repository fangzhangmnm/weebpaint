// GPT-6（小版本、变体未知）· Codex · 2026-12-29
// Mirror the grouping of scripts/gen-shortcuts-doc.mjs, using both release locales.
export function shortcutsFromSource(input, strings) {
  const start = input.indexOf('export const KEYBOARD_SHORTCUTS')
  const end = input.indexOf('\n];',start)
  if (start < 0 || end < 0) throw Error('Missing KEYBOARD_SHORTCUTS')
  const table = input.slice(start,end)
  const rows = [...table.matchAll(/\{\s*combo:\s*"([^"]+)",\s*desc:\s*"([^"]+)",\s*category:\s*"([^"]+)"/g)]
  if (rows.length < 20 || rows.length !== table.match(/\bcombo:/g)?.length)
    throw Error('Keyboard binding syntax changed')
  const groups = new Map()
  for (const [,key,action,category] of rows) {
    if (!groups.has(category)) groups.set(category,new Map())
    const actions = groups.get(category)
    if (!actions.has(action)) actions.set(action,new Set())
    actions.get(action).add(key)
  }
  return [...groups].map(([category,actions])=>({
    title:strings[category],
    actions:[...actions].map(([action,keys])=>({keys:[...keys],label:strings[action]}))
  }))
}
