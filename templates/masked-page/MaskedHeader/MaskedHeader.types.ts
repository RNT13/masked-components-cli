import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'
import type { HeaderTokenOverrides } from './headerTokens'

/** Comportamento/aparência do header. Default 'static'. */
export type HeaderVariant = 'static' | 'sticky' | 'transparent' | 'blur'

/** Abaixo desta largura (breakpoint do tema) a navegação vira menu mobile. Default 'tablet'. */
export type HeaderMenuBreakpoint = 'mobile' | 'tablet' | 'desktop'

/** Largura do conteúdo do header. Default 'default' (theme.grid.maxWidth). */
export type HeaderWidth = 'narrow' | 'default' | 'wide' | 'full'

export type HeaderLink = {
  label: string
  href: string
  /** Marca o link da página atual (aria-current="page"). */
  active?: boolean
}

export type HeaderNavAlign = 'start' | 'center'

/** Props próprias do MaskedHeader (API pública). */
export type MaskedHeaderBaseProps = {
  /** Elemento renderizado (polimorfismo). Default 'header'. */
  as?: ElementType
  variant?: HeaderVariant
  /** Marca/logo (à esquerda). Envolva em link se quiser que leve à home. */
  brand?: ReactNode
  /** Links de navegação principal. */
  links?: HeaderLink[]
  /** Slot de ações (botões de login, tema, CTA). No mobile vai para dentro do menu. */
  actions?: ReactNode
  /** Breakpoint abaixo do qual a navegação vira menu mobile. Default 'tablet'. */
  menuBreakpoint?: HeaderMenuBreakpoint
  /** Rótulo acessível da navegação. Default por locale ("Principal"/"Main"). */
  navLabel?: string
  /**
   * Largura do conteúdo, alinhada ao MaskedContainer:
   * 'narrow' (maxWidthMd) | 'default' (maxWidth) | 'wide' (maxWidthXl) | 'full' (100%).
   * Default 'default'.
   */
  width?: HeaderWidth
  /**
   * @deprecated Use `width`. `contained={false}` equivale a `width="full"`;
   * `contained={true}` equivale a `width="default"`. Mantido por back-compat.
   */
  contained?: boolean
  /** Paleta registrada ou chave da paleta; pinta o fundo (e o menu mobile) com texto por contraste. */
  colorTheme?: ColorThemeName
  /** Overrides granulares de tokens --mc-header-*. */
  tokens?: HeaderTokenOverrides
  className?: string
  style?: CSSProperties
  /** Slot dedicado de busca. Desktop: entre nav e actions; mobile: dentro do menu. */
  search?: ReactNode
  /** Renderiza a busca numa segunda linha full-width abaixo da barra. Default false. */
  searchRow?: boolean
  /** Ações exibidas apenas dentro do menu mobile (substitui `actions` no painel). */
  mobileActions?: ReactNode
  /** Alinhamento da navegação desktop. Default 'start'. */
  navAlign?: HeaderNavAlign
}

/** Props transient internas (styled-components) — nunca API pública. */
export type MaskedHeaderInternalProps = {
  $variant: HeaderVariant
  $breakpoint: HeaderMenuBreakpoint
  /** @deprecated usar $width */
  $contained: boolean
  $width: HeaderWidth
  $navAlign: HeaderNavAlign
}

export type MaskedHeaderProps = MaskedHeaderBaseProps & Omit<HTMLAttributes<HTMLElement>, keyof MaskedHeaderBaseProps | 'style' | 'children'>
