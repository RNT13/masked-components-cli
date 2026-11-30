export interface MaskedCountUpProps {
  /** Valor final da contagem */
  to: number
  /** Valor inicial (default 0) */
  from?: number
  /** Duração da animação em ms (default 1200) */
  duration?: number
  /** Casas decimais exibidas (default 0) */
  decimals?: number
  /** Formatação customizada — ex.: (v) => formatCurrency(v) */
  format?: (value: number) => string
  /** Prefixo/sufixo simples quando `format` não é passado */
  prefix?: string
  suffix?: string
  /** Easing da progressão (default 'easeOut') */
  easing?: 'linear' | 'easeOut'
  /** Dispara ao entrar em view (default true); false = dispara no mount */
  startOnView?: boolean
  /** Respeita prefers-reduced-motion: mostra `to` direto (default true) */
  respectReducedMotion?: boolean
  className?: string
}
