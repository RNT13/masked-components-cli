import { useCallback } from 'react'
import { useControllable } from './useControllable'

export interface UsePaginationOptions {
  /** Total de páginas (mínimo 1). */
  pageCount: number
  /** Página inicial no modo não controlado. */
  defaultPage?: number
  /** Página controlada (1-based). */
  page?: number
  /** Chamado com a nova página sempre que ela muda. */
  onChange?: (page: number) => void
}

export interface UsePaginationReturn {
  /** Página atual, sempre dentro de [1, pageCount]. */
  page: number
  /** Vai para uma página específica (clamped). */
  setPage: (page: number) => void
  next: () => void
  prev: () => void
  first: () => void
  last: () => void
  canNext: boolean
  canPrev: boolean
  pageCount: number
}

/**
 * Estado de paginação 1-based, controlado ou não, com navegação clamped.  
 * Independente de componente — serve para listas, tabelas e grids próprios.  
 *
 * @example  
 * const { page, setPage, canNext, next } = usePagination({ pageCount: 12 })  
 */
export function usePagination({
  pageCount,
  defaultPage = 1,
  page,
  onChange
}: UsePaginationOptions): UsePaginationReturn {
  const total = Math.max(1, Math.floor(pageCount))

  const [rawPage, setRawPage] = useControllable<number>({
    value: page,
    defaultValue: defaultPage,
    onChange
  })

  const current = Math.min(Math.max(1, rawPage), total)

  const setPage = useCallback(
    (next: number) => {
      setRawPage(Math.min(Math.max(1, next), total))
    },
    [setRawPage, total]
  )

  return {
    page: current,
    setPage,
    next: useCallback(() => setPage(current + 1), [setPage, current]),
    prev: useCallback(() => setPage(current - 1), [setPage, current]),
    first: useCallback(() => setPage(1), [setPage]),
    last: useCallback(() => setPage(total), [setPage, total]),
    canNext: current < total,
    canPrev: current > 1,
    pageCount: total
  }
}
