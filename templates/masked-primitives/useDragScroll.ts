import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

export type UseDragScrollOptions = {
  /** eixo do scroll — 'vertical' reservado para uso futuro */
  orientation?: 'horizontal'
  /** distância mínima (px) para o gesto virar drag e suprimir o clique */
  dragThreshold?: number
  /** fração da área visível usada no scroll dos botões de navegação */
  scrollStepRatio?: number
}

export type UseDragScrollReturn = {
  /** ref para o elemento rolável (o viewport, não o conteúdo) */
  scrollRef: RefObject<HTMLDivElement | null>
  canScrollStart: boolean
  canScrollEnd: boolean
  /** true enquanto um drag está em curso — use para `data-dragging` no CSS */
  isDragging: boolean
  /** rola uma "página" na direção; respeita prefers-reduced-motion */
  scrollByDirection: (direction: 1 | -1) => void
  onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => void
}

/**
 * useDragScroll — scroll horizontal arrastável com detecção de overflow.  
 *
 * Observa o elemento via ResizeObserver e expõe `canScrollStart`/`canScrollEnd`  
 * para botões de navegação. O drag usa pointer capture com threshold (default  
 * 5px): abaixo disso o gesto é tratado como clique normal; acima, suprime o  
 * click seguinte para não ativar itens ao soltar. `scrollByDirection` usa  
 * `behavior: 'auto'` quando o usuário prefere reduced-motion.  
 *
 * @example  
 * const { scrollRef, canScrollStart, canScrollEnd, isDragging, scrollByDirection, onPointerDown } = useDragScroll()  
 * <Viewport ref={scrollRef} data-dragging={isDragging || undefined} onPointerDown={onPointerDown}>…</Viewport>  
 */
export function useDragScroll(options: UseDragScrollOptions = {}): UseDragScrollReturn {
  const { dragThreshold = 5, scrollStepRatio = 0.8 } = options

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [canScrollStart, setCanScrollStart] = useState(false)
  const [canScrollEnd, setCanScrollEnd] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const dragState = useRef<{ startX: number; startScroll: number; dragging: boolean } | null>(null)
  const suppressClick = useRef(false)

  const updateOverflow = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollStart(el.scrollLeft > 1)
    setCanScrollEnd(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  /* overflow muda com resize do viewport e do conteúdo */
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateOverflow()
    let observer: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateOverflow)
      observer.observe(el)
      for (const child of Array.from(el.children)) observer.observe(child)
    }
    el.addEventListener('scroll', updateOverflow, { passive: true })
    return () => {
      observer?.disconnect()
      el.removeEventListener('scroll', updateOverflow)
    }
  }, [updateOverflow])

  const scrollByDirection = useCallback(
    (direction: 1 | -1) => {
      const el = scrollRef.current
      if (!el) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollBy({
        left: direction * el.clientWidth * scrollStepRatio,
        behavior: reduced ? 'auto' : 'smooth'
      })
    },
    [scrollStepRatio]
  )

  /* suprime o click que o browser dispara ao soltar um drag */
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onClickCapture = (event: MouseEvent) => {
      if (suppressClick.current) {
        suppressClick.current = false
        event.preventDefault()
        event.stopPropagation()
      }
    }
    el.addEventListener('click', onClickCapture, true)
    return () => el.removeEventListener('click', onClickCapture, true)
  }, [])

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const el = scrollRef.current
      if (!el || event.pointerType === 'touch') return // touch já rola nativo
      dragState.current = { startX: event.clientX, startScroll: el.scrollLeft, dragging: false }

      const onMove = (e: PointerEvent) => {
        const state = dragState.current
        if (!state) return
        const delta = e.clientX - state.startX
        if (!state.dragging && Math.abs(delta) >= dragThreshold) {
          state.dragging = true
          setIsDragging(true)
        }
        if (state.dragging) el.scrollLeft = state.startScroll - delta
      }

      const onUp = () => {
        const wasDragging = dragState.current?.dragging
        dragState.current = null
        setIsDragging(false)
        if (wasDragging) suppressClick.current = true
        document.removeEventListener('pointermove', onMove)
        document.removeEventListener('pointerup', onUp)
      }

      document.addEventListener('pointermove', onMove)
      document.addEventListener('pointerup', onUp)
    },
    [dragThreshold]
  )

  return { scrollRef, canScrollStart, canScrollEnd, isDragging, scrollByDirection, onPointerDown }
}
