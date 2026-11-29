// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MaskedDropdownMenu } from '../../templates/masked-app/MaskedDropdownMenu/MaskedDropdownMenu'

afterEach(() => cleanup())

const items = [
  { id: 'rename', label: 'Renomear', onSelect: vi.fn() },
  { type: 'separator' as const },
  { id: 'delete', label: 'Excluir', danger: true, onSelect: vi.fn() }
]

describe('MaskedDropdownMenu — mode="context"', () => {
  it('botão direito abre o menu nas coordenadas do cursor', () => {
    render(
      <MaskedDropdownMenu mode="context" items={items}>
        <div>Área</div>
      </MaskedDropdownMenu>
    )
    expect(screen.queryByRole('menu')).toBeNull()

    fireEvent.contextMenu(screen.getByText('Área'), { clientX: 120, clientY: 80 })
    const menu = screen.getByRole('menu')
    expect(menu.style.position).toBe('fixed')
    expect(menu.style.left).toBe('120px')
    expect(menu.style.top).toBe('80px')
  })

  it('seleciona item, fecha e dispara onSelect', () => {
    const onSelect = vi.fn()
    render(
      <MaskedDropdownMenu mode="context" items={[{ id: 'a', label: 'Ação', onSelect }]}>
        <div>Área</div>
      </MaskedDropdownMenu>
    )
    fireEvent.contextMenu(screen.getByText('Área'))
    fireEvent.click(screen.getByRole('menuitem'))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('Escape fecha o menu', () => {
    render(
      <MaskedDropdownMenu mode="context" items={items}>
        <div>Área</div>
      </MaskedDropdownMenu>
    )
    fireEvent.contextMenu(screen.getByText('Área'))
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' })
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('disabled ignora o botão direito', () => {
    render(
      <MaskedDropdownMenu mode="context" items={items} disabled>
        <div>Área</div>
      </MaskedDropdownMenu>
    )
    fireEvent.contextMenu(screen.getByText('Área'))
    expect(screen.queryByRole('menu')).toBeNull()
  })

  it('modo dropdown mantém o trigger e não responde a contextMenu', () => {
    render(<MaskedDropdownMenu trigger="Abrir" items={items} />)
    fireEvent.contextMenu(screen.getByText('Abrir'))
    expect(screen.queryByRole('menu')).toBeNull()
    fireEvent.click(screen.getByText('Abrir'))
    expect(screen.getByRole('menu')).toBeTruthy()
  })
})
