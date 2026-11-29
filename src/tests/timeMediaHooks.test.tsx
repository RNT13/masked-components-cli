// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useInterval } from '../../templates/masked-hooks/useInterval'
import { useTimeout } from '../../templates/masked-hooks/useTimeout'
import { usePrefersReducedMotion } from '../../templates/masked-hooks/usePrefersReducedMotion'
import { usePrefersColorScheme } from '../../templates/masked-hooks/usePrefersColorScheme'

type Listener = (e: { matches: boolean }) => void
const listeners = new Map<string, Set<Listener>>()
const matchesByQuery = new Map<string, boolean>()

function setMatch(query: string, matches: boolean) {
  matchesByQuery.set(query, matches)
  listeners.get(query)?.forEach((fn) => fn({ matches }))
}

beforeEach(() => {
  listeners.clear()
  matchesByQuery.clear()
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: matchesByQuery.get(query) ?? false,
    media: query,
    addEventListener: (_: string, fn: Listener) => {
      if (!listeners.has(query)) listeners.set(query, new Set())
      listeners.get(query)!.add(fn)
    },
    removeEventListener: (_: string, fn: Listener) => listeners.get(query)?.delete(fn),
    addListener: (fn: Listener) => {
      if (!listeners.has(query)) listeners.set(query, new Set())
      listeners.get(query)!.add(fn)
    },
    removeListener: (fn: Listener) => listeners.get(query)?.delete(fn),
    onchange: null,
    dispatchEvent: () => false
  }))
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('useInterval', () => {
  it('dispara a cada delay e pausa com null', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    function El({ delay }: { delay: number | null }) {
      useInterval(fn, delay)
      return null
    }
    const { rerender } = render(<El delay={100} />)
    act(() => void vi.advanceTimersByTime(350))
    expect(fn).toHaveBeenCalledTimes(3)
    rerender(<El delay={null} />)
    act(() => void vi.advanceTimersByTime(500))
    expect(fn).toHaveBeenCalledTimes(3)
  })
})

describe('useTimeout', () => {
  it('dispara uma vez e não repete', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    function El() {
      useTimeout(fn, 200)
      return null
    }
    render(<El />)
    act(() => void vi.advanceTimersByTime(1000))
    expect(fn).toHaveBeenCalledTimes(1)
  })
})

describe('usePrefersReducedMotion', () => {
  it('reflete a media query e reage a mudanças', () => {
    function El() {
      const reduced = usePrefersReducedMotion()
      return <span data-testid="v" data-v={reduced} />
    }
    render(<El />)
    expect(screen.getByTestId('v').getAttribute('data-v')).toBe('false')
    act(() => setMatch('(prefers-reduced-motion: reduce)', true))
    expect(screen.getByTestId('v').getAttribute('data-v')).toBe('true')
  })
})

describe('usePrefersColorScheme', () => {
  it('retorna dark quando o SO prefere dark', () => {
    setMatch('(prefers-color-scheme: dark)', true)
    function El() {
      const scheme = usePrefersColorScheme()
      return <span data-testid="v">{scheme}</span>
    }
    render(<El />)
    expect(screen.getByTestId('v').textContent).toBe('dark')
  })
})
