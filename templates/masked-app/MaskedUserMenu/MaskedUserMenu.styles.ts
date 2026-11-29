'use client'

import styled from 'styled-components'

/** Conteúdo do gatilho: avatar + nome + chevron. */
export const UserMenuTriggerContent = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: inherit;
`

export const UserMenuName = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  max-width: 12rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const UserMenuChevron = styled.span`
  font-size: 0.625rem;
  opacity: 0.6;
`

/** Cabeçalho injetado como primeiro item (disabled) do menu. */
export const UserMenuHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.25rem 0;
  cursor: default;
`

export const UserMenuHeaderText = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`

export const UserMenuHeaderName = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const UserMenuHeaderEmail = styled.span`
  font-size: 0.75rem;
  opacity: 0.65;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`
