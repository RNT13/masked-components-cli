import styled, { css, keyframes } from 'styled-components'
import type { TextRevealEffect } from './MaskedTextReveal.types'

const fadeUp = keyframes`  
  from { opacity: 0; transform: translateY(0.6em) }  
  to { opacity: 1; transform: translateY(0) }  
`

const fade = keyframes`  
  from { opacity: 0 }  
  to { opacity: 1 }  
`

const slideUp = keyframes`  
  from { transform: translateY(110%) }  
  to { transform: translateY(0) }  
`

const blur = keyframes`  
  from { opacity: 0; filter: blur(8px) }  
  to { opacity: 1; filter: blur(0) }  
`

const effects: Record<TextRevealEffect, ReturnType<typeof keyframes>> = {
  fadeUp,
  fade,
  slideUp,
  blur
}

export const RevealRoot = styled.span`
  display: inline-block;
`

export const RevealUnit = styled.span<{
  $effect: TextRevealEffect
  $duration: number
  $delay: number
  $started: boolean
}>`
  display: inline-block;
  white-space: pre;
  ${({ $effect }) => $effect === 'slideUp' && 'overflow: hidden;'}
  opacity: ${({ $started }) => ($started ? 0 : 1)};
  ${({ $started, $effect, $duration, $delay }) =>
    $started &&
    css`
      animation: ${effects[$effect]} ${$duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${$delay}ms both;
    `}
`
