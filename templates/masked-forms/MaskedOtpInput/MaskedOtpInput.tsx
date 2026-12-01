'use client'

import { useRef } from 'react'
import type { ClipboardEvent, KeyboardEvent } from 'react'
import { useControllable } from '@/hooks/masked-hooks/useControllable'
import { useMaskedConfig } from '@/components/ui/MaskedConfigProvider'
import { useMaskedTheme } from '@/styles/MaskedThemes/useMaskedTheme'
import { MaskedOtpInputRoot, OtpCell } from './MaskedOtpInput.styles'
import { resolveOtpTokens, sanitizeOtp } from './otpTokens'
import type { MaskedOtpInputProps } from './MaskedOtpInput.types'

const DICT = {
  pt: { label: 'Código de verificação', cell: (n: number, t: number) => `Dígito ${n} de ${t}` },
  en: { label: 'Verification code', cell: (n: number, t: number) => `Digit ${n} of ${t}` }
} as const

/**
 * Entrada de código OTP/PIN em células separadas.  
 *
 * Digitar avança para a próxima célula; Backspace numa célula vazia volta  
 * para a anterior; colar distribui os caracteres; setas navegam entre  
 * células. `onComplete` dispara quando todas estão preenchidas. Um input  
 * oculto com `name` carrega o código completo para <form>. `masked`  
 * exibe bolinhas (PIN). `numericOnly` restringe a dígitos.  
 *
 * @example  
 * <MaskedOtpInput name="otp" onComplete={verificar} />  
 * <MaskedOtpInput length={4} masked numericOnly />  
 */
export function MaskedOtpInput(props: MaskedOtpInputProps) {
  const theme = useMaskedTheme()
  const config = useMaskedConfig()
  const cellsRef = useRef<Array<HTMLInputElement | null>>([])
  const {
    length = 6,
    size = 'md',
    value: valueProp,
    defaultValue = '',
    onChange,
    onComplete,
    numericOnly = true,
    masked = false,
    disabled = false,
    name,
    label,
    colorTheme,
    tokens,
    className,
    style,
    ...rest
  } = props

  const [rawValue, setRawValue] = useControllable<string>({
    value: valueProp,
    defaultValue,
    onChange
  })

  const total = Math.max(1, Math.floor(length))
  const value = sanitizeOtp(rawValue, numericOnly).slice(0, total)
  const dict = DICT[(config.locale ?? 'pt-BR').toLowerCase().startsWith('en') ? 'en' : 'pt']
  const tokenStyle = resolveOtpTokens({ colorTheme, tokens }, theme)

  function commit(next: string) {
    setRawValue(next)
    if (next.length === total) onComplete?.(next)
  }

  function focusCell(index: number) {
    cellsRef.current[index]?.focus()
    cellsRef.current[index]?.select()
  }

  function handleInput(index: number, text: string) {
    const clean = sanitizeOtp(text, numericOnly)
    if (!clean) return
    /* colar/digitar vários caracteres distribui a partir da célula atual */
    const next = (value.slice(0, index) + clean).slice(0, total)
    commit(next)
    focusCell(Math.min(index + clean.length, total - 1))
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace') {
      event.preventDefault()
      if (value[index]) {
        commit(value.slice(0, index) + value.slice(index + 1))
      } else if (index > 0) {
        commit(value.slice(0, index - 1) + value.slice(index))
        focusCell(index - 1)
      }
      return
    }
    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      focusCell(index - 1)
    }
    if (event.key === 'ArrowRight' && index < total - 1) {
      event.preventDefault()
      focusCell(index + 1)
    }
  }

  function handlePaste(index: number, event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault()
    handleInput(index, event.clipboardData.getData('text'))
  }

  return (
    <MaskedOtpInputRoot
      role="group"
      aria-label={label ?? dict.label}
      className={className}
      style={{ ...tokenStyle, ...style }}
      {...rest}
    >
      {Array.from({ length: total }, (_, index) => (
        <OtpCell
          key={index}
          ref={(el) => {
            cellsRef.current[index] = el
          }}
          $size={size}
          $filled={Boolean(value[index])}
          type={masked ? 'password' : 'text'}
          inputMode={numericOnly ? 'numeric' : 'text'}
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={total}
          value={value[index] ?? ''}
          aria-label={dict.cell(index + 1, total)}
          disabled={disabled}
          onChange={(e) => handleInput(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={(e) => handlePaste(index, e)}
          onFocus={(e) => e.target.select()}
        />
      ))}
      {name ? <input type="hidden" name={name} value={value} /> : null}
    </MaskedOtpInputRoot>
  )
}
