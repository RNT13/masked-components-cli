// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ThemeProvider } from 'styled-components'
import { maskedTheme } from '../../templates/masked-themes/MaskedThemes/MaskedThemes'

vi.mock('@/styles/useMaskedTheme', () => ({ useMaskedTheme: () => maskedTheme }))

import { MaskedButtonGroup } from '../../templates/masked-buttons/MaskedButton/MaskedButtonGroup'
import SplitButton from '../../templates/masked-buttons/MaskedButton/variants/Split/SplitButton'

afterEach(cleanup)

const OPTIONS = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B', buttonProps: { disabled: true } },
  { value: 'c', label: 'C' }
]

const segments = () => screen.getAllByRole('radio')

describe('MaskedButtonGroup segmented — roving via primitive', () => {
  it('seta seleciona e foca, pulando desabilitado', () => {
    const onChange = vi.fn()
    render(
      <ThemeProvider theme={maskedTheme}>
        <MaskedButtonGroup options={OPTIONS} defaultValue="a" onChange={onChange} />
      </ThemeProvider>
    )
    const [a, , c] = segments()
    a.focus()
    fireEvent.keyDown(a, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenCalledWith('c')
    expect(document.activeElement).toBe(c)
    expect(segments().map((s) => s.tabIndex)).toEqual([-1, -1, 0])
  })

  it('sem seleção, a primeira seta vai à primeira habilitada', () => {
    const onChange = vi.fn()
    render(
      <ThemeProvider theme={maskedTheme}>
        <MaskedButtonGroup options={OPTIONS} onChange={onChange} />
      </ThemeProvider>
    )
    const [a] = segments()
    a.focus()
    fireEvent.keyDown(a, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenCalledWith('a')
  })

  it('End vai à última habilitada', () => {
    const onChange = vi.fn()
    render(
      <ThemeProvider theme={maskedTheme}>
        <MaskedButtonGroup options={OPTIONS} defaultValue="a" onChange={onChange} />
      </ThemeProvider>
    )
    const [a, , c] = segments()
    a.focus()
    fireEvent.keyDown(a, { key: 'End' })
    expect(onChange).toHaveBeenCalledWith('c')
    expect(document.activeElement).toBe(c)
  })
})

describe('SplitButton — primitives de overlay', () => {
  const SPLIT_OPTIONS = [
    { value: 'dup', label: 'Duplicar' },
    { value: 'del', label: 'Excluir' }
  ]

  function renderSplit() {
    return render(
      <ThemeProvider theme={maskedTheme}>
        <SplitButton $variant="split" options={SPLIT_OPTIONS}>
          Ação
        </SplitButton>
      </ThemeProvider>
    )
  }

  it('Escape fecha o menu e devolve o foco à seta', () => {
    renderSplit()
    const trigger = screen.getByTestId('split-button-menu')
    fireEvent.click(trigger)
    expect(screen.getByRole('menu')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('menu')).toBeNull()
    expect(document.activeElement).toBe(trigger)
  })

  it('pointerdown fora fecha; dentro do menu não fecha', () => {
    renderSplit()
    fireEvent.click(screen.getByTestId('split-button-menu'))
    const menu = screen.getByRole('menu')
    fireEvent.pointerDown(menu)
    expect(screen.getByRole('menu')).toBeTruthy()
    fireEvent.pointerDown(document.body)
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
