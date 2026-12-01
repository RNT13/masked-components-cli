import { buildTokenStyle, resolveSurface } from '@/styles/MaskedThemes/surfaceTokens'
import { resolveSemanticColors } from '@/styles/MaskedThemes/semanticColors'
import type { DefaultTheme } from 'styled-components'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'

/** Overrides granulares de tokens --mc-tabs-* (chave = nome sem prefixo). */
export interface TabsTokenOverrides {
  accent?: string
  accentFg?: string
  border?: string
  surface?: string
}

export interface ResolveTabsTokensInput {
  colorTheme?: ColorThemeName
  tokens?: TabsTokenOverrides
}

/**
 * Deriva tokens --mc-tabs-*: o par accent/accentFg (com contraste WCAG)
 * pinta a aba ativa no 'pills'; no 'line' o accent é o indicador e no
 * 'enclosed' a borda. `surface` é o fundo da aba ativa no 'enclosed'.
 * Precedência: tokens > colorTheme > tema.
 */
export function resolveTabsTokens(
  input: ResolveTabsTokensInput,
  theme: DefaultTheme
): Record<string, string> {
  const semantic = resolveSemanticColors(theme)
  const surface = resolveSurface('plain', input.colorTheme, theme)
  return buildTokenStyle(
    'tabs',
    {
      accent: surface.accent,
      accentFg: surface.accentFg,
      border: semantic.border,
      surface: semantic.surface
    },
    input.tokens
  )
}

