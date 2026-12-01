import type { ReactNode } from 'react'  
  
export interface MaskedMarqueeProps {  
  children: ReactNode  
  /** Duração de um ciclo completo em segundos. Default: 20 */  
  speed?: number  
  /** Direção do scroll. Default: 'left' */  
  direction?: 'left' | 'right'  
  /** Pausa a animação quando o mouse está sobre o marquee. Default: true */  
  pauseOnHover?: boolean  
  /** Espaçamento entre os itens (qualquer valor CSS). Default: '2rem' */  
  gap?: string  
  className?: string  
}  