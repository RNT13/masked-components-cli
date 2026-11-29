// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MaskedNotificationCenter } from '../../templates/masked-app/MaskedNotificationCenter/MaskedNotificationCenter'

afterEach(() => cleanup())

const ITEMS = [
  { id: '1', title: 'Deploy concluído', time: 'há 5 min', unread: true },
  { id: '2', title: 'Novo comentário', description: 'Em "Relatório Q4"' },
  { id: '3', title: 'Backup falhou', unread: true }
]

describe('MaskedNotificationCenter', () => {
  it('badge conta não-lidas e o painel abre pelo sino', () => {
    render(<MaskedNotificationCenter notifications={ITEMS} />)
    expect(screen.getByText('2')).toBeTruthy() // badge

    fireEvent.click(screen.getByRole('button', { name: 'Notificações' }))
    expect(screen.getByText('Deploy concluído')).toBeTruthy()
    expect(screen.getByText('Novo comentário')).toBeTruthy()
  })

  it('onClick da notificação dispara; ações de header funcionam', () => {
    const onItem = vi.fn()
    const onMarkAll = vi.fn()
    render(
      <MaskedNotificationCenter
        notifications={[{ id: '1', title: 'X', onClick: onItem }]}
        markAllReadLabel="Marcar lidas"
        onMarkAllRead={onMarkAll}
      />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Notificações' }))
    fireEvent.click(screen.getByText('X'))
    expect(onItem).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByText('Marcar lidas'))
    expect(onMarkAll).toHaveBeenCalledTimes(1)
  })

  it('lista vazia mostra emptyMessage e sem badge', () => {
    render(<MaskedNotificationCenter notifications={[]} emptyMessage="Tudo em dia" />)
    expect(screen.queryByText('0')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Notificações' }))
    expect(screen.getByText('Tudo em dia')).toBeTruthy()
  })

  it('badgeMax limita a contagem exibida', () => {
    const many = Array.from({ length: 12 }, (_, i) => ({
      id: String(i),
      title: `n${i}`,
      unread: true
    }))
    render(<MaskedNotificationCenter notifications={many} />)
    expect(screen.getByText('9+')).toBeTruthy()
  })
})
