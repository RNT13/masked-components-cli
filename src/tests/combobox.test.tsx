// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MaskedCombobox } from '../../templates/masked-forms/MaskedCombobox/MaskedCombobox'

afterEach(() => cleanup())

const options = [
  { value: 'br', label: 'Brasil' },
  { value: 'pt', label: 'Portugal' },
  { value: 'mz', label: 'Moçambique', keywords: ['africa'] },
  { value: 'jp', label: 'Japão', disabled: true }
]

describe('MaskedCombobox', () => {
  it('digitar filtra por relevância e Enter seleciona o destacado', () => {
    const onChange = vi.fn()
    render(<MaskedCombobox options={options} onChange={onChange} />)
    const input = screen.getByRole('combobox')

    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'port' } })
    expect(screen.queryByText('Brasil')).toBeNull()
    expect(screen.getByText('Portugal')).toBeTruthy()

    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onChange).toHaveBeenCalledWith('pt')
    expect((input as HTMLInputElement).value).toBe('Portugal')
  })

  it('keywords participam da busca; opção disabled não é selecionável', () => {
    const onChange = vi.fn()
    render(<MaskedCombobox options={options} onChange={onChange} />)
    const input = screen.getByRole('combobox')

    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'africa' } })
    expect(screen.getByText('Moçambique')).toBeTruthy()

    fireEvent.change(input, { target: { value: 'jap' } })
    const opt = screen.getByText('Japão')
    fireEvent.click(opt)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('Escape fecha e restaura o rótulo da seleção', () => {
    render(<MaskedCombobox options={options} defaultValue="br" />)
    const input = screen.getByRole('combobox') as HTMLInputElement
    expect(input.value).toBe('Brasil')

    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'xyz' } })
    fireEvent.keyDown(input, { key: 'Escape' })
    expect(screen.queryByRole('listbox')).toBeNull()
    expect(input.value).toBe('Brasil')
  })

  it('emptyMessage, clearable e input oculto para o form', () => {
    const { container } = render(
      <MaskedCombobox
        options={options}
        name="pais"
        defaultValue="br"
        clearable
        emptyMessage="Vazio"
      />
    )
    const hidden = container.querySelector('input[type="hidden"]') as HTMLInputElement
    expect(hidden.value).toBe('br')

    const input = screen.getByRole('combobox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'zzz' } })
    expect(screen.getByText('Vazio')).toBeTruthy()

    fireEvent.keyDown(input, { key: 'Escape' })
    fireEvent.click(screen.getByLabelText(/limpar/i))
    expect(hidden.value).toBe('')
  })
})
