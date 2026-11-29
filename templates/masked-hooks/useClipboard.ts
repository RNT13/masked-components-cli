'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseClipboardOptions {
  /**
   * Tempo em milissegundos para redefinir copied.
   * Utilize 0 para desabilitar a redefinição automática.
   */
  resetAfter?: number
}

export interface UseClipboardReturn {
  copied: boolean
  error: Error | null
  copy: (text: string) => Promise<boolean>
  reset: () => void
}

/**
 * Hook para copiar textos utilizando a Clipboard API.
 *
 * Recursos:
 * - Estado de sucesso da cópia.
 * - Tratamento de erros.
 * - Redefinição automática do estado.
 * - Compatibilidade com SSR.
 * - Proteção contra resultados de operações antigas.
 *
 * @example
 * const { copy, copied, error, reset } = useClipboard()
 *
 * await copy('https://example.com')
 */
export function useClipboard({ resetAfter = 2000 }: UseClipboardOptions = {}): UseClipboardReturn {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const requestRef = useRef(0)

  const clearResetTimeout = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const reset = useCallback(() => {
    requestRef.current += 1
    clearResetTimeout()
    setCopied(false)
    setError(null)
  }, [clearResetTimeout])

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      const requestId = ++requestRef.current

      clearResetTimeout()
      setCopied(false)
      setError(null)

      try {
        if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
          throw new Error('Clipboard API não está disponível neste ambiente.')
        }

        await navigator.clipboard.writeText(text)

        if (requestRef.current !== requestId) return false

        setCopied(true)

        if (Number.isFinite(resetAfter) && resetAfter > 0) {
          timeoutRef.current = setTimeout(() => {
            if (requestRef.current !== requestId) return

            setCopied(false)
            timeoutRef.current = null
          }, resetAfter)
        }

        return true
      } catch (cause: unknown) {
        if (requestRef.current !== requestId) return false

        setCopied(false)
        setError(cause instanceof Error ? cause : new Error('Não foi possível copiar o conteúdo.'))

        return false
      }
    },
    [clearResetTimeout, resetAfter]
  )

  useEffect(() => {
    return () => {
      requestRef.current += 1
      clearResetTimeout()
    }
  }, [clearResetTimeout])

  return {
    copied,
    error,
    copy,
    reset
  }
}
