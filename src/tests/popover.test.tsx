// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MaskedPopover } from '../../templates/masked-app/MaskedPopover/MaskedPopover'

afterEach(cleanup)

const trigger = <button type="button">Abrir</button>

describe('MaskedPopover', () => {
  it('abre no clique e fecha com Escape', () => {
    render(<MaskedPopover content={<p>Conteúdo</p>}>{trigger}</MaskedPopover>)
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(screen.getByText('Abrir'))
    expect(screen.getByRole('dialog')).toBeTruthy()

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('fecha ao clicar fora no modo click', () => {
    render(
      <div>
        <MaskedPopover content={<p>Conteúdo</p>}>{trigger}</MaskedPopover>
        <button type="button">Fora</button>
      </div>
    )
    fireEvent.click(screen.getByText('Abrir'))
    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.pointerDown(screen.getByText('Fora'))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('modo controlado delega ao onOpenChange', () => {
    const onOpenChange = vi.fn()
    render(
      <MaskedPopover content={<p>x</p>} open={false} onOpenChange={onOpenChange}>
        {trigger}
      </MaskedPopover>
    )
    fireEvent.click(screen.getByText('Abrir'))
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('disabled renderiza só o gatilho', () => {
    render(
      <MaskedPopover content={<p>x</p>} disabled>
        {trigger}
      </MaskedPopover>
    )
    fireEvent.click(screen.getByText('Abrir'))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
