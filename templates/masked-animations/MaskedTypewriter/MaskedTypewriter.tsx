'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from '@/hooks/masked-hooks/useInView'
import { useInterval } from '@/hooks/masked-hooks/useInterval'
import { usePrefersReducedMotion } from '@/hooks/masked-hooks/usePrefersReducedMotion'
import { Cursor, TypewriterRoot } from './MaskedTypewriter.styles'
import type { MaskedTypewriterProps } from './MaskedTypewriter.types'

type Phase = 'typing' | 'pausing' | 'deleting'

interface Machine {
  index: number
  length: number
  phase: Phase
}

export function MaskedTypewriter({
  text,
  speed = 45,
  deleteSpeed,
  pause = 1600,
  cursor = true,
  cursorChar = '|',
  loop = true,
  startOnMount = false,
  className
}: MaskedTypewriterProps) {
  const texts = Array.isArray(text) ? text : [text]
  const reduced = usePrefersReducedMotion()
  const { ref, isVisible } = useInView<HTMLSpanElement>(0.1, true)
  const started = startOnMount || isVisible

  // Máquina de fases em ref: única fonte de verdade, imune a batching de
  // setState (vários ticks dentro do mesmo act/frame leriam state stale).
  const machine = useRef<Machine>({ index: 0, length: 0, phase: 'typing' })
  const [, setTick] = useState(0)

  const eraseSpeed = deleteSpeed ?? Math.max(20, Math.round(speed / 2))
  const single = texts.length <= 1

  const delay =
    !started || reduced
      ? null
      : machine.current.phase === 'typing'
        ? speed
        : machine.current.phase === 'pausing'
          ? pause
          : eraseSpeed

  useInterval(() => {
    const s = machine.current
    const current = texts[s.index] ?? ''

    if (s.phase === 'typing') {
      if (s.length < current.length) {
        s.length += 1
      } else if (single && !loop) {
        return // texto único sem loop: para com o texto completo
      } else {
        s.phase = 'pausing'
      }
    } else if (s.phase === 'pausing') {
      s.phase = single && loop ? 'typing' : 'deleting'
      if (single && loop) s.length = 0 // reinicia o mesmo texto
    } else {
      // deleting
      if (s.length > 0) {
        s.length -= 1
      } else {
        s.index = (s.index + 1) % texts.length
        s.phase = 'typing'
      }
    }
    setTick((t) => t + 1)
  }, delay)

  // reinicia quando o texto muda — depende do conteúdo, não da identidade
  // do array (texts é recriado a cada render; [texts] causaria loop infinito)
  const textsKey = texts.join('')
  useEffect(() => {
    machine.current = { index: 0, length: 0, phase: 'typing' }
    setTick((t) => t + 1)
  }, [textsKey])

  const { index, length } = machine.current
  const current = texts[index] ?? ''
  const shown = reduced || !started ? current : current.slice(0, length)

  return (
    <TypewriterRoot ref={ref} className={className} aria-label={current}>
      <span aria-hidden="true">{shown}</span>
      {cursor && !reduced && <Cursor aria-hidden="true">{cursorChar}</Cursor>}
    </TypewriterRoot>
  )
}
