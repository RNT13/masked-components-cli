'use client'

import { useState, type ReactNode } from 'react'
import { useMaskedConfig } from '@/components/ui/MaskedConfigProvider'
import { MaskedDrawer } from '@/components/ui/MaskedDrawer/MaskedDrawer'
import { useMaskedTheme } from '@/styles/MaskedThemes/useMaskedTheme'
import {
  ItemBadge,
  ItemButton,
  ItemIcon,
  ItemLabel,
  ItemLink,
  GroupTitle,
  MaskedSidebarRoot,
  SidebarDrawerPanel,
  SidebarList,
  SidebarNav,
  SidebarTop,
  ToggleButton
} from './MaskedSidebar.styles'
import { resolveSidebarTokens } from './sidebarTokens'
import type { MaskedSidebarProps, SidebarGroup, SidebarItem } from './MaskedSidebar.types'

const DICT = {
  pt: { nav: 'Navegação lateral', collapse: 'Recolher menu', expand: 'Expandir menu' },
  en: { nav: 'Sidebar', collapse: 'Collapse menu', expand: 'Expand menu' }
} as const

function Chevron() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 6l-6 6 6 6" />
    </svg>
  )
}

/**
 * Navegação lateral com itens, grupos, colapso e modo mobile (Drawer).
 *
 * Conteúdo: passe `items` (lista flat) OU `groups` (seções com título) —
 * são mutuamente exclusivos em tempo de compilação.
 *
 * Variantes: `fixed` (sticky + borda), `inline` (estática), `floating`
 * (card), `minimal` (transparente), `solid` (sticky sem borda), `glass`
 * (sticky translúcida) e `rail` (sempre recolhida, só ícones).
 *
 * Estado: `activeId` e `collapsed` funcionam controlados ou não
 * (`defaultActiveId`/`defaultCollapsed`). `rail` ignora `collapsed` e
 * esconde o toggle. Passe `mobileOpen` para abrir num MaskedDrawer
 * abaixo do tablet. O item ativo recebe aria-current="page".
 *
 * @example
 * <MaskedSidebar variant="floating" items={items} activeId="home" />
 * <MaskedSidebar variant="rail" items={items} collapsible={false} />
 * <MaskedSidebar groups={[{ title: 'Docs', items }]} mobileOpen={open} />
 */
export function MaskedSidebar(props: MaskedSidebarProps) {
  const theme = useMaskedTheme()
  const config = useMaskedConfig()
  const {
    as,
    variant = 'fixed',
    items,
    itemAnimation = 'none',
    itemStagger = 0.08,
    groups,
    activeId,
    defaultActiveId,
    onActiveChange,
    collapsed,
    defaultCollapsed = false,
    onCollapsedChange,
    collapsible = true,
    width,
    collapsedWidth,
    topOffset,
    header,
    footer,
    mobileOpen,
    onMobileClose,
    navLabel,
    colorTheme,
    tokens,
    className,
    style,
    ...rest
  } = props

  if (process.env.NODE_ENV !== 'production' && items && groups) {
    console.warn(
      '[MaskedSidebar] `items` and `groups` were both provided. ' +
      '`groups` takes precedence and `items` is ignored — pass only one of them.'
    )
  }

  const [innerActive, setInnerActive] = useState(defaultActiveId)
  const [innerCollapsed, setInnerCollapsed] = useState(defaultCollapsed)

  const currentActive = activeId ?? innerActive
  const isCollapsed = variant === 'rail' ? true : (collapsed ?? innerCollapsed)
  const showToggle = collapsible && variant !== 'rail'

  const dict = DICT[(config.locale ?? 'pt-BR').toLowerCase().startsWith('en') ? 'en' : 'pt']
  const label = navLabel ?? dict.nav
  const tokenStyle = resolveSidebarTokens(
    { variant, colorTheme, width, collapsedWidth, topOffset, tokens },
    theme
  )
  const hasMobile = mobileOpen !== undefined

  // `groups` tem precedência sobre `items`; itens podem ser omitidos quando há grupos.
  const sections: SidebarGroup[] = groups ?? [{ title: undefined, items: items ?? [] }]

  function select(item: SidebarItem) {
    if (item.disabled) return
    setInnerActive(item.id)
    onActiveChange?.(item.id)
    item.onClick?.()
    onMobileClose?.()
  }

  function toggleCollapsed() {
    const next = !isCollapsed
    setInnerCollapsed(next)
    onCollapsedChange?.(next)
  }

  /** Lista de itens; `compact` = recolhida (só no aside, nunca no drawer). */
  const renderItems = (compact: boolean): ReactNode => (
    <SidebarNav aria-label={label}>
      {sections.map((section, sectionIndex) => (
        <div key={sectionIndex} data-mc-group>
          {section.title != null && !compact && <GroupTitle>{section.title}</GroupTitle>}
          <SidebarList $itemAnimation={itemAnimation} $itemStagger={itemStagger}>
            {section.items.map((item) => {
              const active = item.id === currentActive
              const content = (
                <>
                  {item.icon && <ItemIcon aria-hidden="true">{item.icon}</ItemIcon>}
                  <ItemLabel $hidden={compact && Boolean(item.icon)}>{item.label}</ItemLabel>
                  {item.badge && !compact && <ItemBadge>{item.badge}</ItemBadge>}
                </>
              )
              const common = {
                $active: active,
                $collapsed: compact,
                title: compact ? item.label : undefined,
                'aria-current': active ? ('page' as const) : undefined,
                onClick: () => select(item)
              }

              return (
                <li key={item.id} data-mc-item>
                  {item.href && !item.disabled ? (
                    <ItemLink as={config.linkComponent} href={item.href} {...common}>
                      {content}
                    </ItemLink>
                  ) : (
                    <ItemButton type="button" disabled={item.disabled} {...common}>
                      {content}
                    </ItemButton>
                  )}
                </li>
              )
            })}
          </SidebarList>
        </div>
      ))}
    </SidebarNav>
  )

  return (
    <>
      <MaskedSidebarRoot
        as={as}
        $variant={variant}
        $collapsed={isCollapsed}
        $hideOnMobile={hasMobile}
        className={className}
        style={{ ...tokenStyle, ...style }}
        {...rest}
      >
        {(header || showToggle) && (
          <SidebarTop>
            {!isCollapsed && header}
            {showToggle && (
              <ToggleButton
                type="button"
                $collapsed={isCollapsed}
                aria-expanded={!isCollapsed}
                aria-label={isCollapsed ? dict.expand : dict.collapse}
                onClick={toggleCollapsed}
              >
                <Chevron />
              </ToggleButton>
            )}
          </SidebarTop>
        )}
        {renderItems(isCollapsed)}
        {footer && !isCollapsed && <div>{footer}</div>}
      </MaskedSidebarRoot>

      {hasMobile && (
        <MaskedDrawer
          isOpen={Boolean(mobileOpen)}
          onClose={() => onMobileClose?.()}
          side="left"
          width={{ mobile: '85%', tablet: '300px' }}
          colorTheme={colorTheme}
          ariaLabel={label}
        >
          <SidebarDrawerPanel style={tokenStyle}>
            {header}
            {renderItems(false)}
            {footer}
          </SidebarDrawerPanel>
        </MaskedDrawer>
      )}
    </>
  )
}
