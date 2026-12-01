'use client'

import { useMemo } from 'react'
import { useInView } from '@/hooks/masked-hooks/useInView'
import { usePrefersReducedMotion } from '@/hooks/masked-hooks/usePrefersReducedMotion'
import { RevealRoot, RevealUnit } from './MaskedTextReveal.styles'
import type { MaskedTextRevealProps } from './MaskedTextReveal.types'

/**
 * MaskedTextReveal — revela texto por palavra ou caractere com stagger.  
 *
 * Antes de entrar em view (ou com prefers-reduced-motion) o texto completo  
 * fica visível — SEO/no-JS friendly.  
 *
 * @example  
 * <MaskedTextReveal text="Título impactante" by="word" effect="fadeUp" />  
 * <MaskedTextReveal text="Letra a letra" by="char" stagger={30} />  
 */
export function MaskedTextReveal({
  text,
  by = 'word',
  effect = 'fadeUp',
  stagger = 40,
  duration = 400,
  delay = 0,
  startOnMount = false,
  as = 'p',
  className
}: MaskedTextRevealProps) {
  const { ref, isVisible } = useInView<HTMLSpanElement>(0.2, true)
  const reduced = usePrefersReducedMotion()
  const started = startOnMount || isVisible

  const units = useMemo(() => {
    if (by === 'char') return text.split('')
    // preserva os espaços como unidades próprias para manter o texto intacto
    return text.split(/(\s+)/).filter((part) => part.length > 0)
  }, [text, by])

  if (reduced) {
    return (
      <RevealRoot ref={ref} as={as} className={className} aria-label={text}>
        {text}
      </RevealRoot>
    )
  }

  return (
    <RevealRoot ref={ref} as={as} className={className} aria-label={text}>
      {units.map((unit, i) => (
        <RevealUnit
          key={i}
          aria-hidden="true"
          $effect={effect}
          $duration={duration}
          $delay={delay + i * stagger}
          $started={started}
        >
          {unit}
        </RevealUnit>
      ))}
    </RevealRoot>
  )
}
