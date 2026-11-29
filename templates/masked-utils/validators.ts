/**
 * validators — validadores puros para MaskedForm e uso geral.  
 * Retornam true/false; mensagens ficam a cargo do consumidor.  
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i
const PHONE_RE = /^\+?[\d\s().-]{8,20}$/

export function isEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim())
}

export function isURL(value: string): boolean {
  return URL_RE.test(value.trim())
}

/** Telefone genérico (8–20 chars com símbolos comuns). Validação por país fica com libs dedicadas. */
export function isPhone(value: string): boolean {
  return PHONE_RE.test(value.trim())
}

/** Senha forte: 8+ chars, maiúscula, minúscula, número e símbolo. */
export function isStrongPassword(value: string): boolean {
  return (
    value.length >= 8 &&
    /[a-z]/.test(value) &&
    /[A-Z]/.test(value) &&
    /\d/.test(value) &&
    /[^a-zA-Z0-9]/.test(value)
  )
}

/** Campo obrigatório não-vazio (string, array ou valor qualquer). */
export function isRequired(value: unknown): boolean {
  if (value == null) return false
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.length > 0
  return true
}
