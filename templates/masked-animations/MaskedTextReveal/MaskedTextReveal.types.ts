import { JSX } from "react/jsx-runtime"

export type TextRevealUnit = 'word' | 'char'
export type TextRevealEffect = 'fadeUp' | 'fade' | 'slideUp' | 'blur'

export interface MaskedTextRevealProps {
  /** Texto a revelar. */
  text: string
  /** Unidade de divisão: palavra ou caractere. Default: 'word' */
  by?: TextRevealUnit
  /** Efeito aplicado a cada unidade. Default: 'fadeUp' */
  effect?: TextRevealEffect
  /** Atraso entre unidades em ms. Default: 40 */
  stagger?: number
  /** Duração de cada unidade em ms. Default: 400 */
  duration?: number
  /** Atraso inicial em ms. Default: 0 */
  delay?: number
  /** Inicia sem esperar entrar em view. Default: false */
  startOnMount?: boolean
  /** Elemento HTML renderizado. Default: 'p' */
  as?: keyof JSX.IntrinsicElements
  className?: string
}
