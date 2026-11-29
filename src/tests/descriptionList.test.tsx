// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MaskedDescriptionList } from '../../templates/masked-app/MaskedDescriptionList/MaskedDescriptionList'

const items = [
  { term: 'Nome', description: 'Ada Lovelace' },
  { term: 'E-mail', description: 'ada@example.com' }
]

describe('MaskedDescriptionList', () => {
  it('renderiza dl/dt/dd semânticos', () => {
    const { container } = render(<MaskedDescriptionList items={items} />)
    expect(container.querySelector('dl')).toBeTruthy()
    expect(screen.getByText('Nome').tagName).toBe('DT')
    expect(screen.getByText('Ada Lovelace').tagName).toBe('DD')
  })

  it('layout inline aplica grid de duas colunas', () => {
    const { container } = render(
      <MaskedDescriptionList items={items} layout="inline" termWidth="12rem" />
    )
    const item = container.querySelector('dl > div') as HTMLElement
    expect(
      item.style.gridTemplateColumns || getComputedStyle(item).gridTemplateColumns
    ).toBeTruthy()
  })

  it('divided adiciona separadores entre itens', () => {
    const { container } = render(<MaskedDescriptionList items={items} divided />)
    expect(container.querySelectorAll('dl > div')).toHaveLength(2)
  })

  it('tokens viram variáveis CSS inline', () => {
    const { container } = render(
      <MaskedDescriptionList items={items} tokens={{ '--mc-dl-gap': '2rem' }} />
    )
    expect(
      (container.querySelector('dl') as HTMLElement).style.getPropertyValue('--mc-dl-gap')
    ).toBe('2rem')
  })
})
