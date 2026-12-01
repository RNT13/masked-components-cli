import { buildTokenStyle, resolveSurface } from '@/styles/MaskedThemes/surfaceTokens'
import { resolveSemanticColors } from '@/styles/MaskedThemes/semanticColors'
import type { DefaultTheme } from 'styled-components'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'

/** Overrides granulares de tokens --mc-otp-* (chave = nome sem prefixo). */
export interface OtpTokenOverrides {
  bg?: string
  fg?: string
  border?: string
  accent?: string
  radius?: string
}

export interface ResolveOtpTokensInput {
  colorTheme?: ColorThemeName
  tokens?: OtpTokenOverrides
}

/**
 * Deriva tokens --mc-otp-*: fundo/texto/borda da superfície 'plain' e  
 * `accent` (anel de foco e borda da célula preenchida) do colorTheme ou do  
 * destaque semântico do tema. Precedência: tokens > colorTheme > tema.  
 */
export function resolveOtpTokens(
  input: ResolveOtpTokensInput,
  theme: DefaultTheme
): Record<string, string> {
  const semantic = resolveSemanticColors(theme)
  const surface = resolveSurface('plain', input.colorTheme, theme)

  return buildTokenStyle(
    'otp',
    {
      bg: surface.bg,
      fg: surface.fg,
      border: semantic.border,
      accent: surface.accent,
      radius: theme.radius.md
    },
    input.tokens
  )
}

/** Filtra o texto colado/digitado conforme o modo. */
export function sanitizeOtp(text: string, numericOnly: boolean): string {
  return numericOnly ? text.replace(/\D/g, '') : text.replace(/[^a-zA-Z0-9]/g, '')
}
