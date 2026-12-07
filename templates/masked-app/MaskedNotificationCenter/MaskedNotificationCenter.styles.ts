'use client'

import styled from 'styled-components'

export const NcTrigger = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--mc-nc-trigger-border, color-mix(in srgb, currentColor 20%, transparent));
  border-radius: 9999px;
  background: var(--mc-nc-trigger-bg, color-mix(in srgb, currentColor 6%, transparent));
  /* herda a cor do texto ao redor — funciona em qualquer tema */
  color: inherit;
  cursor: pointer;
  font-size: 1.125rem;
  line-height: 1;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  &:hover {
    background: var(--mc-nc-trigger-hover, color-mix(in srgb, currentColor 12%, transparent));
    border-color: var(--mc-nc-trigger-border-hover, color-mix(in srgb, currentColor 32%, transparent));
  }
  &:focus-visible {
    outline: 2px solid var(--mc-nc-accent);
    outline-offset: 2px;
  }
`

export const NcBadge = styled.span`
  position: absolute;
  top: -2px;
  right: -2px;
  min-width: 1rem;
  height: 1rem;
  padding: 0 0.25rem;
  border-radius: 9999px;
  background: var(--mc-nc-accent);
  color: #ffffff;
  font-size: 0.625rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`

export const NcPanel = styled.div`
  min-width: 280px;
  max-width: 360px;
  background: var(--mc-nc-bg, ${({ theme }) => theme.colors?.surfaceColor ?? '#ffffff'});
  color: var(--mc-nc-fg, ${({ theme }) => theme.colors?.textColor ?? 'inherit'});
  overflow: hidden;
`

export const NcHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--mc-nc-border);
  font-weight: 600;
`

export const NcActions = styled.div`
  display: inline-flex;
  gap: 0.25rem;
`

export const NcAction = styled.button`
  border: none;
  background: transparent;
  color: var(--mc-nc-accent);
  font-size: 0.75rem;
  cursor: pointer;
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;

  &:hover {
    text-decoration: underline;
  }
  &:focus-visible {
    outline: 2px solid var(--mc-nc-accent);
  }
`

export const NcList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-y: auto;
`

export const NcItem = styled.li<{ $unread?: boolean; $clickable?: boolean }>`
  display: flex;
  gap: 0.625rem;
  padding: 0.625rem 0.5rem;
  border-radius: 0.375rem;
  border-left: 2px solid ${({ $unread }) => ($unread ? 'var(--mc-nc-accent)' : 'transparent')};
  background: ${({ $unread }) => ($unread ? 'var(--mc-nc-unread-bg)' : 'transparent')};
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  transition: background-color 0.15s ease;

  &:hover {
    background: ${({ $clickable, $unread }) =>
      $clickable
        ? $unread
          ? 'color-mix(in srgb, var(--mc-nc-accent) 18%, transparent)'
          : 'var(--mc-nc-unread-bg)'
        : 'none'};
  }
`

export const NcItemButton = styled.button`
  flex: 1;
  min-width: 0;
  display: flex;
  gap: 0.625rem;
  align-items: flex-start;
  padding: 0.625rem 0.5rem 0.625rem 0.5rem;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease;
  border-radius: 0.375rem;

  &:hover {
    background: color-mix(in srgb, currentColor 12%, transparent);
  }
  &:focus-visible {
    outline: 2px solid var(--mc-nc-accent);
    outline-offset: -2px;
  }
`

export const NcItemContent = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  gap: 0.625rem;
  align-items: flex-start;
  padding: 0.625rem 0.5rem 0.625rem 0;
`

export const NcItemIcon = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: flex-start;
  padding-top: 0.125rem;
  color: var(--mc-nc-muted, color-mix(in srgb, currentColor 60%, transparent));
`

export const NcItemBody = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
`

export const NcItemTitle = styled.span<{ $unread?: boolean }>`
  font-weight: ${({ $unread }) => ($unread ? 600 : 500)};
`

export const NcItemDescription = styled.span`
  color: var(--mc-nc-muted, color-mix(in srgb, currentColor 60%, transparent));
  font-size: 0.8125rem;
`

export const NcItemTime = styled.span`
  flex-shrink: 0;
  color: var(--mc-nc-muted, color-mix(in srgb, currentColor 60%, transparent));
  font-size: 0.75rem;
`

export const NcDot = styled.span`
  flex-shrink: 0;
  width: 0.5rem;
  height: 0.5rem;
  margin-top: 0.375rem;
  border-radius: 9999px;
  background: var(--mc-nc-accent);
`

export const NcEmpty = styled.p`
  margin: 0;
  padding: 1.5rem 0.5rem;
  text-align: center;
  color: var(--mc-nc-muted, color-mix(in srgb, currentColor 60%, transparent));
`
