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
   * Renderiza como <span> inline-block — usar em slots de texto
   * (title/description de MaskedSection/MaskedHero) para não
   * gerar <div> dentro de <p>/<h1>.
   */
  inline?: boolean

  /** @default true — aplica o guard de prefers-reduced-motion */
  respectReducedMotion?: boolean
}

/* ----- Aliases depreciados (remover na 3.0) ----- */
/** @deprecated use `MaskedAnimationProps` */
export type MAnimationProps = MaskedAnimationProps
/** @deprecated use `AnimationTrigger` */
export type TriggerType = AnimationTrigger
