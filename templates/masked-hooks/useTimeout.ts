'use client'

import { useEffect, useRef } from 'react'

/**
 * useTimeout — setTimeout declarativo, sem stale closure.  
 *
 * `delay = null` cancela. Mudanças em `delay` reiniciam o timer.  
 *
 * @example  
 * useTimeout(() => setOpen(false), autoHide ? 5000 : null)  
 */
export function useTimeout(callback: () => void, delay: number | null): void {
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    if (delay === null) return
    const id = setTimeout(() => callbackRef.current(), delay)
    return () => clearTimeout(id)
  }, [delay])
}
