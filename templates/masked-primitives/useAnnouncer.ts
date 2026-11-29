import { useEffect, useRef } from 'react'

export type AnnouncerPoliteness = 'polite' | 'assertive'

export interface UseAnnouncerOptions {
  /** Politeness da região viva. Default: 'polite'. */
  politeness?: AnnouncerPoliteness
  /** Delay (ms) antes de limpar a mensagem — garante que leitores de tela capturem. Default: 1000. */
  clearAfter?: number
}

export interface UseAnnouncerReturn {
  /** Anuncia uma mensagem para leitores de tela. */
  announce: (message: string) => void
  /** Props para espalhar num elemento que será a live region. */
  announcerProps: {
    'aria-live': AnnouncerPoliteness
    'aria-atomic': 'true'
    role: 'status'
    ref: (node: HTMLElement | null) => void
  }
}

/**
 * useAnnouncer — live region para anúncios de leitores de tela.  
 *
 * Consolida o padrão inline de CommandPalette/Combobox (contagem de  
 * resultados, "nenhum resultado") e serve para Toaster, NotificationCenter  
 * e qualquer feedback assíncrono.  
 *
 * A região é criada sob demanda: `announcerProps` deve ser espalhado num  
 * elemento visualmente oculto renderizado pelo consumidor. Mensagens  
 * iguais consecutivas são re-anunciadas (o nó é limpo antes de escrever).  
 *
 * @example  
 * const { announce, announcerProps } = useAnnouncer()  
 * announce(`${filtered.length} resultados`)  
 * return <span {...announcerProps} className="sr-only" />  
 */
export function useAnnouncer(options: UseAnnouncerOptions = {}): UseAnnouncerReturn {
  const { politeness = 'polite', clearAfter = 1000 } = options

  const nodeRef = useRef<HTMLElement | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(
    () => () => {
      clearTimeout(timerRef.current)
    },
    []
  )

  const announce = (message: string) => {
    const node = nodeRef.current
    if (!node) return

    /* limpa antes de escrever: mesma string duas vezes ainda é anunciada */
    node.textContent = ''
    node.textContent = message

    clearTimeout(timerRef.current)
    if (clearAfter > 0) {
      timerRef.current = setTimeout(() => {
        if (nodeRef.current) nodeRef.current.textContent = ''
      }, clearAfter)
    }
  }

  return {
    announce,
    announcerProps: {
      'aria-live': politeness,
      'aria-atomic': 'true',
      role: 'status',
      ref: (node: HTMLElement | null) => {
        nodeRef.current = node
      }
    }
  }
}
