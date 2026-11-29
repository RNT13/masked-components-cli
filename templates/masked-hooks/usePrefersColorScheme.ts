'use client'

import { useMediaQuery } from './useMediaQuery'

export type PreferredColorScheme = 'light' | 'dark'

/**
 * usePrefersColorScheme — esquema de cores preferido do SO.  
 *
 * Base para temas com opção "system". SSR-safe: assume 'light'  
 * quando matchMedia não existe.  
 */
export function usePrefersColorScheme(): PreferredColorScheme {
  return useMediaQuery('(prefers-color-scheme: dark)') ? 'dark' : 'light'
}
