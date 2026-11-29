'use client'

import { useMediaQuery } from './useMediaQuery'

/**
 * usePrefersReducedMotion — true quando o usuário pediu menos movimento.  
 *
 * Componentes de animação devem desligar reveal/continuous quando true.  
 */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
