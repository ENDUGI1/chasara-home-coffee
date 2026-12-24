import { contrast, mix } from '../../lib/color'
import { SKY_KEYFRAMES } from './keyframes'

const NIGHT = '#0a1c2b'
const DARK_INK = '#04141d'
const LIGHT_INK = '#ffffff'

/** Warna benda di siang hari; makin malam makin menyatu dengan gelap. */
const OBJECTS = {
  headland: '#5d8f94',
  roof: '#6d858b',
  roofRib: '#577076',
  mosque: '#4aa08d',
  tree: '#2f6f5c',
  treeDeep: '#235646',
  steel: '#2b4048',
  hull: '#7a4526',
  sail: '#fff8ec',
  wall: '#f3efe4',
}

const GLASS = { night: '#1b4256', day: '#a9d6dd' }

const VISIBLE_AT_NIGHT = 0.16

const objectColors = (daylight) => {
  const amount = VISIBLE_AT_NIGHT + (1 - VISIBLE_AT_NIGHT) * daylight
  return Object.fromEntries(Object.entries(OBJECTS).map(([name, color]) => [name, mix(NIGHT, color, amount)]))
}

const readableInk = (background) =>
  contrast(LIGHT_INK, background) > contrast(DARK_INK, background) ? LIGHT_INK : DARK_INK

const surroundingKeyframes = (hour) => {
  const next = SKY_KEYFRAMES.findIndex((frame) => frame.hour > hour)
  if (next === -1) return [SKY_KEYFRAMES.at(-1), SKY_KEYFRAMES.at(-1)]
  return [SKY_KEYFRAMES[next - 1], SKY_KEYFRAMES[next]]
}

/** Palet lengkap pemandangan untuk satu jam (0–24, boleh pecahan). */
export function skyAt(hour) {
  const [from, to] = surroundingKeyframes(hour)
  const progress = from === to ? 0 : (hour - from.hour) / (to.hour - from.hour)
  const blend = (key) => mix(from[key], to[key], progress)

  const top = blend('top')
  const daylight = from.daylight + (to.daylight - from.daylight) * progress
  const glass = mix(GLASS.night, GLASS.day, daylight)
  const ink = readableInk(top)

  return {
    top,
    horizon: blend('horizon'),
    seaFar: blend('seaFar'),
    seaNear: blend('seaNear'),
    ...objectColors(daylight),
    lamps: Math.max(0, 1 - daylight * 2),
    glass,
    glassInk: readableInk(glass),
    ink,
    isDark: ink === LIGHT_INK,
  }
}
