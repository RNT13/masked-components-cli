// @vitest-environment jsdom

import { act, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { MaskedTypewriter } from '../../templates/masked-animations/MaskedTypewriter/MaskedTypewriter'

let ioCallback: ((entries: IntersectionObserverEntry[]) => void) | undefined

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false
    })
  })
}

beforeEach(() => {
  ioCallback = undefined
  mockMatchMedia(false)
  class IO {
    observe = () => {}
    unobserve = () => {}
    disconnect = () => {}
    constructor(cb: IntersectionObserverCallback) {
      ioCallback = (entries) => cb(entries, this as unknown as IntersectionObserver)
    }
  }
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: IO
  })
  Object.defineProperty(globalThis, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: IO
  })
})

const intersect = () =>
  act(() => {
    ioCallback?.([{ isIntersecting: true } as IntersectionObserverEntry])
  })

describe('MaskedTypewriter', () => {
  it('mostra o texto completo antes de entrar em view (SEO/no-JS)', () => {
    render(<MaskedTypewriter text="abc" cursor={false} />)
    expect(screen.getByLabelText('abc').textContent).toBe('abc')
  })

  it('digita caractere a caractere ao entrar em view (timers reais)', async () => {
    render(<MaskedTypewriter text="ab" speed={5} cursor={false} />)
    intersect()
    await waitFor(() => expect(screen.getByLabelText('ab').textContent).toBe('ab'), {
      timeout: 2000
    })
  })

  it('cicla entre textos: digita, pausa, apaga e troca (timers reais)', async () => {
    render(
      <MaskedTypewriter text={['ab', 'xy']} speed={5} deleteSpeed={5} pause={10} cursor={false} />
    )
    intersect()
    await waitFor(() => expect(screen.getByLabelText('xy').textContent).toBe('xy'), {
      timeout: 3000
    })
  })

  it('não reinicia quando o array de textos é recriado com o mesmo conteúdo', async () => {
    const props = { speed: 200, deleteSpeed: 5, pause: 1000, cursor: false }
    const { container, rerender } = render(<MaskedTypewriter text={['ab', 'xy']} {...props} />)
    intersect()

    await waitFor(() => expect(container.textContent).toBe('a'), { timeout: 2000 })
    rerender(<MaskedTypewriter text={['ab', 'xy']} {...props} />)

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 25))
    })
    expect(container.textContent).toBe('a')
  })

  it('prefers-reduced-motion mostra o texto completo sem animar', () => {
    mockMatchMedia(true)
    render(<MaskedTypewriter text="completo" cursor={false} />)
    expect(screen.getByLabelText('completo').textContent).toBe('completo')
  })
})
