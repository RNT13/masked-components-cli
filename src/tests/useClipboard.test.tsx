// @vitest-environment jsdom

import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useClipboard } from '../../templates/masked-hooks/useClipboard'

const clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard')

function setClipboard(writeText?: ReturnType<typeof vi.fn>) {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: writeText ? { writeText } : undefined
  })
}

function Probe({ resetAfter = 1000 }: { resetAfter?: number }) {
  const { copy, copied, error, reset } = useClipboard({ resetAfter })

  return (
    <>
      <button onClick={() => void copy('texto de teste')}>copiar</button>

      <button onClick={reset}>resetar</button>

      <output aria-label="status">{copied ? 'copied' : 'idle'}</output>

      <output aria-label="error">{error?.message ?? ''}</output>
    </>
  )
}

beforeEach(() => {
  vi.useFakeTimers()
  setClipboard(vi.fn().mockResolvedValue(undefined))
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()

  if (clipboardDescriptor) {
    Object.defineProperty(navigator, 'clipboard', clipboardDescriptor)
  } else {
    Reflect.deleteProperty(navigator, 'clipboard')
  }
})

describe('useClipboard', () => {
  it('copia o texto e atualiza o estado', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    setClipboard(writeText)

    render(<Probe />)

    await act(async () => {
      fireEvent.click(screen.getByText('copiar'))
    })

    expect(writeText).toHaveBeenCalledWith('texto de teste')
    expect(screen.getByLabelText('status').textContent).toBe('copied')
  })

  it('redefine copied automaticamente', async () => {
    render(<Probe resetAfter={1500} />)

    await act(async () => {
      fireEvent.click(screen.getByText('copiar'))
    })

    expect(screen.getByLabelText('status').textContent).toBe('copied')

    act(() => {
      vi.advanceTimersByTime(1500)
    })

    expect(screen.getByLabelText('status').textContent).toBe('idle')
  })

  it('informa quando a Clipboard API não está disponível', async () => {
    setClipboard()

    render(<Probe />)

    await act(async () => {
      fireEvent.click(screen.getByText('copiar'))
    })

    expect(screen.getByLabelText('status').textContent).toBe('idle')
    expect(screen.getByLabelText('error').textContent).toContain(
      'Clipboard API não está disponível'
    )
  })

  it('trata falhas na operação de cópia', async () => {
    setClipboard(vi.fn().mockRejectedValue(new Error('permission denied')))

    render(<Probe />)

    await act(async () => {
      fireEvent.click(screen.getByText('copiar'))
    })

    expect(screen.getByLabelText('error').textContent).toBe('permission denied')
  })

  it('permite redefinir manualmente o estado', async () => {
    render(<Probe resetAfter={0} />)

    await act(async () => {
      fireEvent.click(screen.getByText('copiar'))
    })

    expect(screen.getByLabelText('status').textContent).toBe('copied')

    fireEvent.click(screen.getByText('resetar'))

    expect(screen.getByLabelText('status').textContent).toBe('idle')
    expect(screen.getByLabelText('error').textContent).toBe('')
  })
})
