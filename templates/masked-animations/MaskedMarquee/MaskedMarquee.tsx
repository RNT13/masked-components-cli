'use client'

import { usePrefersReducedMotion } from '@/hooks/masked-hooks/usePrefersReducedMotion'
import { MarqueeGroup, MarqueeRoot, MarqueeTrack } from './MaskedMarquee.styles'
import type { MaskedMarqueeProps } from './MaskedMarquee.types'

/**
 * MaskedMarquee — scroll horizontal infinito de conteúdo.  
 *
 * Duplica os children para um loop perfeito (a track desloca 50%).  
 * A cópia é `aria-hidden` — screen readers leem o conteúdo uma vez.  
 * Com `prefers-reduced-motion`, renderiza uma única cópia estática.  
 *
 * @example  
 * <MaskedMarquee speed={15} pauseOnHover>  
 *   <Logo src="a.svg" /><Logo src="b.svg" /><Logo src="c.svg" />  
 * </MaskedMarquee>  
 */
export function MaskedMarquee({
  children,
  speed = 20,
  direction = 'left',
  pauseOnHover = true,
  gap = '2rem',
  className
}: MaskedMarqueeProps) {
  const reduced = usePrefersReducedMotion()

  return (
    <MarqueeRoot className={className}>
      <MarqueeTrack
        $speed={speed}
        $direction={direction}
        $pauseOnHover={pauseOnHover}
        $gap={gap}
        $animated={!reduced}
      >
        <MarqueeGroup $gap={gap}>{children}</MarqueeGroup>
        {!reduced && (
          <MarqueeGroup $gap={gap} aria-hidden="true">
            {children}
          </MarqueeGroup>
        )}
      </MarqueeTrack>
    </MarqueeRoot>
  )
}
