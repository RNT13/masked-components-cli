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
    const id = setInterval(() => callbackRef.current(), delay)
    return () => clearInterval(id)
  }, [delay])
}
