import styled, { css } from 'styled-components'
import { maskedTheme, media } from '@/styles/MaskedThemes/MaskedThemes'
import type { MaskedTabsInternalProps } from './MaskedTabs.types'

export const MaskedTabsRoot = styled.div<Pick<MaskedTabsInternalProps, '$variant'>>`
  display: flex;
  flex-direction: ${({ $variant }) => ($variant === 'vertical' ? 'row' : 'column')};
  gap: ${maskedTheme.spacing.md};
  min-width: 0;

  ${media.mobile} {
    flex-direction: column;
  }
`

export const TabListViewport = styled.div<Pick<MaskedTabsInternalProps, '$variant'>>`
  position: relative;
  flex: none;
  width: 100%;
  min-width: 0;
  max-width: 100%;

  ${({ $variant }) =>
    $variant === 'vertical' &&
    css`
      width: 12rem;

      ${media.mobile} {
        width: 100%;
      }
    `}
`

export const TabScrollButton = styled.button<{ $side: 'left' | 'right' }>`
  position: absolute;
  z-index: 2;
  top: 50%;

  ${({ $side }) =>
    $side === 'left'
      ? css`
          left: ${maskedTheme.spacing.xs};
        `
      : css`
          right: ${maskedTheme.spacing.xs};
        `}

  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 2rem;
  height: 2rem;
  padding: 0;

  border: 1px solid var(--mc-tabs-border, currentColor);
  border-radius: ${maskedTheme.radius.full};

  background: var(--mc-tabs-control-bg, rgba(127, 127, 127, 0.22));
  color: var(--mc-tabs-accent, currentColor);

  backdrop-filter: blur(6px);
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.16);

  font: inherit;
  font-size: 1.4rem;
  line-height: 1;

  cursor: pointer;
  transform: translateY(-50%);

  transition:
    transform 150ms ease,
    background-color 150ms ease;

  &:hover {
    transform: translateY(-50%) scale(1.05);
  }

  &:active {
    transform: translateY(-50%) scale(0.96);
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`

export const TabList = styled.div<Pick<MaskedTabsInternalProps, '$variant'>>`
  display: flex;
  flex: none;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  gap: ${maskedTheme.spacing['2xs']};

  overflow-x: auto;
  overflow-y: hidden;

  /* Esconde a barra de rolagem em diferentes navegadores */
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }

  /* Rolagem com inércia em dispositivos iOS */
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain;

  /* Evita selecionar textos durante o arraste */
  user-select: none;
  -webkit-user-select: none;

  &[data-overflow='true'] {
    cursor: grab;
  }

  &[data-overflow='true'] button:not(:disabled) {
    cursor: grab;
  }

  &[data-dragging='true'],
  &[data-dragging='true'] * {
    cursor: grabbing !important;
  }

  ${({ $variant }) =>
    $variant === 'line' &&
    css`
      border-bottom: 1px solid var(--mc-tabs-border, ${maskedTheme.colors.baseGray.light40});
    `}

  ${({ $variant }) =>
    $variant === 'enclosed' &&
    css`
      border-bottom: 1px solid var(--mc-tabs-border, ${maskedTheme.colors.baseGray.light40});
    `}

  ${({ $variant }) =>
    $variant === 'pills' &&
    css`
      gap: ${maskedTheme.spacing.xs};
    `}

  ${({ $variant }) =>
    $variant === 'vertical' &&
    css`
      flex-direction: column;
      min-width: 12rem;
      overflow-x: visible;
      border-inline-end: 1px solid var(--mc-tabs-border, ${maskedTheme.colors.baseGray.light40});
      padding-inline-end: ${maskedTheme.spacing.sm};

      ${media.mobile} {
        flex-direction: row;
        min-width: 0;
        overflow-x: auto;
        border-inline-end: 0;
        padding-inline-end: 0;
        border-bottom: 1px solid var(--mc-tabs-border, ${maskedTheme.colors.baseGray.light40});
      }
    `}
`

export const TabButton = styled.button<MaskedTabsInternalProps>`
  display: inline-flex;
  align-items: center;
  gap: ${maskedTheme.spacing.xs};
  flex: none;
  min-height: 44px;
  padding: ${maskedTheme.spacing['2xs']} ${maskedTheme.spacing.lg};
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: ${maskedTheme.fontSize.md};
  font-weight: ${({ $active }) => ($active ? maskedTheme.fontWeight.semibold : maskedTheme.fontWeight.medium)};
  white-space: nowrap;
  cursor: pointer;
  opacity: ${({ $active }) => ($active ? 1 : 0.78)};

  &:hover:not(:disabled) {
    opacity: 1;
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -2px;
    border-radius: ${maskedTheme.radius.sm};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  ${({ $variant, $active }) =>
    $variant === 'line' &&
    css`
      margin-bottom: -1px;
      border-bottom: 4px solid ${$active ? 'var(--mc-tabs-accent, currentColor)' : 'transparent'};
    `}

  ${({ $variant, $active }) =>
    $variant === 'pills' &&
    css`
      border-radius: ${maskedTheme.radius.full};
      background: ${$active ? 'var(--mc-tabs-accent, currentColor)' : 'transparent'};
      color: ${$active ? 'var(--mc-tabs-accent-fg, inherit)' : 'inherit'};
      opacity: 1;
    `}

  ${({ $variant, $active }) =>
    $variant === 'enclosed' &&
    css`
      margin-bottom: -1px;
      border: 1px solid ${$active ? 'var(--mc-tabs-border, currentColor)' : 'transparent'};
      border-bottom-color: ${$active ? 'var(--mc-tabs-surface, transparent)' : 'transparent'};
      border-radius: ${maskedTheme.radius.md} ${maskedTheme.radius.md} 0 0;
      background: ${$active ? 'var(--mc-tabs-surface, transparent)' : 'transparent'};
    `}

  ${({ $variant, $active }) =>
    $variant === 'vertical' &&
    css`
      justify-content: flex-start;
      border-inline-start: 3px solid ${$active ? 'var(--mc-tabs-accent, currentColor)' : 'transparent'};
      border-radius: ${maskedTheme.radius.sm};
    `}
`

export const TabPanel = styled.div`
  flex: 1;
  min-width: 0;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
    border-radius: ${maskedTheme.radius.sm};
  }
`
