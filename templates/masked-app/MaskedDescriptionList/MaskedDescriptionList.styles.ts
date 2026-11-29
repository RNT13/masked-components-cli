'use client'

import styled, { css } from 'styled-components'

export const DlRoot = styled.dl<{
  $layout: 'stacked' | 'inline'
  $termWidth?: string
  $divided: boolean
}>`
  margin: 0;
  display: grid;
  gap: var(--mc-dl-gap, 0.75rem);
  color: var(--mc-dl-fg, inherit);

  ${({ $divided }) =>
    $divided &&
    css`
      & > div + div {
        border-top: 1px solid var(--mc-dl-divider, rgba(0, 0, 0, 0.12));
        padding-top: var(--mc-dl-gap, 0.75rem);
      }
    `}
`

export const DlItem = styled.div<{ $layout: 'stacked' | 'inline'; $termWidth?: string }>`
  display: grid;
  gap: var(--mc-dl-item-gap, 0.25rem);

  ${({ $layout, $termWidth }) =>
    $layout === 'inline' &&
    css`
      grid-template-columns: ${$termWidth ?? '10rem'} 1fr;
      align-items: baseline;
      column-gap: var(--mc-dl-column-gap, 1rem);
    `}
`

export const DlTerm = styled.dt`
  font-weight: 600;
  font-size: var(--mc-dl-term-size, 0.875em);
  color: var(--mc-dl-term-fg, inherit);
`

export const DlDescription = styled.dd`
  margin: 0;
  font-size: var(--mc-dl-desc-size, 1em);
  color: var(--mc-dl-desc-fg, inherit);
`
