// @vitest-environment jsdom
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MaskedModal } from '../../templates/masked-app/MaskedModal/MaskedModal'

afterEach(() => cleanup())

describe('MaskedModal — variant="alert" (alertdialog)', () => {
  it('usa role="alertdialog" e defaults restritivos', () => {
    const onClose = vi.fn()
    render(
      <MaskedModal open onClose={onClose} variant="alert" title="Excluir?">
        <p>Tem certeza?</p>
      </MaskedModal>
    )

    const panel = screen.getByRole('alertdialog')
    expect(panel).toBeTruthy()

    /* sem botão × por padrão */
    expect(screen.queryByLabelText('Fechar')).toBeNull()

    /* overlay não fecha por padrão */
    const overlay = panel.parentElement!
    fireEvent.mouseDown(overlay)
    expect(onClose).not.toHaveBeenCalled()

    /* Escape não fecha por padrão */
    fireEvent.keyDown(panel, { key: 'Escape' })
    expect(onClose).not.toHaveBeenCalled()
  })

  it('props explícitas sobrescrevem os defaults do alert', () => {
    const onClose = vi.fn()
    render(
      <MaskedModal open onClose={onClose} variant="alert" closeOnEscape showClose>
        <p>x</p>
      </MaskedModal>
    )
    const panel = screen.getByRole('alertdialog')
    fireEvent.keyDown(panel, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.getByLabelText('Fechar')).toBeTruthy()
  })

  it('initialFocusRef recebe o foco ao abrir', () => {
    const cancelRef = createRef<HTMLButtonElement>()
    render(
      <MaskedModal
        open
        onClose={() => {}}
        variant="alert"
        title="Excluir?"
        initialFocusRef={cancelRef}
        footer={
          <>
            <button ref={cancelRef} type="button">
              Cancelar
            </button>
            <button type="button">Excluir</button>
          </>
        }
      >
        <p>Tem certeza?</p>
      </MaskedModal>
    )
    expect(document.activeElement).toBe(cancelRef.current)
  })

  it('modo dialog mantém role e defaults originais', () => {
    const onClose = vi.fn()
    render(
      <MaskedModal open onClose={onClose} title="Info">
        <p>x</p>
      </MaskedModal>
    )
    const panel = screen.getByRole('dialog')
    fireEvent.keyDown(panel, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
