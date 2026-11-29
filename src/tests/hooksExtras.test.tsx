// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useToggle } from '../../templates/masked-hooks/useToggle'
import { useDisclosure } from '../../templates/masked-hooks/useDisclosure'
import { usePrevious } from '../../templates/masked-hooks/usePrevious'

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
