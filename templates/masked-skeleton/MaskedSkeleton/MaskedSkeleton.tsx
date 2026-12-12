'use client'

import { forwardRef, type HTMLAttributes } from 'react'
import { css, styled } from 'styled-components'

/* ---------------------------------------------------------------
 * Tokens CSS (sobrescrevíveis via colorTheme/registry ou manualmente):
 *   --mc-skeleton-base        -> cor de fundo do bloco (chapada)
 *   --mc-skeleton-highlight   -> cor do brilho (shimmer/pulse)
 *   --mc-skeleton-duration    -> velocidade (default 1.6s)
 *
 * Defaults:
 *   - Base: theme.colors.tertiaryColor
 *   - Highlight: theme.colors.borderColor
 * --------------------------------------------------------------- */

type SkeletonBoxProps = {
  $width?: string | number
  $height?: string | number
  $radius?: string | number
  $animation: 'shimmer' | 'pulse' | 'none'
}

const mcSkeletonShimmerKeyframes = css`
  @keyframes mcSkeletonShimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }
`

const mcSkeletonPulseKeyframes = css`
  @keyframes mcSkeletonPulse {
    0%,
    100% {
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
  }
`

const SkeletonBox = styled.div<SkeletonBoxProps>`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border: 1px solid ${({ theme }) => theme.colors.borderColor ?? 'rgba(0,0,0,0.12)'};

  width: ${({ $width }) =>
    typeof $width === 'number' ? `${$width}px` : ($width ?? '100%')};

  height: ${({ $height }) =>
    typeof $height === 'number' ? `${$height}px` : ($height ?? '16px')};

  border-radius: ${({ $radius }) =>
    typeof $radius === 'number' ? `${$radius}px` : ($radius ?? '12px')};

  /* Base prateada chapada — o brilho vive só no ::before */
  background: var(
    --mc-skeleton-base,
    ${({ theme }) => theme.colors.tertiaryColor ?? 'rgba(0,0,0,0.06)'}
  );

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;

    ${({ $animation }) =>
    $animation === 'shimmer' &&
    css`
        background: linear-gradient(
          90deg,
          transparent 0%,
          var(
            --mc-skeleton-highlight,
            ${({ theme }) => theme.colors.borderColor ?? 'rgba(0,0,0,0.12)'}
          ) 50%,
          transparent 100%
        );
        transform: translateX(-100%);
        animation: mcSkeletonShimmer var(--mc-skeleton-duration, 1.6s)
          ease-in-out infinite;
      `}

    ${({ $animation }) =>
    $animation === 'pulse' &&
    css`
        background: var(
          --mc-skeleton-highlight,
          ${({ theme }) => theme.colors.borderColor ?? 'rgba(0,0,0,0.12)'}
        );
        opacity: 0;
        animation: mcSkeletonPulse var(--mc-skeleton-duration, 1.6s)
          ease-in-out infinite;
      `}

    ${({ $animation }) => $animation === 'none' && css`display: none;`}
  }

  ${mcSkeletonShimmerKeyframes}
  ${mcSkeletonPulseKeyframes}

  @media (prefers-reduced-motion: reduce) {
    &::before {
      animation: none;
      display: none;
    }
  }
`

export interface MaskedSkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Largura (número = px). Default: '100%'. */
  width?: string | number
  /** Altura (número = px). Default: 16. */
  height?: string | number
  /** Raio de borda (número = px). Ignorado quando `circle`. Default: 12. */
  radius?: string | number
  /** Atalho para um círculo (use width=height para o diâmetro). */
  circle?: boolean
  /** Tipo de animação. 'shimmer' | 'pulse' | 'none'. Default: 'shimmer'. */
  animation?: 'shimmer' | 'pulse' | 'none'
}

/**
 * Placeholder de carregamento autossuficiente (sem deps externas).
 * Base prateada estática; o brilho atravessa (shimmer) ou pulsa (pulse).
 *
 * @example <MaskedSkeleton height={20} width="60%" />
 * @example <MaskedSkeleton circle width={48} height={48} />
 * @example <MaskedSkeleton height={200} radius={16} animation="pulse" />
 */
export const MaskedSkeleton = forwardRef<HTMLDivElement, MaskedSkeletonProps>(
  (
    {
      width = '100%',
      height = 16,
      radius = 12,
      circle = false,
      animation = 'shimmer',
      ...rest
    },
    ref
  ) => (
    <SkeletonBox
      ref={ref}
      $width={circle ? (width === '100%' ? height : width) : width}
      $height={height}
      $radius={circle ? '999px' : radius}
      $animation={animation}
      aria-hidden="true"
      {...rest}
    />
  )
)

MaskedSkeleton.displayName = 'MaskedSkeleton'
