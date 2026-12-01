// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { MaskedMarquee } from '../../templates/masked-animations/MaskedMarquee/MaskedMarquee'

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

describe('MaskedMarquee', () => {
  beforeEach(() => mockMatchMedia(false))
  afterEach(cleanup)

  it('duplica o conteúdo para o loop e marca a cópia como aria-hidden', () => {
    render(
      <MaskedMarquee>
        <span>logo</span>
      </MaskedMarquee>
    )
    const copies = screen.getAllByText('logo')
    expect(copies).toHaveLength(2)
    // a segunda cópia está dentro de um grupo aria-hidden
    expect(copies[1].closest('[aria-hidden="true"]')).toBeTruthy()
    // a primeira não
    expect(copies[0].closest('[aria-hidden="true"]')).toBeNull()
  })

  it('injeta a animação de marquee com a duração configurada', () => {
    const { container } = render(
      <MaskedMarquee speed={15} direction="right">
        <span>item</span>
      </MaskedMarquee>
    )
    const style = document.querySelector('style')?.textContent ?? ''
    expect(style).toContain('15s')
    expect(style).toContain('infinite')
    expect(container.firstChild).toBeTruthy()
  })

  it('prefers-reduced-motion renderiza uma única cópia estática', () => {
    mockMatchMedia(true)
    const { container } = render(
      <MaskedMarquee>
        <span>logo</span>
      </MaskedMarquee>
    )
    // um child renderizado uma vez — sem a track duplicada aria-hidden
    expect(screen.getAllByText('logo')).toHaveLength(1)
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(0)
  })
})
