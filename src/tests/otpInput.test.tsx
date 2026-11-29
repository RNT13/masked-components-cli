// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MaskedOtpInput } from '../../templates/masked-forms/MaskedOtpInput/MaskedOtpInput'

afterEach(() => cleanup())

const cells = () => screen.getAllByRole('textbox') as HTMLInputElement[]

describe('MaskedOtpInput', () => {
  it('digitar preenche a célula e avança o foco', () => {
    render(<MaskedOtpInput length={4} />)
    const [first, second] = cells()
    fireEvent.change(first, { target: { value: '7' } })
    expect(first.value).toBe('7')
    expect(document.activeElement).toBe(second)
  })

  it('colar distribui os dígitos e dispara onComplete', () => {
    const onComplete = vi.fn()
    render(<MaskedOtpInput length={4} onComplete={onComplete} />)
    fireEvent.paste(cells()[0], { clipboardData: { getData: () => '1234' } })
    expect(cells().map((c) => c.value)).toEqual(['1', '2', '3', '4'])
    expect(onComplete).toHaveBeenCalledWith('1234')
  })

  it('numericOnly filtra letras; Backspace em célula vazia apaga a anterior', () => {
    render(<MaskedOtpInput length={3} defaultValue="12" />)
    const list = cells()
    fireEvent.change(list[2], { target: { value: 'a' } })
    expect(list[2].value).toBe('')
    fireEvent.keyDown(list[2], { key: 'Backspace' })
    expect(list[1].value).toBe('')
    expect(document.activeElement).toBe(list[1])
  })

  it('input oculto carrega o valor completo para o form', () => {
    const { container } = render(<MaskedOtpInput name="otp" defaultValue="42" length={4} />)
    const hidden = container.querySelector('input[type="hidden"]') as HTMLInputElement
    expect(hidden.name).toBe('otp')
    expect(hidden.value).toBe('42')
  })
})
