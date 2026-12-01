import type { ReactNode } from 'react'

export interface MaskedParallaxProps {
  children: ReactNode
  /**
   * Fator de deslocamento relativo ao scroll.  
   * 0 = estático, 0.5 = metade da velocidade (profundidade),  
   * negativo = direção oposta. Default: 0.3  
   */
  speed?: number
  /** Eixo do deslocamento. Default: 'y' */
  axis?: 'x' | 'y'
  className?: string
}
