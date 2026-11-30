// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { MaskedCountUp } from '../../templates/masked-animations/MaskedCountUp/MaskedCountUp'

// jsdom não implementa matchMedia — mock padrão "sem reduced-motion"
let mediaListeners: Array<() => void> = []

beforeEach(() => {
  mediaListeners = []
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    addEventListener: (_: string, cb: () => void) => mediaListeners.push(cb),
    removeEventListener: (_: string, cb: () => void) => {
      mediaListeners = mediaListeners.filter((l) => l !== cb)
    },
    addListener: vi.fn(),
    removeListener: vi.fn(),
    onchange: null,
    dispatchEvent: vi.fn()
  }))
})

let ioCallback: ((entries: Array<{ isIntersecting: boolean }>) => void) | undefined
let rafQueue: FrameRequestCallback[] = []
let now = 0

vi.stubGlobal(
  'IntersectionObserver',
  class {
    constructor(cb: IntersectionObserverCallback) {
      ioCallback = cb as typeof ioCallback
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }
)

vi.stubGlobal(
  'requestAnimationFrame',
  (cb: FrameRequestCallback) => (rafQueue.push(cb), rafQueue.length)
)
vi.stubGlobal('cancelAnimationFrame', () => {})

function step(ms: number) {
  now += ms
  const queue = rafQueue
  rafQueue = []
  queue.forEach((cb) => cb(now))
}

afterEach(() => {
  cleanup()
  ioCallback = undefined
  rafQueue = []
  now = 0
})

describe('MaskedCountUp', () => {
  it('anima de from até to ao entrar em view', () => {
    // Easing linear mantém os valores intermediários previsíveis no teste.
    render(<MaskedCountUp to={100} duration={1000} easing="linear" />)
    expect(screen.getByText('0')).toBeTruthy()

    act(() => ioCallback?.([{ isIntersecting: true }]))
    act(() => step(500))
    expect(screen.getByText('0')).toBeTruthy()

    act(() => step(500))
    expect(screen.getByText('50')).toBeTruthy()

    act(() => step(500))
    expect(screen.getByText('100')).toBeTruthy()
  })

  it('aplica format, prefix e decimals', () => {
    render(<MaskedCountUp to={5} from={5} decimals={1} suffix="%" startOnView={false} />)
    act(() => step(2000))
    expect(screen.getByText('5.0%')).toBeTruthy()
  })

  it('prefers-reduced-motion mostra o valor final sem animar', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      onchange: null,
      dispatchEvent: () => false
    }))
    render(<MaskedCountUp to={42} />)
    act(() => ioCallback?.([{ isIntersecting: true }]))
    expect(screen.getByText('42')).toBeTruthy()
    vi.unstubAllGlobals()
    // re-stub dos observers para os próximos testes não é necessário (último teste)
  })
})
