import { buildTokenStyle, resolveSurface } from '@/styles/surfaceTokens'
import { resolveSemanticColors } from '@/styles/semanticColors'
import type { DefaultTheme } from 'styled-components'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'
import type { CommandItem } from './MaskedCommandPalette.types'
import { normalizeText } from '@/utils/masked-utils'

export { normalizeText }
export {
  filterCommands,
  firstEnabled,
  groupCommands,
  moveActive,
  scoreCommand
} from '@/utils/masked-utils/commandScore'
export type { CommandGroup, ScoredItem } from '@/utils/masked-utils/commandScore'

/** Overrides granulares de tokens --mc-command-palette-* (chave = nome sem prefixo). */
export interface CommandPaletteTokenOverrides {
  accent?: string
  border?: string
  muted?: string
}

export interface ResolveCommandPaletteTokensInput {
  colorTheme?: ColorThemeName
  tokens?: CommandPaletteTokenOverrides
}

/**
 * Deriva tokens --mc-command-palette-*: a barra do item ativo usa o accent  
 * (em painel pintado, o próprio texto da superfície); borda e texto  
 * secundário vêm do tema, ou do texto suavizado quando há colorTheme.  
 * O fundo e o texto do painel são do MaskedPopup (que recebe o colorTheme).  
 * Precedência: tokens > colorTheme > tema.  
 */
export function resolveCommandPaletteTokens(
  input: ResolveCommandPaletteTokensInput,
  theme: DefaultTheme
): Record<string, string> {
  const semantic = resolveSemanticColors(theme)
  const solid = input.colorTheme ? resolveSurface('solid', input.colorTheme, theme) : undefined
  return buildTokenStyle(
    'command-palette',
    {
      accent: solid ? solid.accent : semantic.accent,
      border: solid ? solid.border : semantic.border,
      muted: solid ? solid.muted : semantic.muted
    },
    input.tokens
  )
}
