// @vitest-environment jsdom

import { act, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { MaskedTextReveal } from '../../templates/masked-animations/MaskedTextReveal/MaskedTextReveal'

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

function intersect() {
  act(() => ioCallback?.([{ isIntersecting: true } as IntersectionObserverEntry]))
}

beforeEach(() => {
  ioCallback = undefined
  mockMatchMedia(false)
  class IO {
    constructor(cb: (entries: IntersectionObserverEntry[]) => void) {
      ioCallback = cb
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  // @ts-expect-error mock
  window.IntersectionObserver = IO
})

describe('MaskedTextReveal', () => {
  it('divide o texto em palavras com delays escalonados', () => {
    render(<MaskedTextReveal text="olá mundo" by="word" stagger={50} cursor={undefined as never} />)
    intersect()
    const units = screen.getByLabelText('olá mundo').querySelectorAll('span[aria-hidden="true"]')
    // 'olá' + ' ' + 'mundo' = 3 unidades
    expect(units.length).toBe(3)
    expect(units[0].textContent).toBe('olá')
    expect(units[2].textContent).toBe('mundo')
  })

  it('divide por caractere quando by="char"', () => {
    render(<MaskedTextReveal text="ab" by="char" />)
    intersect()
    const units = screen.getByLabelText('ab').querySelectorAll('span[aria-hidden="true"]')
    expect(units.length).toBe(2)
    expect(units[0].textContent).toBe('a')
    expect(units[1].textContent).toBe('b')
  })

  it('prefers-reduced-motion mostra o texto completo sem unidades', () => {
    mockMatchMedia(true)
    render(<MaskedTextReveal text="texto inteiro" />)
    const root = screen.getByLabelText('texto inteiro')
    expect(root.textContent).toBe('texto inteiro')
    expect(root.querySelectorAll('span[aria-hidden="true"]').length).toBe(0)
  })
})
