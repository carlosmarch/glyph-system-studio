import type { Style } from "./presets"

/**
 * Frosted glass: the portfolio's writing-glyph style. Each body fades from its colour
 * through a softer step to clear, with grain and a slight blur, and overlapping bodies
 * multiply like stacked glass. Bodies take `fill`, then `fills[0]`, then `fills[1]`, in turn.
 */

/** The clear end of every fade (the portfolio's paper 50). */
export const FROST_CLEAR = "#FBFAF8"

/** Gradient angles; each body takes the next one, offset by the seed. */
const ANGLES = [30, 120, 200, 300]

/** On-screen grain and blur, in pixels, matching a 250px portfolio card cover. */
const GRAIN_PER_PX = 1.12
const DARK_GRAIN_PER_PX = 1.52
const BLUR_PX = 1.04

/** Colour of the i-th body: the base fill, then the extra fills, repeating. */
export function bodyColor(style: Style, i: number): string {
  const all = [style.fill, ...(style.fills ?? [])]
  return all[i % all.length]
}

/** The soft middle of a fade: the colour mixed 40% toward white. */
export function softOf(hex: string): string {
  const n = parseInt(hex.slice(1), 16)
  const mix = (c: number) => Math.round(c + (255 - c) * 0.4)
  const r = mix((n >> 16) & 255)
  const g = mix((n >> 8) & 255)
  const b = mix(n & 255)
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0").toUpperCase()}`
}

/** One gradient per body, ids `${base}-g${i}`. */
export function frostGradients(base: string, style: Style, count: number): string {
  let out = ""
  for (let i = 0; i < count; i++) {
    const c = bodyColor(style, i)
    out +=
      `<linearGradient id="${base}-g${i}" gradientTransform="rotate(${ANGLES[(i + style.seed) % ANGLES.length]} .5 .5)">` +
      `<stop offset="0" stop-color="${c}"/><stop offset=".5" stop-color="${softOf(c)}"/><stop offset="1" stop-color="${FROST_CLEAR}"/>` +
      `</linearGradient>`
  }
  return out
}

/**
 * Grain-and-blur filter, id `${base}-f`. `pxPerUnit` is how many screen or export pixels one
 * glyph unit covers, so the grain and the soft edge keep the same size at any zoom.
 */
export function frostFilter(base: string, pxPerUnit: number): string {
  const f1 = +(GRAIN_PER_PX * pxPerUnit).toFixed(3)
  const f2 = +(DARK_GRAIN_PER_PX * pxPerUnit).toFixed(3)
  const blur = +(BLUR_PX / pxPerUnit).toFixed(3)
  return (
    `<filter id="${base}-f" x="-20%" y="-20%" width="140%" height="140%">` +
    `<feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="soft"/>` +
    `<feTurbulence type="fractalNoise" baseFrequency="${f1}" numOctaves="3" seed="5" result="noise"/>` +
    `<feColorMatrix in="noise" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.5 -.35" result="light"/>` +
    `<feComposite in="light" in2="soft" operator="in" result="lightGrain"/>` +
    `<feTurbulence type="fractalNoise" baseFrequency="${f2}" numOctaves="2" seed="11" result="noise2"/>` +
    `<feColorMatrix in="noise2" values="0 0 0 0 .17  0 0 0 0 .16  0 0 0 0 .2  0 0 0 1.4 -.55" result="dark"/>` +
    `<feComposite in="dark" in2="soft" operator="in" result="darkGrain"/>` +
    `<feMerge><feMergeNode in="soft"/><feMergeNode in="lightGrain"/><feMergeNode in="darkGrain"/></feMerge>` +
    `</filter>`
  )
}

/** Attributes that paint body i as frosted glass (the same gradient as a round stroke softens corners). */
export function frostPaint(base: string, i: number): string {
  return `fill="url(#${base}-g${i})" stroke="url(#${base}-g${i})" stroke-width="4" stroke-linejoin="round" filter="url(#${base}-f)" style="mix-blend-mode:multiply"`
}
