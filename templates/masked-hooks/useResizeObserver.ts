'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'

export interface UseResizeObserverReturn<T extends HTMLElement> {
  ref: RefObject<T | null>
  entry: ResizeObserverEntry | undefined
  /** contentRect.width do último resize (0 antes do primeiro) */
  width: number
  /** contentRect.height do último resize (0 antes do primeiro) */
  height: number
}

/**
 * useResizeObserver — observa mudanças de tamanho de um elemento.  
 *
 * Base para auto-positioning (popover), auto-resize (textarea),  
 * virtualização e responsividade por container. SSR-safe.  
 *
 * @example  
 * const { ref, width } = useResizeObserver<HTMLDivElement>()  
 */
export function useResizeObserver<T extends HTMLElement>(
  enabled = true
): UseResizeObserverReturn<T> {
  const ref = useRef<T | null>(null)
  const [entry, setEntry] = useState<ResizeObserverEntry>()

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return
    if (typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver(([next]) => {
      if (next) setEntry(next)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [enabled])

  const rect = entry?.contentRect
  return { ref, entry, width: rect?.width ?? 0, height: rect?.height ?? 0 }
}
