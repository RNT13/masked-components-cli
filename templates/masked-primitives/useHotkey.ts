import { useEffect, useRef } from 'react'

/**
 * useHotkey — atalho global de teclado.
 *
 * `combo` no formato "mod+k", "ctrl+shift+p", "alt+n":
 * - `mod` = Ctrl (Windows/Linux) ou ⌘ (macOS) — o modificador "certo" por plataforma.
 * - `ctrl`, `meta`, `alt` exigem o modificador pressionado.
 * - `shift` é opcional declarar: teclas com Shift já produzem outro `event.key`.
 * - Modificadores não declarados não podem estar pressionados (match estrito).
 *
 * `null`/`false` desliga o atalho. O handler vai para uma ref: trocar a
 * callback não re-registra o listener.
 *
 * @example
 * useHotkey('mod+k', () => setOpen((o) => !o))
 */
export function useHotkey(combo: string | false | null | undefined, handler: (event: KeyboardEvent) => void): void {
  const handlerRef = useRef(handler)

  useEffect(() => {
    handlerRef.current = handler
  }, [handler])

  useEffect(() => {
    if (!combo) return

    const parts = combo
      .toLowerCase()
      .split('+')
      .map(p => p.trim())
    const key = parts[parts.length - 1]
    const mods = new Set(parts.slice(0, -1))
    const wantCtrl = mods.has('ctrl') || mods.has('mod')
    const wantMeta = mods.has('meta') || mods.has('mod')
    const wantAlt = mods.has('alt')

    const onKey = (event: KeyboardEvent) => {
      const pressed = event.key?.toLowerCase()
      if (!pressed || pressed !== key) return
      // `mod` aceita Ctrl OU ⌘; ctrl/meta explícitos exigem o seu.
      if (mods.has('mod') && !(event.ctrlKey || event.metaKey)) return
      if (mods.has('ctrl') && !event.ctrlKey) return
      if (mods.has('meta') && !event.metaKey) return
      if (wantAlt !== event.altKey) return
      // sem `mod`: ctrl/meta não declarados não podem estar pressionados
      if (!wantCtrl && event.ctrlKey) return
      if (!wantMeta && event.metaKey) return

      event.preventDefault()
      handlerRef.current(event)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [combo])
}
