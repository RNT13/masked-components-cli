'use client'

import { useEffect, useRef } from 'react'

/**
 * useInterval — setInterval declarativo, sem stale closure.  
 *
 * `delay = null` pausa. O callback pode mudar a cada render sem  
 * reiniciar o timer.  
 *
 * @example  
 * useInterval(() => tick(), running ? 1000 : null)  
 */
export function useInterval(callback: () => void, delay: number | null): void {
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  useEffect(() => {
    if (delay === null) return
    const id = setInterval(() => {
      // Guard: se o ambiente foi desmontado sem cleanup do React
      // (ex.: teardown do jsdom com timer pendente), não dispara
      // setState num componente morto.
      if (typeof window === 'undefined') return
      callbackRef.current()
    }, delay)
    return () => clearInterval(id)
  }, [delay])
}
