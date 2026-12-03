'use client'  
  
import React from 'react'  
import { css, styled, type RuleSet } from 'styled-components'  
  
import { animationRegistry } from '../registry/AnimationRegistry'  
import { useScrollTrigger } from '../animations/triggers/useScrollTrigger'  
import { MAnimationProps } from './MaskedAnimation.types'  
import '../registry/registerAnimationProperties'  
  
export type MaskedAnimationPosition = 'left' | 'center' | 'right' | 'top' | 'bottom'  
  
const positionStyles: Record<MaskedAnimationPosition, ReturnType<typeof css>> = {  
  left: css`  
    display: flex;  
    justify-content: flex-start;  
    align-items: center;  
  `,  
  right: css`  
    display: flex;  
    justify-content: flex-end;  
    align-items: center;  
  `,  
  center: css`  
    display: flex;  
    justify-content: center;  
    align-items: center;  
  `,  
  top: css`  
    display: flex;  
    justify-content: center;  
    align-items: flex-start;  
  `,  
  bottom: css`  
    display: flex;  
    justify-content: center;  
    align-items: flex-end;  
  `  
}  
  
type ContainerProps = {  
  $animationCSS?: RuleSet<object>  
  $delay?: number  
  $position?: MaskedAnimationPosition  
  $hidden?: boolean  
  $hover?: RuleSet<object>  
  $isOn?: boolean  
  $isControlled?: boolean  
  $width?: string  
  $respectReducedMotion?: boolean  
  $inline?: boolean  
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
  
  ${({ $hidden }) =>  
    $hidden &&  
    css`  
      opacity: 0;  
      pointer-events: none;  
    `}  
  
  ${({ $position }) => $position && positionStyles[$position]}  
  
  ${({ $hover }) =>  
    $hover &&  
    css`  
      &:hover > * {  
        ${$hover}  
      }  
    `}  
  
  ${({ $animationCSS }) => $animationCSS}  
  
  ${({ $delay }) =>  
    $delay !== undefined &&  
    css`  
      animation-delay: ${$delay}s;  
      animation-fill-mode: backwards;  
    `}  
  
  /* Guard global: cobre TODAS as variantes (reveal, continuous, one-shot  
     e controlled/transitions) num único ponto. Quem prefere menos  
     movimento recebe o estado final quase instantâneo, sem loops. */  
  ${({ $respectReducedMotion }) =>  
    $respectReducedMotion &&  
    css`  
      @media (prefers-reduced-motion: reduce) {  
        &,  
        &::before,  
        &::after,  
        & > * {  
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
  respectReducedMotion = true  
}: MAnimationProps) {  
  const scroll = useScrollTrigger(threshold, once)  
  const animationCSS = animationRegistry[animation as keyof typeof animationRegistry]  
  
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
      $respectReducedMotion={respectReducedMotion}  
    >  
      {children}  
    </Container>  
  )  
}  