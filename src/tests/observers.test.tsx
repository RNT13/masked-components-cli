// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useIntersectionObserver } from '../../templates/masked-hooks/useIntersectionObserver'
import { useInView } from '../../templates/masked-hooks/useInView'  
import { useResizeObserver } from '../../templates/masked-hooks/useResizeObserver'

type IOCallback = (entries: Array<Partial<IntersectionObserverEntry>>) => void

let ioCallback: IOCallback | null = null
let ioDisconnect: ReturnType<typeof vi.fn>
let roCallback: ((entries: Array<Partial<ResizeObserverEntry>>) => void) | null = null

beforeEach(() => {
  ioCallback = null
  roCallback = null
  ioDisconnect = vi.fn()

  class FakeIO {
    constructor(cb: IOCallback) {
      ioCallback = cb
    }
    observe() {}
    unobserve() {}
    disconnect() {
      ioDisconnect()
    }
  }
  class FakeRO {
    constructor(cb: (entries: Array<Partial<ResizeObserverEntry>>) => void) {
      roCallback = cb
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  vi.stubGlobal('IntersectionObserver', FakeIO)
  vi.stubGlobal('ResizeObserver', FakeRO)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function intersect(isIntersecting: boolean) {
  act(() => {
    ioCallback?.([{ isIntersecting }])
  })
}

describe('useIntersectionObserver', () => {
  it('reporta isIntersecting e a entry crua', () => {
    function El() {
      const { ref, isIntersecting, entry } = useIntersectionObserver<HTMLDivElement>()
      return (
        <div
          ref={ref}
          data-testid="el"
          data-vis={String(isIntersecting)}
          data-has-entry={String(entry != null)}
        />
      )
    }
    render(<El />)
    const el = document.querySelector('[data-testid="el"]')!
    expect(el.getAttribute('data-vis')).toBe('false')
    intersect(true)
    expect(el.getAttribute('data-vis')).toBe('true')
    expect(el.getAttribute('data-has-entry')).toBe('true')
    intersect(false)
    expect(el.getAttribute('data-vis')).toBe('false')
  })

  it('once: desconecta após a primeira interseção', () => {
    function El() {
      const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ once: true })
      return <div ref={ref} data-testid="el" data-vis={String(isIntersecting)} />
    }
    render(<El />)
    const el = document.querySelector('[data-testid="el"]')!
    intersect(true)
    expect(el.getAttribute('data-vis')).toBe('true')
    expect(ioDisconnect).toHaveBeenCalled()
  })

  it('enabled=false não cria observer', () => {
    function El() {
      const { ref } = useIntersectionObserver<HTMLDivElement>({ enabled: false })
      return <div ref={ref} />
    }
    render(<El />)
    expect(ioCallback).toBeNull()
  })
})

describe('useInView (wrapper)', () => {
  it('mantém a API { ref, isVisible } e respeita once', () => {
    function El() {
      const { ref, isVisible } = useInView<HTMLDivElement>(0.1, true)
      return <div ref={ref} data-testid="el" data-vis={String(isVisible)} />
    }
    render(<El />)
    const el = document.querySelector('[data-testid="el"]')!
    expect(el.getAttribute('data-vis')).toBe('false')
    intersect(true)
    expect(el.getAttribute('data-vis')).toBe('true')
    expect(ioDisconnect).toHaveBeenCalled()
  })
})

describe('useResizeObserver', () => {
  it('expõe width/height do contentRect', () => {
    function El() {
      const { ref, width, height } = useResizeObserver<HTMLDivElement>()
      return <div ref={ref} data-testid="el" data-w={width} data-h={height} />
    }
    render(<El />)
    const el = screen.getByTestId('el')
    expect(el.getAttribute('data-w')).toBe('0')
    act(() => {
      roCallback?.([{ contentRect: { width: 320, height: 200 } } as ResizeObserverEntry])
    })
    expect(el.getAttribute('data-w')).toBe('320')
    expect(el.getAttribute('data-h')).toBe('200')
  })
})
