import type { CSSProperties, ReactNode } from 'react'

export type MaskedPopoverSide = 'top' | 'bottom' | 'left' | 'right'
export type MaskedPopoverAlign = 'start' | 'center' | 'end'
export type MaskedPopoverTrigger = 'click' | 'hover'

export interface MaskedPopoverTokens {
  bg?: string
  fg?: string
  border?: string
  radius?: string
  shadow?: string
  padding?: string
}

export interface MaskedPopoverProps {
  /** Conteúdo interativo do popover. */
  content: ReactNode
  /** Lado preferido em relação ao gatilho. @default 'bottom' */
  side?: MaskedPopoverSide
  /** Alinhamento no eixo cruzado. @default 'center' */
  align?: MaskedPopoverAlign
  /** Como abre: clique (padrão) ou hover (cobre o caso "hover card"). @default 'click' */
  trigger?: MaskedPopoverTrigger
  /** Aberto (controlado). */
  open?: boolean
  /** Aberto inicial (não controlado). */
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Fecha ao clicar fora. @default true */
  closeOnOutside?: boolean
  /** Fecha com Escape. @default true */
  closeOnEscape?: boolean
  /** Desabilita o popover (renderiza só o gatilho). */
  disabled?: boolean
  /** Atraso para abrir no modo hover (ms). @default 150 */
  delay?: number
  tokens?: MaskedPopoverTokens
  className?: string
  style?: CSSProperties
  /** Um único elemento gatilho; recebe aria-expanded/aria-haspopup. */
  children: ReactNode
}
