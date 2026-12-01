// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { MaskedParallax } from '../../templates/masked-animations/MaskedParallax/MaskedParallax'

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

describe('MaskedParallax', () => {
  beforeEach(() => mockMatchMedia(false))
  afterEach(cleanup)

  it('aplica transform proporcional à posição no viewport', () => {
    let rafCb: FrameRequestCallback | undefined
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafCb = cb
      return 1
    })
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {})

    const { container } = render(
      <MaskedParallax speed={0.5}>
        <span>conteúdo</span>
      </MaskedParallax>
    )
    const el = container.firstElementChild as HTMLElement

    // jsdom retorna getBoundingClientRect zerado → offset = (0 + 0 - innerHeight/2) * 0.5
    // innerHeight padrão do jsdom = 768 → offset = -192
    expect(el.style.transform).toBe('translateY(-192px)')

    // simula scroll → reagenda via rAF
    window.dispatchEvent(new Event('scroll'))
    rafCb?.(0)
    expect(el.style.transform).toContain('translateY(')
  })

  it('speed=0 não aplica transform', () => {
    const { container } = render(
      <MaskedParallax speed={0}>
        <span>conteúdo</span>
      </MaskedParallax>
    )
    expect((container.firstElementChild as HTMLElement).style.transform).toBe('')
  })

  it('prefers-reduced-motion não aplica transform nem registra listener', () => {
    mockMatchMedia(true)
    const addSpy = vi.spyOn(window, 'addEventListener')
    const { container } = render(
      <MaskedParallax speed={0.5}>
        <span>conteúdo</span>
      </MaskedParallax>
    )
    expect((container.firstElementChild as HTMLElement).style.transform).toBe('')
    expect(addSpy).not.toHaveBeenCalledWith('scroll', expect.anything(), expect.anything())
  })
})
