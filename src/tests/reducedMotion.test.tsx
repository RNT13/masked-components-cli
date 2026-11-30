// @vitest-environment jsdom

import { describe, expect, it, vi } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { afterEach } from 'vitest'
import { MaskedAnimation } from '../../templates/masked-animations/MaskedAnimation/MaskedAnimation'  

// jsdom não implementa matchMedia — stub mínimo
if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  })) as unknown as typeof window.matchMedia
}

afterEach(() => cleanup())

/**
 * O guard de reduced-motion é injetado dentro do css do styled-component.  
 * Como o styled-components acumula regras de renders anteriores no <style>,  
 * verificamos se existe um bloco @media (prefers-reduced-motion: reduce)  
 * que mencione a classe do elemento renderizado — em vez de buscar o  
 * guard no CSS global inteiro.  
 */
function guardCovers(el: HTMLElement): boolean {
  const classes = [...el.classList]
  const css = [...document.querySelectorAll('style')].map((s) => s.textContent ?? '').join('\n')
  const mediaBlocks = css.match(/@media \(prefers-reduced-motion: reduce\)\{[^}]*\}/g) ?? []
  return mediaBlocks.some((block) => classes.some((c) => block.includes(`.${c}`)))
}

describe('MaskedAnimation — prefers-reduced-motion', () => {
  it('injeta o guard de reduced-motion por padrão', () => {
    const { container } = render(
      <MaskedAnimation variant="revealFadeInUp" trigger="mount">
        <div>conteúdo</div>
      </MaskedAnimation>
    )
    const el = container.firstElementChild as HTMLElement
    expect(guardCovers(el)).toBe(true)
  })

  it('respectReducedMotion=false não injeta o guard', () => {
    const { container } = render(
      <MaskedAnimation variant="revealFadeInUp" trigger="mount" respectReducedMotion={false}>
        <div>conteúdo</div>
      </MaskedAnimation>
    )
    const el = container.firstElementChild as HTMLElement
    expect(guardCovers(el)).toBe(false)
  })

  it('o guard também cobre transitions (variantes controlled)', () => {
    const { container } = render(
      <MaskedAnimation variant="controlledFadeLift" trigger="mount" isOn>
        <div>conteúdo</div>
      </MaskedAnimation>
    )
    const el = container.firstElementChild as HTMLElement
    expect(guardCovers(el)).toBe(true)
  })
})
