import { buildTokenStyle, resolveSurface } from '@/styles/MaskedThemes/surfaceTokens'
import { resolveSemanticColors } from '@/styles/MaskedThemes/semanticColors'
import type { DefaultTheme } from 'styled-components'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'

/** Overrides granulares de tokens --mc-combobox-* (chave = nome sem prefixo). */
export interface ComboboxTokenOverrides {
  accent?: string
  border?: string
  muted?: string
  bg?: string
}

export interface ResolveComboboxTokensInput {
  colorTheme?: ColorThemeName
  tokens?: ComboboxTokenOverrides
}

/**
 * Deriva tokens --mc-combobox-*: destaque do item ativo/selecionado usa o  
 * accent; borda e texto secundário vêm do tema (ou do colorTheme).  
 * Precedência: tokens > colorTheme > tema.  
 */
export function resolveComboboxTokens(
  input: ResolveComboboxTokensInput,
  theme: DefaultTheme
): Record<string, string> {
  const semantic = resolveSemanticColors(theme)
  const solid = input.colorTheme ? resolveSurface('solid', input.colorTheme, theme) : undefined
  return buildTokenStyle(
    'combobox',
    {
      accent: solid ? solid.accent : semantic.accent,
      border: solid ? solid.border : semantic.border,
      muted: solid ? solid.muted : semantic.muted,
      bg: semantic.surface
    },
    input.tokens
  )
}
