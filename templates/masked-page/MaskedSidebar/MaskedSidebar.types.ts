import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'
import type { SidebarTokenOverrides } from './sidebarTokens'

/**
 * Aparência/posicionamento da sidebar. Default 'fixed'.
 *
 * - `fixed`:    sticky full-height, fundo surface + borda direita.
 * - `inline`:   estática (flui no layout), fundo surface + borda direita.
 * - `floating`: sticky card flutuante — radius, shadow e margem.
 * - `minimal`:  estática e transparente, sem fundo nem borda.
 * - `solid`:    sticky full-height, fundo surface sem borda.
 * - `glass`:    sticky full-height, translúcida com backdrop-blur.
 * - `rail`:     sticky full-height, sempre recolhida (só ícones, 72px).
 */
export type SidebarVariant = 'fixed' | 'inline' | 'floating' | 'minimal' | 'solid' | 'glass' | 'rail'

/** Animação de entrada dos itens. 'none' desativa. Default 'none'. */
export type SidebarItemAnimation = 'none' | 'fade' | 'glideRight' | 'glideUp' | 'scaleIn'

export type SidebarItem = {
  /** Identificador estável (usado em activeId/onActiveChange). */
  id: string
  label: string
  icon?: ReactNode
  /** Com href o item é um link (usa o linkComponent do MaskedConfigProvider); sem href, um botão. */
  href?: string
  onClick?: () => void
  /** Selo à direita (contador, "novo"). Escondido quando recolhida. */
  badge?: ReactNode
  disabled?: boolean
}

/** Seção com título agrupando itens. */
export type SidebarGroup = {
  title: ReactNode
  items: SidebarItem[]
}

/** Conteúdo da sidebar: lista flat OU grupos — nunca os dois. */
export type SidebarContentProps =
  | {
      /** Itens flat, sem seções. */
      items: SidebarItem[]
      groups?: never
    }
  | {
      /** Itens agrupados com título de seção (desktop e drawer mobile). */
      groups: SidebarGroup[]
      items?: never
    }
  | {
      /** Sidebar vazia (ex.: só header/footer). */
      items?: never
      groups?: never
    }

/** Props próprias do MaskedSidebar (API pública). */
export type MaskedSidebarBaseProps = {
  /** Elemento renderizado (polimorfismo). Default 'aside'. */
  as?: ElementType
  variant?: SidebarVariant
  /** Item ativo (controlado). Sem ele, a sidebar guarda o ativo internamente. */
  activeId?: string
  defaultActiveId?: string
  onActiveChange?: (id: string) => void
  /** Estado recolhido (controlado). Ignorado no variant `rail`. */
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  /** Mostra o botão de recolher/expandir. Default true. Sem efeito em `rail`. */
  collapsible?: boolean
  /** Largura expandida (CSS). Default '260px'. */
  width?: string
  /** Largura recolhida (CSS). Default '72px'. */
  collapsedWidth?: string
  /**
   * Offset do topo para variantes sticky (`fixed`, `solid`, `glass`,
   * `rail`, `floating`). Use a altura do seu header — ex.: '64px'.
   * Default 0.
   */
  topOffset?: string
  /** Slot no topo (logo, seletor de workspace). */
  header?: ReactNode
  /** Slot no rodapé (perfil, ajuda). */
  footer?: ReactNode
  /**
   * Habilita o modo mobile: quando definido, a sidebar some abaixo do
   * breakpoint tablet e seu conteúdo abre num MaskedDrawer controlado por
   * esta prop. Sem ela, a sidebar fica sempre visível.
   */
  mobileOpen?: boolean
  /** Chamado ao fechar o drawer mobile (Esc, overlay ou ao escolher um item). */
  onMobileClose?: () => void
  /** Rótulo acessível da navegação. Default por locale ("Navegação lateral"/"Sidebar"). */
  navLabel?: string
  /**
   * Anima os itens em cascata na montagem (e na abertura do drawer mobile).
   * Não requer masked-animations — implementado via CSS interno.
   * Respeita prefers-reduced-motion automaticamente.
   */
  itemAnimation?: SidebarItemAnimation
  /** Intervalo em segundos entre cada item. Default 0.08. */
  itemStagger?: number
  /** Paleta registrada ou chave da paleta; pinta o fundo com texto por contraste. */
  colorTheme?: ColorThemeName
  /** Overrides granulares de tokens --mc-sidebar-*. */
  tokens?: SidebarTokenOverrides
  className?: string
  style?: CSSProperties
}

/** Props transient internas (styled-components) — nunca API pública. */
export type MaskedSidebarInternalProps = {
  $variant: SidebarVariant
  $collapsed: boolean
  $hideOnMobile: boolean
}

/** Transient props do nav/lista. */
export type SidebarListInternalProps = {
  $itemAnimation: SidebarItemAnimation
  $itemStagger: number
}

export type MaskedSidebarProps = MaskedSidebarBaseProps &
  SidebarContentProps &
  Omit<HTMLAttributes<HTMLElement>, keyof MaskedSidebarBaseProps | 'style' | 'children'>
