// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/styles/useMaskedTheme', () => ({ useMaskedTheme: () => ({}) }))
vi.mock('@/components/ui/MaskedConfigProvider', () => ({
  useMaskedConfig: () => ({ locale: 'pt-BR' })
}))
vi.mock('../../templates/masked-app/MaskedTabs/tabsTokens', () => ({
  resolveTabsTokens: () => ({})
}))

import { MaskedTabs } from '../../templates/masked-app/MaskedTabs/MaskedTabs'

afterEach(cleanup)

const ITEMS = [
  { id: 'a', label: 'Aba A', content: <p>conteúdo A</p> },
  { id: 'b', label: 'Aba B', content: <p>conteúdo B</p> },
  { id: 'c', label: 'Aba C', content: <p>conteúdo C</p>, disabled: true },
  { id: 'd', label: 'Aba D', content: <p>conteúdo D</p> }
]

const tabs = () => screen.getAllByRole('tab')

describe('MaskedTabs + useRovingTabIndex', () => {
  it('só a aba ativa tem tabIndex 0', () => {
    render(<MaskedTabs items={ITEMS} />)
    expect(tabs().map((t) => t.tabIndex)).toEqual([0, -1, -1, -1])
  })

  it('activation=automatic: ArrowRight foca e seleciona, pulando desabilitada', () => {
    const onChange = vi.fn()
    render(<MaskedTabs items={ITEMS} onChange={onChange} />)
    const [a] = tabs()
    a.focus()
    fireEvent.keyDown(a, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(tabs()[1])
    expect(tabs()[1].getAttribute('aria-selected')).toBe('true')
    expect(onChange).toHaveBeenCalledWith('b')

    /* da B pula a C (desabilitada) e vai para a D */
    fireEvent.keyDown(tabs()[1], { key: 'ArrowRight' })
    expect(document.activeElement).toBe(tabs()[3])
    expect(onChange).toHaveBeenLastCalledWith('d')
  })

  it('activation=manual: setas só movem o foco; clique seleciona', () => {
    const onChange = vi.fn()
    render(<MaskedTabs items={ITEMS} activation="manual" onChange={onChange} />)
    const [a] = tabs()
    a.focus()
    fireEvent.keyDown(a, { key: 'ArrowRight' })
    expect(document.activeElement).toBe(tabs()[1])
    expect(tabs()[0].getAttribute('aria-selected')).toBe('true')
    expect(onChange).not.toHaveBeenCalled()

    fireEvent.click(tabs()[1])
    expect(onChange).toHaveBeenCalledWith('b')
    expect(tabs()[1].getAttribute('aria-selected')).toBe('true')
  })

  it('Home/End vão às extremidades habilitadas', () => {
    render(<MaskedTabs items={ITEMS} />)
    const [a] = tabs()
    a.focus()
    fireEvent.keyDown(a, { key: 'End' })
    expect(document.activeElement).toBe(tabs()[3])
    fireEvent.keyDown(tabs()[3], { key: 'Home' })
    expect(document.activeElement).toBe(tabs()[0])
  })

  it('variant=vertical usa ArrowDown/ArrowUp', () => {
    render(<MaskedTabs items={ITEMS} variant="vertical" />)
    const [a] = tabs()
    a.focus()
    fireEvent.keyDown(a, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(tabs()[1])
    fireEvent.keyDown(tabs()[1], { key: 'ArrowUp' })
    expect(document.activeElement).toBe(tabs()[0])
  })

  it('clique atualiza o roving: seta seguinte parte da aba clicada', () => {
    render(<MaskedTabs items={ITEMS} />)
    fireEvent.click(tabs()[3])
    fireEvent.keyDown(tabs()[3], { key: 'ArrowLeft' })
    /* volta para a B, pulando a C desabilitada */
    expect(document.activeElement).toBe(tabs()[1])
  })
})
