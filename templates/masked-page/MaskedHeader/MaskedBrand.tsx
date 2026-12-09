'use client'

import type { ReactNode } from 'react'
import styled from 'styled-components'
import { useMaskedConfig } from '@/components/ui/MaskedConfigProvider'

const BrandLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  color: inherit;
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
  font-size: ${({ theme }) => theme.fontSize.md};
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
`

const Mark = styled.span`
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.accentGradient};
  color: ${({ theme }) => theme.colors.basePureWhite.base};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
`

const Badge = styled.span`
  padding: 0 ${({ theme }) => theme.spacing.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: ${({ theme }) => theme.radius.full};
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize['2xs']};
  line-height: 1.25rem;
`

export type MaskedBrandProps = {
  name: string
  mark?: ReactNode
  href?: string
  badge?: ReactNode
}

export function MaskedBrand({ name, mark, href = '/', badge }: MaskedBrandProps) {
  const config = useMaskedConfig()
  return (
    <BrandLink as={config.linkComponent} href={href}>
      <Mark aria-hidden>{mark ?? name.charAt(0)}</Mark>
      {name}
      {badge && <Badge>{badge}</Badge>}
    </BrandLink>
  )
}
