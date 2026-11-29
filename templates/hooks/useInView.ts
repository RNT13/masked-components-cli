'use client'

import { useIntersectionObserver } from '@/hooks/masked-primitives/useIntersectionObserver'

/**
 * useInView — visibilidade simplificada de um elemento.
 * Wrapper sobre useIntersectionObserver (masked-primitives).
 *
 * @example
 * const { ref, isVisible } = useInView<HTMLDivElement>(0.2, true)
 */
export function useInView<T extends HTMLElement>(threshold = 0.1, once = false) {
  const { ref, isIntersecting } = useIntersectionObserver<T>({ threshold, once })

  return { ref, isVisible: isIntersecting }
}
