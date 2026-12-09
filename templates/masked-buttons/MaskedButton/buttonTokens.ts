// Resolve colorTheme + overrides em CSS vars --mc-btn-*/--mc-switch-*.
// Padrão F.26: --mc-<componente>-<propriedade>[-<estado>]

import type { CSSProperties } from 'react'
import type { DefaultTheme } from 'styled-components'
import { resolveColorTheme } from '@/styles/MaskedThemes/ColorThemes'
import { maskedTheme } from '@/styles/MaskedThemes/MaskedThemes'
import { pickReadable } from '@/utils/masked-utils'
import type { ColorThemeName, ColorThemeValues } from '@/styles/MaskedThemes/ColorThemes'

/** Paleta neutra da lib (F.25). */
const NEUTRAL = {
  bg: '#1a1a1a',
  fg: '#fafafa',
  border: '#1a1a1a',
  ring: '#1a1a1a'
}

const TOKEN_PROPS = [
  'bg',
  'bg-hover',
  'bg-active',
  'bg-dark',
  'border-dark',
  'fg',
  'fg-hover',
  'fg-active',
  'border',
  'border-hover',
  'border-active',
  'ring',
  'ring-focus',
  'shadow',
  'shadow-active',
  'radius',
  'gradient',
  'gradient-hover',
  'gradient-active',
  'neon-color',
  'neon-glow',
  'neon-shadow',
  'neon-shadow-hover',
  'soft-bg',
  'soft-bg-hover',
  'soft-bg-active',
  'soft-fg',
  'soft-fg-hover',
  'soft-border',
  'danger-bg',
  'danger-bg-hover',
  'danger-fg',
  'danger-border',
  'danger-ring',
  'danger-gradient',
  'danger-gradient-hover',
  'disabled-opacity'
] as const

const SWITCH_TOKEN_PROPS = ['track-on', 'track-off', 'knob-bg', 'knob-shadow', 'border-on', 'border-off', 'ring-focus'] as const

/**
 * Tokens cujo valor numérico é unitless (não recebem sufixo 'px').
 * Qualquer outro número vira '<n>px' — ex.: radius: 999 -> '999px'.
 */
const UNITLESS_TOKENS = new Set<string>(['disabled-opacity'])

const toCssValue = (key: string, value: string | number): string | number =>
  typeof value === 'number' && !UNITLESS_TOKENS.has(key) ? `${value}px` : value

/** Rampa sintética para botões sem um colorTheme explícito. */
function synthesizeRamp(base: string): ColorThemeValues {
  return {
    base,
    light20: `color-mix(in srgb, ${base} 72%, white)`,
    light40: `color-mix(in srgb, ${base} 55%, white)`,
    light50: `color-mix(in srgb, ${base} 40%, white)`,
    dark08: `color-mix(in srgb, ${base} 92%, black)`,
    dark20: `color-mix(in srgb, ${base} 78%, black)`,
    dark30: `color-mix(in srgb, ${base} 68%, black)`,
    glow: `color-mix(in srgb, ${base} 55%, transparent)`
  }
}

export type ButtonTokensStyle = CSSProperties

/**
 * Gera o objeto de style com as CSS vars do botão.
 * Precedência: tokens (prop) > colorTheme (registro) > nada (CSS usa fallback do tema).
 * O texto sobre `bg` é escolhido por contraste (WCAG): quando `theme` é passado,
 * as cores semânticas do tema ativo entram como candidatas antes de branco/preto.
 *
 * @example <button style={resolveButtonTokens({ colorTheme: 'ruby' })} />
 */
export function resolveButtonTokens(opts: {
  colorTheme?: ColorThemeName
  tokens?: Record<string, string | number>
  theme?: DefaultTheme
}): ButtonTokensStyle {
  const vars: Record<string, string | number> = {}

  const theme = opts.theme ?? maskedTheme
  const c = resolveColorTheme(opts.colorTheme, theme) ?? synthesizeRamp(theme.colors.accentColor ?? NEUTRAL.bg)

  const bg = c.base
  const bgHover = c.dark08 ?? c.base
  const bgActive = c.dark20 ?? bgHover
  const fg = c.onBase ?? pickReadable(bg, [opts.theme?.colors.primaryColor, opts.theme?.colors.textColor, '#ffffff', '#111111'])
  const ring = c.glow ?? c.light50 ?? c.base

  vars['--mc-btn-bg'] = bg
  vars['--mc-btn-bg-hover'] = bgHover
  vars['--mc-btn-bg-active'] = bgActive
  vars['--mc-btn-fg'] = fg
  vars['--mc-btn-fg-hover'] = fg
  vars['--mc-btn-fg-active'] = fg
  vars['--mc-btn-border'] = bg
  vars['--mc-btn-border-hover'] = bgHover
  vars['--mc-btn-border-active'] = bgActive
  vars['--mc-btn-ring'] = ring
  vars['--mc-btn-ring-focus'] = ring
  vars['--mc-btn-bg-dark'] = c.dark20 ?? c.dark08 ?? bg
  vars['--mc-btn-border-dark'] = c.dark20 ?? c.dark08 ?? bg

  // gradient: diagonal com stops distantes da rampa — nunca chapado
  const gTop = c.light40 ?? c.light20 ?? c.base
  const gMid = c.base
  const gBot = c.dark30 ?? c.dark20 ?? c.base
  vars['--mc-btn-gradient'] = `linear-gradient(135deg, ${gTop} 0%, ${gMid} 55%, ${gBot} 100%)`
  vars['--mc-btn-gradient-hover'] = `linear-gradient(135deg, ${gBot} 0%, ${gMid} 55%, ${gTop} 100%)`
  vars['--mc-btn-gradient-active'] = `linear-gradient(135deg, ${gBot} 0%, ${gBot} 100%)`

  // soft: fundo translúcido da cor (não a cor cheia) + texto na cor clara da rampa
  vars['--mc-btn-soft-bg'] = `color-mix(in srgb, ${c.base} 16%, transparent)`
  vars['--mc-btn-soft-bg-hover'] = `color-mix(in srgb, ${c.base} 26%, transparent)`
  vars['--mc-btn-soft-bg-active'] = `color-mix(in srgb, ${c.base} 34%, transparent)`
  vars['--mc-btn-soft-fg'] = c.light20 ?? c.base
  vars['--mc-btn-soft-fg-hover'] = c.light40 ?? c.light20 ?? c.base
  vars['--mc-btn-soft-border'] = `color-mix(in srgb, ${c.base} 35%, transparent)`

  // neon: glow da paleta
  vars['--mc-btn-neon-color'] = c.light20 ?? bg
  vars['--mc-btn-neon-glow'] = c.light20 ?? bg

  // switch/checkbox/radio herdam o colorTheme
  vars['--mc-switch-track-on'] = bg
  vars['--mc-switch-border-on'] = bg
  vars['--mc-switch-ring-focus'] = ring
  // overrides granulares (prop `tokens`): maior precedência.
  // Números viram '<n>px' (exceto tokens unitless como disabled-opacity).
  for (const key of TOKEN_PROPS) {
    const v = opts.tokens?.[key]
    if (v !== undefined) vars[`--mc-btn-${key}`] = toCssValue(key, v)
  }
  for (const key of SWITCH_TOKEN_PROPS) {
    const v = opts.tokens?.[`switch-${key}`]
    if (v !== undefined) vars[`--mc-switch-${key}`] = toCssValue(`switch-${key}`, v)
  }

  return vars as ButtonTokensStyle
}

export { NEUTRAL as BUTTON_NEUTRAL_PALETTE }
