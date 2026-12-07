export const slugify = text =>
  text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function hashString(text) {
  let hash = 2166136261
  for (const character of text) {
    hash ^= character.charCodeAt(0)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export function seededRandom(seed) {
  let state = typeof seed === 'string' ? hashString(seed) : seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

export const pick = (random, list) => list[Math.floor(random() * list.length)]
export const between = (random, min, max) => min + Math.floor(random() * (max - min + 1))

export const formatKwd = amount => `${amount.toFixed(3)} KWD`

export const sortAlphabetically = (items, getName = item => item.name) =>
  [...items].sort((first, second) =>
    getName(first).localeCompare(getName(second), 'en', { numeric: true, sensitivity: 'base' }))

export const formatShortKwd = amount => `${parseFloat(amount.toFixed(3))} KWD`
