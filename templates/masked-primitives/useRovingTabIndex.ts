import { useCallback, useRef, useState, type KeyboardEvent } from 'react'

export type RovingOrientation = 'horizontal' | 'vertical' | 'both'

export interface UseRovingTabIndexOptions {
  /** Orientação das setas. Default: 'horizontal'. */
  orientation?: RovingOrientation
  /** Índice inicial ativo. Default: 0. */
  defaultIndex?: number
  /** Índice ativo (controlado). */
  index?: number
  onIndexChange?: (index: number) => void
  /** Pula itens desabilitados ao navegar. Default: true. */
  skipDisabled?: boolean
  /** Navegação circular. Default: true. */
  loop?: boolean
}

export interface UseRovingTabIndexReturn {
  /** Índice do item que recebe tabIndex={0}. */
  activeIndex: number
  /** Define o item ativo (e opcionalmente foca). */
  setActiveIndex: (index: number, focus?: boolean) => void
  /** Registra a ref do item na posição `index`. */
  registerItem: (index: number, disabled?: boolean) => (node: HTMLElement | null) => void
  /** tabIndex correto para o item. */
  tabIndexFor: (index: number) => 0 | -1
  /** onKeyDown para o container (ou para cada item). */
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
}

/**
 * useRovingTabIndex — padrão roving tabindex (WAI-ARIA): só o item ativo  
 * entra na ordem de Tab; setas movem o ativo e o foco.  
 *
 * Consolida a navegação por setas hoje inline em MaskedTabs, MaskedDropdownMenu  
 * e grupos de toggle/radio. Home/End vão ao primeiro/último habilitado.  
 *
 * @example  
 * const roving = useRovingTabIndex({ orientation: 'horizontal' })  
 * <div role="tablist" onKeyDown={roving.onKeyDown}>  
 *   {tabs.map((t, i) => (  
 *     <button ref={roving.registerItem(i, t.disabled)} tabIndex={roving.tabIndexFor(i)} />  
 *   ))}  
 * </div>  
 */
export function useRovingTabIndex(options: UseRovingTabIndexOptions = {}): UseRovingTabIndexReturn {
  const {
    orientation = 'horizontal',
    defaultIndex = 0,
    index,
    onIndexChange,
    skipDisabled = true,
    loop = true
  } = options

  const itemsRef = useRef<Map<number, { node: HTMLElement | null; disabled: boolean }>>(new Map())
  const [inner, setInner] = useState(defaultIndex)
  const activeIndex = index ?? inner

  const ordered = useCallback(
    () =>
      [...itemsRef.current.entries()]
        .filter(([, entry]) => entry.node !== null)
        .sort((a, b) => {
          /* ordem de registro não garante ordem no DOM: compara posição real */
          const an = a[1].node!
          const bn = b[1].node!
          if (an === bn) return 0
          return an.compareDocumentPosition(bn) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
        })
        .map(([i]) => i),
    []
  )

  const setActiveIndex = useCallback(
    (next: number, focus = true) => {
      if (index === undefined) setInner(next)
      onIndexChange?.(next)
      if (focus) itemsRef.current.get(next)?.node?.focus()
    },
    [index, onIndexChange]
  )

  const move = useCallback(
    (delta: 1 | -1 | 'first' | 'last') => {
      const order = ordered().filter((i) => !skipDisabled || !itemsRef.current.get(i)?.disabled)
      if (order.length === 0) return

      let next: number
      if (delta === 'first') next = order[0]
      else if (delta === 'last') next = order[order.length - 1]
      else {
        const pos = order.indexOf(activeIndex)
        const raw = pos === -1 ? (delta === 1 ? 0 : order.length - 1) : pos + delta
        const wrapped = loop
          ? (raw + order.length) % order.length
          : Math.min(Math.max(raw, 0), order.length - 1)
        next = order[wrapped]
      }
      setActiveIndex(next)
    },
    [activeIndex, loop, ordered, setActiveIndex, skipDisabled]
  )

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const horizontal = orientation !== 'vertical'
    const vertical = orientation !== 'horizontal'
    switch (event.key) {
      case 'ArrowRight':
        if (!horizontal) return
        break
      case 'ArrowDown':
        if (!vertical) return
        break
      case 'ArrowLeft':
        if (!horizontal) return
        event.preventDefault()
        move(-1)
        return
      case 'ArrowUp':
        if (!vertical) return
        event.preventDefault()
        move(-1)
        return
      case 'Home':
        event.preventDefault()
        move('first')
        return
      case 'End':
        event.preventDefault()
        move('last')
        return
      default:
        return
    }
    event.preventDefault()
    move(1)
  }

  const registerItem = useCallback(
    (i: number, disabled = false) =>
      (node: HTMLElement | null) => {
        itemsRef.current.set(i, { node, disabled })
      },
    []
  )

  const tabIndexFor = useCallback((i: number) => (i === activeIndex ? 0 : -1), [activeIndex])

  return { activeIndex, setActiveIndex, registerItem, tabIndexFor, onKeyDown }
}
