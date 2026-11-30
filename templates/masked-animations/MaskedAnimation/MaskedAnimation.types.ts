import type { AnimationName } from '../registry/AnimationRegistry'
import { MaskedAnimationPosition } from './MaskedAnimation'

export type AnimationTrigger = 'scroll' | 'hover' | 'mount' | 'controlled' | 'always'

export type MaskedAnimationProps = {
  children: React.ReactNode

  variant: AnimationName
  trigger?: AnimationTrigger

  isOn?: boolean
  position?: MaskedAnimationPosition
  delay?: number
  once?: boolean
  threshold?: number
  width?: string
  as?: React.ElementType

  /**
   * Respeita `prefers-reduced-motion` do SO (default: true).  
   * Quando ativo, animações e transições viram quase instantâneas  
   * para usuários que pedem menos movimento. Passe `false` apenas  
   * se a animação for essencial ao significado (ex.: indicador de  
   * carregamento sem alternativa).  
   */
  respectReducedMotion?: boolean
}

/* ----- Aliases depreciados (remover na 3.0) ----- */
/** @deprecated use `MaskedAnimationProps` */
export type MAnimationProps = MaskedAnimationProps
/** @deprecated use `AnimationTrigger` */
export type TriggerType = AnimationTrigger
