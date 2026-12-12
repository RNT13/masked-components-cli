'use client'

import { useInView } from '@/hooks/masked-hooks/useInView'
import styled, { RuleSet, css } from 'styled-components'
import { animationRegistry } from '../registry/AnimationRegistry'
import {
  ANIMATION_TARGETS,
  type MAnimationProps
} from './MaskedAnimation.types'

export type MaskedAnimationPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'center-left'
  | 'center'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

const positionStyles: Record<MaskedAnimationPosition, RuleSet<object>> = {
  'top-left': css`
    position: absolute;
    top: 0;
    left: 0;
  `,
  'top-center': css`
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
  `,
  'top-right': css`
    position: absolute;
    top: 0;
    right: 0;
  `,
  'center-left': css`
    position: absolute;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
  `,
  center: css`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  `,
  'center-right': css`
    position: absolute;
    top: 50%;
    right: 0;
    transform: translateY(-50%);
  `,
  'bottom-left': css`
    position: absolute;
    bottom: 0;
    left: 0;
  `,
  'bottom-center': css`
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  `,
  'bottom-right': css`
    position: absolute;
    bottom: 0;
    right: 0;
  `
}

function useScrollTrigger(threshold = 0.2, once = true) {
  const { ref, isVisible } = useInView<HTMLDivElement>(threshold, once)
  return { ref, active: isVisible }
}

type ContainerProps = {
  $animationCSS?: RuleSet<object>
  $hover?: RuleSet<object>
  $isOn?: boolean
  $isControlled?: boolean
  $hidden?: boolean
  $position?: MaskedAnimationPosition
  $delay?: number
  $width?: string
  $respectReducedMotion?: boolean
  $inline?: boolean
  $stagger?: number
  $targetSelector?: string | null
  $staggerMax?: number
}

const Container = styled.div<ContainerProps>`
  width: ${({ $width }) => $width ?? '100%'};

  ${({ $inline }) =>
    $inline &&
    css`
      display: inline-block;
      width: auto;
    `}

  ${({ $isControlled, $isOn }) =>
    $isControlled &&
    !$isOn &&
    css`
      pointer-events: none;
    `}

  ${({ $hidden, $targetSelector }) =>
    $hidden &&
    ($targetSelector
      ? css`
          & ${$targetSelector} {
            opacity: 0;
            pointer-events: none;
          }
        `
      : css`
          opacity: 0;
          pointer-events: none;
        `)}

  ${({ $position }) => $position && positionStyles[$position]}

  ${({ $hover }) =>
    $hover &&
    css`
      &:hover > * {
        ${$hover}
      }
    `}

  ${({
      $animationCSS,
      $stagger,
      $targetSelector,
      $staggerMax = 24,
      $delay = 0
    }) => {
    if (!$animationCSS) return undefined

    if ($stagger !== undefined && $targetSelector) {
      return css`
          & ${$targetSelector} {
            ${$animationCSS}
            animation-fill-mode: backwards;
          }
          ${Array.from(
        { length: $staggerMax },
        (_, i) => css`
              & ${$targetSelector}:nth-child(${i + 1}) {
                animation-delay: ${$delay + i * $stagger}s;
              }
            `
      )}
        `
    }

    if ($targetSelector) {
      return css`
          & ${$targetSelector} {
            ${$animationCSS}
          }
        `
    }

    return $animationCSS
  }}

  ${({ $delay, $stagger }) =>
    $delay !== undefined &&
    $stagger === undefined &&
    css`
      animation-delay: ${$delay}s;
      animation-fill-mode: backwards;
    `}

  /* Guard global: cobre TODAS as variantes (reveal, continuous, one-shot
     e controlled/transitions) num único ponto. Quem prefere menos
     movimento recebe o estado final quase instantâneo, sem loops. */
  ${({ $respectReducedMotion, $targetSelector = '> *' }) =>
    $respectReducedMotion &&
    css`
      @media (prefers-reduced-motion: reduce) {
        &,
        &::before,
        &::after,
        & > *,
        & ${$targetSelector} {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
    `}
`

export function MaskedAnimation({
  children,
  variant: animation,
  trigger = 'mount',
  isOn,
  position,
  delay,
  threshold,
  once,
  width,
  as,
  inline = false,
  target = 'self',
  selector,
  stagger,
  staggerMax,
  respectReducedMotion = true
}: MAnimationProps) {
  const scroll = useScrollTrigger(threshold, once)
  const animationCSS = animationRegistry[animation as keyof typeof animationRegistry]

  const resolvedTarget = selector ?? ANIMATION_TARGETS[target]

  if (
    process.env.NODE_ENV !== 'production' &&
    stagger !== undefined &&
    resolvedTarget === null
  ) {
    console.warn(
      '[MaskedAnimation] `stagger` has no effect with target="self" — ' +
      'pick a target like "children", "items" or "layerN".'
    )
  }

  let active = false
  let ref: React.Ref<HTMLDivElement> | undefined
  let hoverCSS: RuleSet<object> | undefined

  switch (trigger) {
    case 'mount':
      active = true
      break
    case 'scroll':
      active = scroll.active
      ref = scroll.ref
      break
    case 'hover':
      hoverCSS = animationCSS
      break
    case 'controlled':
      active = Boolean(isOn)
      break
    case 'always':
      active = true
      break
  }

  const isStateAnimation = trigger === 'controlled'

  return (
    <Container
      as={inline ? 'span' : as}
      ref={ref}
      $delay={delay}
      $width={width}
      $inline={inline}
      $position={position}
      $hidden={!active && trigger === 'scroll'}
      $animationCSS={isStateAnimation ? animationCSS : active ? animationCSS : undefined}
      $hover={hoverCSS}
      $isOn={active}
      $isControlled={isStateAnimation}
      $stagger={stagger}
      $targetSelector={resolvedTarget}
      $staggerMax={staggerMax}
      $respectReducedMotion={respectReducedMotion}
    >
      {children}
    </Container>
  )
}
