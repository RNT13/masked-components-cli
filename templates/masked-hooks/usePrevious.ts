import { useEffect, useRef } from 'react'

/**
 * usePrevious — retorna o valor do render anterior.  
 * Útil para comparar props, animar transições e detectar mudanças.  
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined)
  useEffect(() => {
    ref.current = value
  }, [value])
  return ref.current
}
