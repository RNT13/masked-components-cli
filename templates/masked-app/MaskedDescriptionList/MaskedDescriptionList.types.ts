import type { CSSProperties, ReactNode } from 'react'

export interface DescriptionListItem {
  /** Termo (dt). */
  term: ReactNode
  /** Descrição (dd). */
  description: ReactNode
}

export interface MaskedDescriptionListProps {
  items: DescriptionListItem[]
  /** Layout: 'stacked' (dt acima do dd) ou 'inline' (dt | dd na mesma linha). */
  layout?: 'stacked' | 'inline'
  /** Largura da coluna de termos no layout inline (ex.: '12rem', '30%'). */
  termWidth?: string
  /** Mostra divisórias entre os itens. */
  divided?: boolean
  /** Overrides de tokens --mc-dl-*. */
  tokens?: Record<string, string>
  className?: string
  style?: CSSProperties
}
