import type { CSSProperties, HTMLAttributes } from 'react'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'
import type { OtpTokenOverrides } from './otpTokens'

export type OtpSize = 'sm' | 'md' | 'lg'

/** Props próprias do MaskedOtpInput (API pública). */
export type MaskedOtpInputBaseProps = {
  /** Quantidade de células. Default 6. */
  length?: number
  size?: OtpSize
  /** Código atual (controlado). */
  value?: string
  /** Código inicial (não controlado). */
  defaultValue?: string
  onChange?: (value: string) => void
  /** Disparado quando todas as células estão preenchidas. */
  onComplete?: (value: string) => void
  /** Restringe a dígitos (inputMode="numeric"). Default true. */
  numericOnly?: boolean
  /** Oculta os caracteres (PIN). Default false. */
  masked?: boolean
  disabled?: boolean
  /** `name` do input oculto (para <form>). */
  name?: string
  /** Rótulo acessível do grupo. Default por locale. */
  label?: string
  /** Paleta registrada ou chave da paleta (borda/foco das células). */
  colorTheme?: ColorThemeName
  /** Overrides granulares de tokens --mc-otp-*. */
  tokens?: OtpTokenOverrides
  className?: string
  style?: CSSProperties
}

/** Props transient internas (styled-components) — nunca API pública. */
export type MaskedOtpInputInternalProps = {
  $size: OtpSize
  $filled?: boolean
}

export type MaskedOtpInputProps = MaskedOtpInputBaseProps &
  Omit<
    HTMLAttributes<HTMLDivElement>,
    keyof MaskedOtpInputBaseProps | 'style' | 'children' | 'onChange'
  >
