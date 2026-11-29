// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'  

vi.mock('@/styles/useMaskedTheme', () => ({ useMaskedTheme: () => ({}) }))
vi.mock('@/components/ui/MaskedConfigProvider', () => ({
  useMaskedConfig: () => ({ locale: 'pt-BR' })
}))
vi.mock('../../templates/masked-forms/MaskedCombobox/comboboxTokens', () => ({
  resolveComboboxTokens: () => ({})
}))

import { MaskedCombobox } from '../../templates/masked-forms/MaskedCombobox/MaskedCombobox'

afterEach(cleanup)

const OPTIONS = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
  { value: 'c', label: 'Gamma' }
]

describe('MaskedCombobox — live region', () => {
  it('anuncia a contagem de resultados ao abrir', () => {
    render(<MaskedCombobox options={OPTIONS} />)
    fireEvent.focus(screen.getByRole('combobox'))
    expect(screen.getByRole('status').textContent).toBe('3 resultados')
  })

  it('anuncia "Nenhum resultado" quando o filtro zera a lista', () => {
    render(<MaskedCombobox options={OPTIONS} />)
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'zzzz' } })
    expect(screen.getByRole('status').textContent).toBe('Nenhum resultado')
  })

  it('emptyMessage customizado aparece só na lista; a região viva usa o texto padrão', () => {
    render(<MaskedCombobox options={OPTIONS} emptyMessage="Sem itens" />)
    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'zzzz' } })
    expect(screen.getByRole('status').textContent).toBe('Nenhum resultado')
    expect(screen.getByRole('listbox').textContent).toContain('Sem itens')
  })
})
