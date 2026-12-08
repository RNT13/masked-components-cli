'use client'

import styled from 'styled-components'

/** Conteúdo do gatilho: avatar + nome + chevron. */
export const UserMenuTriggerContent = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.375rem 0.75rem 0.375rem 0.375rem;
  border: 1px solid var(--mc-um-trigger-border, color-mix(in srgb, currentColor 20%, transparent));
  border-radius: 9999px;
  background: var(--mc-um-trigger-bg, color-mix(in srgb, currentColor 6%, transparent));
  color: inherit;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  /* o botão do MaskedDropdownMenu envolve este span — o hover
     precisa ser no pai, então usamos o seletor do trigger */
  button:hover & {
    background: var(--mc-um-trigger-bg-hover, color-mix(in srgb, currentColor 12%, transparent));
    border-color: var(
      --mc-um-trigger-border-hover,
      color-mix(in srgb, currentColor 32%, transparent)
    );
  }
`

export const UserMenuName = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: inherit;
`

export const UserMenuChevron = styled.span`
  font-size: 0.875rem;
  line-height: 1;
  color: var(--mc-um-muted, color-mix(in srgb, currentColor 60%, transparent));
  transition: transform 0.15s ease;

  /* gira quando o menu está aberto (o trigger do dropdown
     expõe aria-expanded no botão pai) */
  button[aria-expanded='true'] & {
    transform: rotate(180deg);
  }
`

/** Cabeçalho injetado como primeiro item (disabled) do menu. */
export const UserMenuHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.375rem 0;
  cursor: default;
`

export const UserMenuHeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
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
