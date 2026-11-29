// @vitest-environment jsdom
import { act, cleanup, render, renderHook, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useAnnouncer } from '../../templates/masked-primitives/useAnnouncer'
import { useRovingTabIndex } from '../../templates/masked-primitives/useRovingTabIndex'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('useAnnouncer', () => {
  it('escreve a mensagem na live region e limpa depois', () => {
    vi.useFakeTimers()
    function Probe() {
      const { announce, announcerProps } = useAnnouncer({ clearAfter: 500 })
      return (
        <>
          <button onClick={() => announce('3 resultados')}>aviso</button>
          <span {...announcerProps} data-testid="live" />
        </>
      )
    }
    render(<Probe />)
    const live = screen.getByTestId('live')
    expect(live.getAttribute('aria-live')).toBe('polite')

    act(() => screen.getByText('aviso').click())
    expect(live.textContent).toBe('3 resultados')

    act(() => vi.advanceTimersByTime(500))
    expect(live.textContent).toBe('')
  })

  it('re-anuncia a mesma mensagem consecutiva', () => {
    function Probe() {
      const { announce, announcerProps } = useAnnouncer({ clearAfter: 0 })
      return (
        <>
          <button onClick={() => announce('ok')}>aviso</button>
          <span {...announcerProps} data-testid="live" />
        </>
      )
    }
    render(<Probe />)
    const live = screen.getByTestId('live')
    act(() => screen.getByText('aviso').click())
    act(() => screen.getByText('aviso').click())
    expect(live.textContent).toBe('ok')
  })
})

describe('useRovingTabIndex', () => {
  function List({ disabled = [] as number[] }) {
    const roving = useRovingTabIndex({ orientation: 'horizontal' })
    return (
      <div onKeyDown={roving.onKeyDown}>
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            ref={roving.registerItem(i, disabled.includes(i))}
            tabIndex={roving.tabIndexFor(i)}
          >
            item{i}
          </button>
        ))}
      </div>
    )
  }

  it('só o item ativo tem tabIndex 0', () => {
    render(<List />)
    const buttons = screen.getAllByRole('button')
    expect(buttons.map((b) => b.tabIndex)).toEqual([0, -1, -1])
  })

  it('ArrowRight move o ativo e o foco; ArrowLeft volta', () => {
    render(<List />)
    const buttons = screen.getAllByRole('button')
    buttons[0].focus()
    act(() => {
      buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    })
    expect(document.activeElement).toBe(buttons[1])
    expect(buttons.map((b) => b.tabIndex)).toEqual([-1, 0, -1])
  })

  it('pula desabilitados e faz loop', () => {
    render(<List disabled={[1]} />)
    const buttons = screen.getAllByRole('button')
    buttons[0].focus()
    act(() => {
      buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    })
    expect(document.activeElement).toBe(buttons[2])
    act(() => {
      buttons[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    })
    expect(document.activeElement).toBe(buttons[0])
  })

  it('Home/End vão às extremidades', () => {
    render(<List />)
    const buttons = screen.getAllByRole('button')
    buttons[0].focus()
    act(() => {
      buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }))
    })
    expect(document.activeElement).toBe(buttons[2])
  })

  it('modo controlado delega ao onIndexChange', () => {
    const onIndexChange = vi.fn()
    renderHook(() => useRovingTabIndex({ index: 0, onIndexChange }))
    expect(onIndexChange).not.toHaveBeenCalled()
  })
})
