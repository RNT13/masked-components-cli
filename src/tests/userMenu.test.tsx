// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MaskedUserMenu } from '../../templates/masked-app/MaskedUserMenu/MaskedUserMenu'

afterEach(() => cleanup())

describe('MaskedUserMenu', () => {
  it('abre pelo avatar e mostra cabeçalho com nome e e-mail', () => {
    render(
      <MaskedUserMenu
        name="Ana Souza"
        email="ana@empresa.com"
        items={[{ id: 'profile', label: 'Meu perfil' }]}
      />
    )
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByText('Ana Souza')).toBeTruthy()
    expect(screen.getByText('ana@empresa.com')).toBeTruthy()
    expect(screen.getByText('Meu perfil')).toBeTruthy()
  })

  it('seleciona item e dispara onSelect', () => {
    const onSelect = vi.fn()
    render(
      <MaskedUserMenu
        name="Ana"
        items={[{ id: 'logout', label: 'Sair', danger: true, onSelect }]}
      />
    )
    fireEvent.click(screen.getByRole('button'))
    fireEvent.click(screen.getByText('Sair'))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('showName exibe o nome no gatilho; label acessível usa o nome', () => {
    render(<MaskedUserMenu name="Ana Souza" showName items={[]} />)
    const trigger = screen.getByRole('button')
    expect(trigger.textContent).toContain('Ana Souza')
    fireEvent.click(trigger)
    expect(screen.getByRole('menu').getAttribute('aria-label')).toBe('Menu de Ana Souza')
  })

  it('disabled não abre o menu', () => {
    render(<MaskedUserMenu name="Ana" disabled items={[{ id: 'x', label: 'X' }]} />)
    fireEvent.click(screen.getByRole('button'))
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
