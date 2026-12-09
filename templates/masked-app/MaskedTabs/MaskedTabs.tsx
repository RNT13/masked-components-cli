'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { useMaskedTheme } from '@/styles/MaskedThemes/useMaskedTheme'
import { useMaskedConfig } from '@/components/ui/MaskedConfigProvider'
import { useRovingTabIndex } from '@/hooks/masked-primitives/useRovingTabIndex'
import { useDragScroll } from '@/hooks/masked-primitives/useDragScroll'
import {
  MaskedTabsRoot,
  TabButton,
  TabList,
  TabListViewport,
  TabPanel,
  TabScrollButton
} from './MaskedTabs.styles'
import { resolveTabsTokens } from './tabsTokens'
import type { MaskedTabsProps } from './MaskedTabs.types'

const DICT = {
  pt: {
    nav: 'Navegação por abas',
    scrollLeft: 'Mostrar abas anteriores',
    scrollRight: 'Mostrar próximas abas'
  },
  en: {
    nav: 'Tab navigation',
    scrollLeft: 'Show previous tabs',
    scrollRight: 'Show next tabs'
  }
} as const

/**
 * Abas acessíveis (padrão WAI-ARIA tabs).  
 *
 * Semântica: `role="tablist"` > `role="tab"` (aria-selected, aria-controls)  
 * e `role="tabpanel"` (aria-labelledby). Roving tabindex via  
 * `useRovingTabIndex` (masked-primitives): só a aba ativa entra na ordem de  
 * Tab; setas ←/→ (↑/↓ no 'vertical'), Home e End movem entre abas  
 * habilitadas. `activation="manual"` separa foco de seleção. Os painéis  
 * inativos ficam `hidden`; use `lazy` para não renderizar o conteúdo deles.  
 *
 * Overflow: quando as abas excedem a largura, `useDragScroll`  
 * (masked-primitives) habilita drag-to-scroll e expõe  
 * `canScrollStart`/`canScrollEnd` para os botões de navegação.  
 *
 * `label` nomeia a tablist para leitores de tela; quando omitido, usa o  
 * padrão localizado do MaskedConfigProvider ('Navegação por abas'/'Tab  
 * navigation').  
 *
 * @example  
 * <MaskedTabs label="Cliente" items={[{ id: 'dados', label: 'Dados', content: <Dados /> }, { id: 'agenda', label: 'Agenda', content: <Agenda /> }]} />  
 */
export function MaskedTabs(props: MaskedTabsProps) {
  const theme = useMaskedTheme()
  const config = useMaskedConfig()
  const dict = DICT[(config.locale ?? 'pt-BR').toLowerCase().startsWith('en') ? 'en' : 'pt']
  const baseId = useId()
  const tabListId = `${baseId}-list`

  const {
    variant = 'line',
    items,
    value,
    defaultValue,
    onChange,
    activation = 'automatic',
    lazy = false,
    label,
    colorTheme,
    tokens,
    className,
    style,
    ...rest
  } = props

  const firstEnabled = items.find((item) => !item.disabled)?.id
  const [inner, setInner] = useState(defaultValue ?? firstEnabled)
  const selected = value ?? inner
  const vertical = variant === 'vertical'
  const tokenStyle = resolveTabsTokens({ colorTheme, tokens }, theme)

  const { scrollRef, canScrollStart, canScrollEnd, isDragging, scrollByDirection, onPointerDown } =
    useDragScroll()

  function select(id: string) {
    setInner(id)
    onChange?.(id)
  }

  /*
   * Suprime o próximo onIndexChange: usado quando o índice ativo é
   * sincronizado por clique ou por `value` externo, casos em que a
   * seleção já é tratada fora do roving (evita onChange duplo).
   */
  const suppressIndexChange = useRef(false)

  const roving = useRovingTabIndex({
    orientation: vertical ? 'vertical' : 'horizontal',
    defaultIndex: Math.max(
      0,
      items.findIndex((item) => item.id === (defaultValue ?? firstEnabled))
    ),
    onIndexChange: (i) => {
      if (suppressIndexChange.current) {
        suppressIndexChange.current = false
        return
      }
      /* 'automatic': a seta já seleciona; 'manual': só move o foco. */
      if (activation === 'automatic') select(items[i].id)
    }
  })

  /* `value` controlado mudou fora do teclado: alinha o item ativo do roving. */
  useEffect(() => {
    const i = items.findIndex((item) => item.id === selected)
    if (i >= 0 && i !== roving.activeIndex) {
      suppressIndexChange.current = true
      roving.setActiveIndex(i, false)
    }
  }, [selected])

  const tabId = (id: string) => `${baseId}-tab-${id}`
  const panelId = (id: string) => `${baseId}-panel-${id}`

  return (
    <MaskedTabsRoot
      $variant={variant}
      className={className}
      style={{ ...tokenStyle, ...style }}
      {...rest}
    >
      <TabListViewport $variant={variant}>
        {canScrollStart && (
          <TabScrollButton
            type="button"
            $side="left"
            aria-label={dict.scrollLeft}
            aria-controls={tabListId}
            onClick={() => scrollByDirection(-1)}
          >
            <span aria-hidden="true">‹</span>
          </TabScrollButton>
        )}

        <TabList
          ref={scrollRef}
          id={tabListId}
          role="tablist"
          aria-label={label ?? dict.nav}
          aria-orientation={vertical ? 'vertical' : 'horizontal'}
          data-dragging={isDragging || undefined}
          $variant={variant}
          onKeyDown={roving.onKeyDown}
          onPointerDown={onPointerDown}
        >
          {items.map((item, index) => {
            const active = item.id === selected

            return (
              <TabButton
                key={item.id}
                ref={roving.registerItem(index, item.disabled)}
                type="button"
                role="tab"
                id={tabId(item.id)}
                data-mc-item
                aria-selected={active}
                aria-controls={panelId(item.id)}
                tabIndex={roving.tabIndexFor(index)}
                disabled={item.disabled}
                $variant={variant}
                $active={active}
                onClick={() => {
                  suppressIndexChange.current = true
                  roving.setActiveIndex(index, false)
                  select(item.id)
                }}
              >
                {item.icon && <span aria-hidden="true">{item.icon}</span>}
                {item.label}
              </TabButton>
            )
          })}
        </TabList>

        {canScrollEnd && (
          <TabScrollButton
            type="button"
            $side="right"
            aria-label={dict.scrollRight}
            aria-controls={tabListId}
            onClick={() => scrollByDirection(1)}
          >
            <span aria-hidden="true">›</span>
          </TabScrollButton>
        )}
      </TabListViewport>
      {items.map((item) => {
        const active = item.id === selected
        return (
          <TabPanel
            key={item.id}
            role="tabpanel"
            id={panelId(item.id)}
            aria-labelledby={tabId(item.id)}
            hidden={!active}
            tabIndex={0}
          >
            {lazy && !active ? null : item.content}
          </TabPanel>
        )
      })}
    </MaskedTabsRoot>
  )
}
