'use client'

import {
  Children,
  cloneElement,
  isValidElement,
  useId,
  useRef,
  type KeyboardEvent,
  type ReactElement
} from 'react'
import { useClickOutside } from '@/hooks/masked-primitives/useClickOutside'
import { useEscapeKey } from '@/hooks/masked-primitives/useEscapeKey'
import { useControllable } from '@/hooks/masked-hooks/useControllable'
import { PopoverPanel, PopoverWrapper } from './MaskedPopover.styles'
import { resolvePopoverTokens } from './popoverTokens'
import type { MaskedPopoverProps } from './MaskedPopover.types'

/**
 * Popover: conteúdo interativo ancorado a um gatilho.  
 *
 * - `trigger="click"` (padrão): abre/fecha no clique; fecha fora e com Escape.  
 * - `trigger="hover"`: abre com hover/focus (com `delay`); cobre o caso  
 *   "hover card" — o conteúdo permanece enquanto o ponteiro estiver sobre  
 *   o gatilho ou o painel.  
 * - O gatilho recebe `aria-haspopup="dialog"` e `aria-expanded`; o painel  
 *   usa `role="dialog"` sem modalidade (não trava foco nem scroll).  
 *
 * Limitação: posicionamento por CSS (sem portal nem flip); dentro de  
 * `overflow: hidden` pode ser cortado — igual ao MaskedTooltip.  
 *
 * @example  
 * <MaskedPopover content={<MenuDeAcoes />}><button>Opções</button></MaskedPopover>  
 */
export function MaskedPopover(props: MaskedPopoverProps) {
  const {
    content,
    side = 'bottom',
    align = 'center',
    trigger = 'click',
    open,
    defaultOpen = false,
    onOpenChange,
    closeOnOutside = true,
    closeOnEscape = true,
    disabled = false,
    delay = 150,
    tokens,
    className,
    style,
    children
  } = props

  const id = useId()
  const rootRef = useRef<HTMLSpanElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const [isOpen, setIsOpen] = useControllable<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange
  })

  const show = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setIsOpen(true), trigger === 'hover' ? delay : 0)
  }
  const hide = () => {
    clearTimeout(timer.current)
    setIsOpen(false)
  }

  useClickOutside(rootRef, isOpen && trigger === 'click' && closeOnOutside, () => setIsOpen(false))
  useEscapeKey(isOpen && closeOnEscape, () => setIsOpen(false))

  if (disabled) return <>{children}</>

  const tokenStyle = resolvePopoverTokens(tokens)
  const child = Children.only(children)
  const described = isValidElement(child)
    ? cloneElement(
        child as ReactElement<{
          'aria-haspopup'?: string
          'aria-expanded'?: boolean
          'aria-controls'?: string
        }>,
        {
          'aria-haspopup': 'dialog',
          'aria-expanded': isOpen,
          'aria-controls': isOpen ? id : undefined
        }
      )
    : child

  const hoverProps =
    trigger === 'hover'
      ? { onMouseEnter: show, onMouseLeave: hide, onFocus: show, onBlur: hide }
      : {}

  const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false)
      event.stopPropagation()
    }
  }

  return (
    <PopoverWrapper
      ref={rootRef}
      className={className}
      style={style}
      onKeyDown={onKeyDown}
      {...hoverProps}
    >
      <span
        onClick={trigger === 'click' ? () => setIsOpen(!isOpen) : undefined}
        style={{ display: 'contents' }}
      >
        {described}
      </span>
      {isOpen && (
        <PopoverPanel id={id} role="dialog" $side={side} $align={align} style={tokenStyle}>
          {content}
        </PopoverPanel>
      )}
    </PopoverWrapper>
  )
}
