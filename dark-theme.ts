/**
 * Dark mode for the whole site. Pages start with <html data-theme="dark">; the footer button switches.
 *
 * Most colours are written in place (bg-white, text-[#0b1b33]), so `darkColors` adds a dark twin after
 * every rule that sets one: light backgrounds turn dark, dark text turns light, and colours that already
 * suit a dark page stay. The light rules are never changed. Shared colour variables get their dark
 * values by hand: styles/dark.css, and the <style> in home-2/index.html.
 */
import type { AtRule, ChildNode, Container, Declaration, Plugin, Rule } from 'postcss'

const DARK = '[data-theme=dark]'

/** Runs in <head> before the first paint. */
export const themeScript = `(function(){var d=document.documentElement,s;try{s=localStorage.getItem('theme')}catch(e){}
if(s==='light')d.dataset.theme=s;
document.addEventListener('click',function(e){if(!e.target.closest||!e.target.closest('.site-foot-theme'))return;
var t=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}});
addEventListener('storage',function(e){if(e.key==='theme')d.dataset.theme=e.newValue==='light'?'light':'dark'})})()`

interface Color { l: number; c: number; h: number; a: number }
type Role = 'surface' | 'text' | 'line' | 'icon'

function fromRgb(r: number, g: number, b: number, a: number): Color {
  const lin = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)) as [number, number, number]
  const lms = (x: number, y: number, z: number) => Math.cbrt(x * lin[0] + y * lin[1] + z * lin[2])
  const L = lms(0.4122214708, 0.5363325363, 0.0514459929)
  const M = lms(0.2119034982, 0.6806995451, 0.1073969566)
  const S = lms(0.0883024619, 0.2817188376, 0.6299787005)
  const x = 1.9779984951 * L - 2.428592205 * M + 0.4505937099 * S
  const y = 0.0259040371 * L + 0.7827717662 * M - 0.808675766 * S
  return { l: 0.2104542553 * L + 0.793617785 * M - 0.0040720468 * S, c: Math.hypot(x, y), h: ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360, a }
}

const amount = (s: string | undefined, whole = 1) => (s === undefined ? whole : s.endsWith('%') ? parseFloat(s) / 100 : parseFloat(s))

function parse(text: string): Color | undefined {
  if (text === 'white') return fromRgb(255, 255, 255, 1)
  if (text === 'black') return fromRgb(0, 0, 0, 1)
  if (text.startsWith('#')) {
    const hex = text.length < 6 ? text.slice(1).replace(/./g, '$&$&') : text.slice(1)
    const n = (i: number) => parseInt(hex.slice(i, i + 2), 16)
    return fromRgb(n(0), n(2), n(4), hex.length === 8 ? n(6) / 255 : 1)
  }
  const parts = text.slice(text.indexOf('(') + 1, -1).split(/[\s,/]+/).filter(Boolean)
  if (parts.length < 3 || parts.some((p) => !/^-?[\d.]+%?(deg)?$/.test(p))) return undefined
  const [x, y, z] = parts as [string, string, string]
  if (text.startsWith('oklch')) return { l: amount(x), c: parseFloat(y), h: parseFloat(z), a: amount(parts[3]) }
  return fromRgb(parseFloat(x), parseFloat(y), parseFloat(z), amount(parts[3]))
}

/** The dark twin of a colour, or undefined when it already suits a dark page. */
function twin({ l, c, h, a }: Color, role: Role): Color | undefined {
  // Pale greens become plain grey: on dark, green belongs to the logo and small status marks only.
  const tint = c > 0.02 && !(h > 125 && h < 180)
  if (role === 'surface') {
    if (l > 0.8 && c < 0.12 && (a === 0 || a >= 0.35)) return tint ? { l: 0.27, c: Math.min(c, 0.045), h, a } : { l: 0.19 + Math.min(1 - l, 0.12) * 0.9, c: 0, h: 0, a }
    if (l < 0.4 && a > 0 && a <= 0.25) return { l: 0.95, c: 0, h: 0, a }
    return undefined
  }
  if (role === 'line' || (role === 'icon' && l < 0.985)) {
    if (l > 0.8 && a >= 0.35) return { l: tint ? 0.38 : 0.3, c: tint ? Math.min(c, 0.06) : 0, h: tint ? h : 0, a }
    if (l < 0.4 && a > 0 && a <= 0.25) return { l: 0.95, c: 0, h: 0, a }
  }
  if (l < 0.64 && a > 0) return c > 0.09 ? { l: 0.76, c: Math.min(c, 0.15), h, a } : { l: 0.98 - l * 0.45, c: 0, h: 0, a }
  return undefined
}

const roleOf = (prop: string): Role | undefined =>
  /^(background(-color|-image)?|--tw-gradient-(from|via|to|stops|via-stops))$/.test(prop) ? 'surface'
  : /^(color|caret-color|text-decoration-color|-webkit-text-fill-color)$/.test(prop) ? 'text'
  : /^(border(-(top|right|bottom|left|inline|block)(-(start|end))?)?(-color)?|column-rule(-color)?|--tw-ring-color)$/.test(prop) ? 'line'
  : /^(fill|stroke)$/.test(prop) ? 'icon'
  : undefined

const COLOR = String.raw`#[\da-f]{3,8}\b|(?:rgba?|oklch)\([^()]*\)|var\(--color-[\w-]+\)|(?<![\w-])(?:white|black)(?![\w-])`
const MIX = new RegExp(String.raw`color-mix\(in \w+,\s*(${COLOR})\s+([\d.]+)%,\s*transparent\)|${COLOR}`, 'gi')
// These variables turn light for text. As a fill they become --solid, and text on it --on-solid.
const INK_FILL = /var\(--(?:ink|acc|lx-ink|lx-blue|lx-btn|lx-btn-ink|lx-blue-ink)\)/g

export const darkColors: Plugin = {
  postcssPlugin: 'dark-colors',
  OnceExit(root) {
    const palette = new Map<string, string>()
    root.walkDecls(/^--color-/, (d) => { palette.set(d.prop, d.value) })
    const read = (text: string) => parse(text.startsWith('var(') ? palette.get(text.slice(4, -1)) ?? 'var()' : text.toLowerCase())

    const darkValue = (prop: string, value: string): string | undefined => {
      const role = roleOf(prop)
      if (!role || value.includes('url(')) return undefined
      const out = value.replace(MIX, (match: string, mixed?: string, percent?: string) => {
        const color = read(mixed ?? match)
        if (color && percent) color.a *= parseFloat(percent) / 100
        // Plain white is a card or the page itself, so each part of the site sets its own --surface.
        if (role === 'surface' && color && color.l > 0.995 && color.a === 1) return 'var(--surface)'
        const dark = color && twin(color, role)
        return dark ? `oklch(${+dark.l.toFixed(3)} ${+dark.c.toFixed(3)} ${+dark.h.toFixed(1)}${dark.a < 1 ? ` / ${+dark.a.toFixed(3)}` : ''})` : match
      })
      const filled = role === 'surface' ? out.replace(INK_FILL, 'var(--solid)') : out
      return filled === value ? undefined : filled
    }

    const found = new Map<Container, Declaration[]>()
    root.walkDecls((d) => {
      const value = darkValue(d.prop, d.value)
      if (value === undefined || !d.parent) return
      for (let p: ChildNode | Container | undefined = d.parent as Container; p && p.type !== 'root'; p = (p as ChildNode).parent as Container | undefined) {
        if (p.type === 'atrule' && /keyframes|property|font-face/.test((p as AtRule).name)) return
        if (p.type === 'rule' && (p as Rule).selector.includes('data-theme')) return
      }
      const box = d.parent as Container
      found.set(box, [...(found.get(box) ?? []), d.clone({ value })])
    })
    for (const [box, decls] of found) {
      const text = box.nodes?.findLast((n): n is Declaration => n.type === 'decl' && n.prop === 'color')
      if (text && /^(#fff|#ffffff|white)$/i.test(text.value) && decls.some((d) => d.value.includes('var(--solid)'))) decls.push(text.clone({ value: 'var(--on-solid)' }))
    }

    for (const [box, decls] of found) {
      let nested = box.type === 'atrule'
      for (let p = box.parent; p && p.type !== 'root'; p = p.parent) nested ||= p.type === 'rule'
      // :where() adds no weight, so the twin wins and loses against other rules exactly like the original.
      if (nested) {
        box.append({ selector: `:where(${DARK}) &`, nodes: decls })
      } else {
        const rule = box as Rule
        const selectors = rule.selectors.map((s) => (/^(html|:root)/.test(s) ? s.replace(/^(html|:root)/, `$1:where(${DARK})`) : `:where(${DARK}) ${s}`))
        rule.after(rule.clone({ selectors, nodes: decls }))
      }
    }
  },
}
