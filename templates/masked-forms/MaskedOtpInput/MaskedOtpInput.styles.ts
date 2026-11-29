import styled from 'styled-components'
import { maskedTheme } from '@/styles/MaskedThemes/MaskedThemes'
import type { MaskedOtpInputInternalProps } from './MaskedOtpInput.types'

const SIZES = {
  sm: { cell: '2rem', font: '0.875rem' },
  md: { cell: '2.5rem', font: '1rem' },
  lg: { cell: '3rem', font: '1.25rem' }
} as const

export const MaskedOtpInputRoot = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${maskedTheme.spacing['2xs']};
`

export const OtpCell = styled.input<MaskedOtpInputInternalProps>`
  width: ${({ $size }) => SIZES[$size].cell};
  height: ${({ $size }) => SIZES[$size].cell};
  padding: 0;
  border: 1px solid var(--mc-otp-border, currentColor);
  border-radius: var(--mc-otp-radius, ${maskedTheme.radius.md});
  background: var(--mc-otp-bg, transparent);
  color: var(--mc-otp-fg, inherit);
  font-size: ${({ $size }) => SIZES[$size].font};
  font-weight: ${maskedTheme.fontWeight.semibold};
  font-family: inherit;
  text-align: center;
  caret-color: var(--mc-otp-accent, currentColor);

  ${({ $filled }) => $filled && `border-color: var(--mc-otp-accent, currentColor);`}

  &:focus-visible {
    outline: 2px solid var(--mc-otp-accent, currentColor);
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`
