import type { CSSProperties } from 'react'
import type { MaskedPopoverTokens } from './MaskedPopover.types'

/**
 * Tokens --mc-popover-*: o objeto `tokens` tem precedência sobre o tema.  
 */
export function resolvePopoverTokens(tokens?: MaskedPopoverTokens): CSSProperties {
  const vars: Record<string, string> = {}
  if (tokens?.bg) vars['--mc-popover-bg'] = tokens.bg
  if (tokens?.fg) vars['--mc-popover-fg'] = tokens.fg
  if (tokens?.border) vars['--mc-popover-border'] = tokens.border
  if (tokens?.radius) vars['--mc-popover-radius'] = tokens.radius
  if (tokens?.shadow) vars['--mc-popover-shadow'] = tokens.shadow
  if (tokens?.padding) vars['--mc-popover-padding'] = tokens.padding
  return vars as CSSProperties
}
