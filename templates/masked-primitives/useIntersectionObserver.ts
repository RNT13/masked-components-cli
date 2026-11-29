'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'

export interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  /** dispara uma única vez e desconecta (default: false) */
  once?: boolean
  /** pausa o observer sem desmontar (default: true) */
  enabled?: boolean
}

export interface UseIntersectionObserverReturn<T extends HTMLElement> {
  ref: RefObject<T | null>
  entry: IntersectionObserverEntry | undefined
  isIntersecting: boolean
}

/**
 * useIntersectionObserver — primitive genérica sobre IntersectionObserver.  
 *
 * Base de `useInView` (masked-animations) e de futuros consumidores  
 * (sticky, infinite scroll, lazy media). SSR-safe: não observa sem elemento.  
 *
 * @example  
 * const { ref, isIntersecting, entry } = useIntersectionObserver<HTMLDivElement>({  
 *   threshold: [0, 0.5, 1],  
 *   rootMargin: '0px 0px -10% 0px'  
 * })  
 */
export function useIntersectionObserver<T extends HTMLElement>(
  options: UseIntersectionObserverOptions = {}
): UseIntersectionObserverReturn<T> {
  const { once = false, enabled = true, threshold, root, rootMargin } = options
  const ref = useRef<T | null>(null)
  const [entry, setEntry] = useState<IntersectionObserverEntry>()

  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([next]) => {
        if (!next) return
        setEntry(next)
        if (once && next.isIntersecting) observer.disconnect()
      },
      { threshold, root, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [once, enabled, threshold, root, rootMargin])

  return { ref, entry, isIntersecting: entry?.isIntersecting ?? false }
}
