import styled, { css } from 'styled-components'
import type { MaskedPopoverAlign, MaskedPopoverSide } from './MaskedPopover.types'

export const PopoverWrapper = styled.span`
  position: relative;
  display: inline-block;
`

const sideStyles = (side: MaskedPopoverSide, align: MaskedPopoverAlign) => {
  const cross =
    align === 'center'
      ? side === 'top' || side === 'bottom'
        ? 'left: 50%; translate: -50% 0;'
        : 'top: 50%; translate: 0 -50%;'
      : side === 'top' || side === 'bottom'
        ? align === 'start'
          ? 'left: 0;'
          : 'right: 0;'
        : align === 'start'
          ? 'top: 0;'
          : 'bottom: 0;'

  const main = {
    top: 'bottom: calc(100% + 8px);',
    bottom: 'top: calc(100% + 8px);',
    left: 'right: calc(100% + 8px);',
    right: 'left: calc(100% + 8px);'
  }[side]

  return css`
    ${main}
    ${cross}
  `
}

export const PopoverPanel = styled.div<{
  $side: MaskedPopoverSide
  $align: MaskedPopoverAlign
}>`
  position: absolute;
  z-index: var(--mc-popover-z, 1060);
  min-width: max-content;
  max-width: min(320px, 90vw);
  background: var(--mc-popover-bg, var(--mc-surface, #fff));
  color: var(--mc-popover-fg, var(--mc-fg, #111));
  border: 1px solid var(--mc-popover-border, var(--mc-border, rgba(0, 0, 0, 0.12)));
  border-radius: var(--mc-popover-radius, 10px);
  box-shadow: var(--mc-popover-shadow, 0 8px 24px rgba(0, 0, 0, 0.14));
  padding: var(--mc-popover-padding, 12px);
  ${({ $side, $align }) => sideStyles($side, $align)}
`
