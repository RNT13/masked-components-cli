'use client'

import { useId } from 'react'
import type { MaskedDescriptionListProps } from './MaskedDescriptionList.types'
import { DlDescription, DlItem, DlRoot, DlTerm } from './MaskedDescriptionList.styles'

/**
 * Lista de descrição (dl/dt/dd) tipada — detalhes de entidade, metadados,  
 * resumos de pedido. Semântica nativa: leitores de tela anunciam termo→descrição.  
 *
 * @example  
 * <MaskedDescriptionList  
 *   layout="inline"  
 *   divided  
 *   items={[  
 *     { term: 'Nome', description: 'Ada Lovelace' },  
 *     { term: 'E-mail', description: 'ada@example.com' }  
 *   ]}  
 * />  
 */
export function MaskedDescriptionList({
  items,
  layout = 'stacked',
  termWidth,
  divided = false,
  tokens,
  className,
  style
}: MaskedDescriptionListProps) {
  const baseId = useId()

  return (
    <DlRoot
      $layout={layout}
      $termWidth={termWidth}
      $divided={divided}
      className={className}
      style={{ ...(tokens as React.CSSProperties), ...style }}
    >
      {items.map((item, i) => (
        <DlItem key={`${baseId}-${i}`} $layout={layout} $termWidth={termWidth} data-mc-item>
          <DlTerm>{item.term}</DlTerm>
          <DlDescription>{item.description}</DlDescription>
        </DlItem>
      ))}
    </DlRoot>
  )
}
