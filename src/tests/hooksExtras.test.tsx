// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useToggle } from '../../templates/masked-hooks/useToggle'
import { useDisclosure } from '../../templates/masked-hooks/useDisclosure'
import { usePrevious } from '../../templates/masked-hooks/usePrevious'
import { usePagination } from '../../templates/masked-hooks/usePagination'

describe('useToggle', () => {
  it('alterna e seta valor direto', () => {
    const { result } = renderHook(() => useToggle())
    expect(result.current[0]).toBe(false)
    act(() => result.current[1]())
    expect(result.current[0]).toBe(true)
    act(() => result.current[2](false))
    expect(result.current[0]).toBe(false)
  })
})

describe('useDisclosure', () => {
  it('open/close/toggle', () => {
    const { result } = renderHook(() => useDisclosure())
    expect(result.current.isOpen).toBe(false)
    act(() => result.current.open())
    expect(result.current.isOpen).toBe(true)
    act(() => result.current.toggle())
    expect(result.current.isOpen).toBe(false)
    act(() => result.current.open())
    act(() => result.current.close())
    expect(result.current.isOpen).toBe(false)
  })
})

describe('usePrevious', () => {
  it('retorna o valor do render anterior', () => {
    const { result, rerender } = renderHook(({ v }) => usePrevious(v), {
      initialProps: { v: 'a' }
    })
    expect(result.current).toBeUndefined()
    rerender({ v: 'b' })
    expect(result.current).toBe('a')
    rerender({ v: 'c' })
    expect(result.current).toBe('b')
  })
})

describe('usePagination', () => {
  it('navega com clamp nos limites', () => {
    const { result } = renderHook(() => usePagination({ pageCount: 3 }))
    expect(result.current.page).toBe(1)
    expect(result.current.canPrev).toBe(false)

    act(() => result.current.next())
    expect(result.current.page).toBe(2)

    act(() => result.current.last())
    expect(result.current.page).toBe(3)
    expect(result.current.canNext).toBe(false)

    act(() => result.current.next())
    expect(result.current.page).toBe(3)

    act(() => result.current.prev())
    expect(result.current.page).toBe(2)

    act(() => result.current.setPage(99))
    expect(result.current.page).toBe(3)
    act(() => result.current.setPage(0))
    expect(result.current.page).toBe(1)
  })

  it('modo controlado delega ao onChange', () => {
    const onChange = vi.fn()
    const { result } = renderHook(() => usePagination({ pageCount: 5, page: 2, onChange }))
    act(() => result.current.next())
    expect(onChange).toHaveBeenCalledWith(3)
    expect(result.current.page).toBe(2)
  })

  it('pageCount mínimo é 1', () => {
    const { result } = renderHook(() => usePagination({ pageCount: 0 }))
    expect(result.current.pageCount).toBe(1)
    expect(result.current.page).toBe(1)
  })
})
