'use client'

import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/masked-hooks/usePrefersReducedMotion'
import { ParallaxRoot } from './MaskedParallax.styles'
import type { MaskedParallaxProps } from './MaskedParallax.types'

/**
 * MaskedParallax — desloca o conteúdo proporcionalmente ao scroll.  
 *
 * `speed` controla a intensidade: 0.5 = metade da velocidade do scroll  
 * (sensação de profundidade), negativo = direção oposta.  
 * Com prefers-reduced-motion, renderiza estático (sem transform nem listener).  
 *
 * @example  
 * <MaskedParallax speed={0.4}>  
 *   <img src="hero-bg.jpg" alt="" />  
 * </MaskedParallax>  
 */
export function MaskedParallax({
  children,
  speed = 0.3,
  axis = 'y',
  className
}: MaskedParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || speed === 0) return

    let raf = 0

    const update = () => {
      const rect = el.getBoundingClientRect()
      // distância do centro do elemento ao centro do viewport
      const viewportCenter = window.innerHeight / 2
      const elementCenter = rect.top + rect.height / 2
      const offset = (elementCenter - viewportCenter) * speed
      el.style.transform = axis === 'y' ? `translateY(${offset}px)` : `translateX(${offset}px)`
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [speed, axis, reduced])

  return (
    <ParallaxRoot ref={ref} className={className}>
      {children}
    </ParallaxRoot>
  )
}
