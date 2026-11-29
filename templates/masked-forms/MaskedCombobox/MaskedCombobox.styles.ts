'use client'

import styled, { css } from 'styled-components'

const SIZES = {
  sm: { height: '2rem', font: '0.8125rem', pad: '0 0.625rem' },
  md: { height: '2.5rem', font: '0.9375rem', pad: '0 0.75rem' },
  lg: { height: '3rem', font: '1.0625rem', pad: '0 1rem' }
} as const

export const ComboboxRoot = styled.div`
  position: relative;
  display: inline-block;
  min-width: 14rem;
  font-family: inherit;
`

export const ComboboxControl = styled.div<{
  $size: keyof typeof SIZES
  $disabled: boolean
  $open: boolean
}>`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  height: ${({ $size }) => SIZES[$size].height};
  padding: ${({ $size }) => SIZES[$size].pad};
  border: 1px solid var(--mc-combobox-border);
  border-radius: ${({ theme }) => theme.radius?.md ?? '8px'};
  background: var(--mc-combobox-bg);
  transition:
    border-color 120ms ease,
    box-shadow 120ms ease;

  ${({ $open }) =>
    $open &&
    css`
      border-color: var(--mc-combobox-accent);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--mc-combobox-accent) 20%, transparent);
    `}

  ${({ $disabled }) =>
    $disabled &&
    css`
      opacity: 0.55;
      cursor: not-allowed;
    `}
`

export const ComboboxInput = styled.input<{ $size: keyof typeof SIZES }>`
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: ${({ $size }) => SIZES[$size].font};

  &::placeholder {
    color: var(--mc-combobox-muted);
  }

  &:disabled {
    cursor: not-allowed;
  }
`

export const ComboboxClear = styled.button`
  display: inline-flex;
  align-items: center;
  border: 0;
  background: transparent;
  color: var(--mc-combobox-muted);
  cursor: pointer;
  padding: 0.125rem;
  line-height: 1;

  &:hover {
    color: inherit;
  }
`

export const ComboboxChevron = styled.span<{ $open: boolean }>`
  color: var(--mc-combobox-muted);
  font-size: 0.625rem;
  transition: transform 120ms ease;
  transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'none')};
`

export const ComboboxListbox = styled.ul`
  position: absolute;
  z-index: 40;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  margin: 0;
  padding: 0.25rem;
  list-style: none;
  max-height: 16rem;
  overflow-y: auto;
  background: var(--mc-combobox-bg);
  border: 1px solid var(--mc-combobox-border);
  border-radius: ${({ theme }) => theme.radius?.md ?? '8px'};
  box-shadow: 0 12px 32px color-mix(in srgb, black 18%, transparent);
`

export const ComboboxOption = styled.li<{
  $size: keyof typeof SIZES
  $highlighted: boolean
  $selected: boolean
  $disabled: boolean
}>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.625rem;
  border-radius: ${({ theme }) => theme.radius?.sm ?? '6px'};
  font-size: ${({ $size }) => SIZES[$size].font};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};

  ${({ $highlighted }) =>
    $highlighted &&
    css`
      background: color-mix(in srgb, var(--mc-combobox-accent) 12%, transparent);
    `}

  ${({ $selected }) =>
    $selected &&
    css`
      box-shadow: inset 2px 0 0 var(--mc-combobox-accent);
    `}
`

export const ComboboxOptionIcon = styled.span`
  display: inline-flex;
  flex-shrink: 0;
`

export const ComboboxOptionText = styled.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const ComboboxCheck = styled.span`
  color: var(--mc-combobox-accent);
  font-weight: 600;
`

export const ComboboxEmpty = styled.li`
  padding: 0.75rem 0.625rem;
  color: var(--mc-combobox-muted);
  font-size: 0.875rem;
  text-align: center;
`

export const ComboboxSrOnly = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`
