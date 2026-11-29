'use client'

import styled from 'styled-components'

export const NcTrigger = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border: none;
  border-radius: 9999px;
  background: transparent;
  color: var(--mc-nc-fg);
  cursor: pointer;
  font-size: 1.125rem;
  line-height: 1;

  &:hover {
    background: var(--mc-nc-unread-bg);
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
  color: var(--mc-nc-bg);
  font-size: 0.625rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`

export const NcPanel = styled.div`
  width: 20rem;
  max-width: calc(100vw - 2rem);
  display: flex;
  flex-direction: column;
  font-size: 0.875rem;
  color: var(--mc-nc-fg);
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
  border-bottom: 1px solid var(--mc-nc-border);
  background: ${({ $unread }) => ($unread ? 'var(--mc-nc-unread-bg)' : 'transparent')};
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};

  &:last-child {
    border-bottom: none;
  }
`

export const NcItemIcon = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: flex-start;
  padding-top: 0.125rem;
  color: var(--mc-nc-muted);
`

export const NcItemBody = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
`

export const NcItemTitle = styled.span`
  font-weight: 500;
`

export const NcItemDescription = styled.span`
  color: var(--mc-nc-muted);
  font-size: 0.8125rem;
`

export const NcItemTime = styled.span`
  flex-shrink: 0;
  color: var(--mc-nc-muted);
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
  color: var(--mc-nc-muted);
`
