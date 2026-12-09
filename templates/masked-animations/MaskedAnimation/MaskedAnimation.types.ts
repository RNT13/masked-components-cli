import { AnimationName } from '../registry/AnimationRegistry'
import type { MaskedAnimationPosition } from './MaskedAnimation'

export type AnimationTrigger = 'scroll' | 'hover' | 'mount' | 'controlled' | 'always'

/**
 * Alvos semânticos para o stagger — não exigem conhecer o DOM interno
 * dos componentes. `staggerSelector` (custom) sobrescreve este mapa.
 */
export type MaskedAnimationStaggerTarget =
  | 'children' // > * — grids, stacks, divs (default)
  | 'list' // li — listas e navs
  | 'tabs' // [role="tab"] — MaskedTabs
  | 'rows' // [role="row"], tr — MaskedTable
  | 'options' // [role="option"], [role="menuitem"] — menus e selects
  | 'items' // [data-mc-item] — marcação explícita da lib (universal)

export const STAGGER_TARGETS: Record<MaskedAnimationStaggerTarget, string> = {
  children: '> *',
  list: 'li',
  tabs: '[role="tab"]',
  rows: '[role="row"], tr',
  options: '[role="option"], [role="menuitem"]',
  items: '[data-mc-item]'
}

export type MaskedAnimationProps = {
  children: React.ReactNode

  variant: AnimationName
  trigger?: AnimationTrigger

  isOn?: boolean
  position?: MaskedAnimationPosition
  delay?: number
  once?: boolean
  threshold?: number
  width?: string
  as?: React.ElementType

  /**
   * Renderiza como <span> inline-block — usar em slots de texto
   * (title/description de MaskedSection/MaskedHero) para não
   * gerar <div> dentro de <p>/<h1>.
   */
  inline?: boolean

  /**
   * Intervalo (em segundos) entre a animação de cada alvo.
   * Quando definido, a variante é aplicada aos elementos que
   * combinam com `staggerTarget`/`staggerSelector`, em cascata,
   * em vez de animar o container inteiro.
   */
  stagger?: number

  /**
   * Alvo semântico do stagger. Default: 'children' (> *).
   * Use 'items' ([data-mc-item]) para componentes da lib que
   * marcam seus elementos repetíveis — MaskedTabs, MaskedFeatures,
   * MaskedTable, menus.
   */
  staggerTarget?: MaskedAnimationStaggerTarget

  /**
   * Seletor CSS customizado para o stagger (uso avançado).
   * Sobrescreve `staggerTarget`.
   */
  staggerSelector?: string

  /**
   * Quantidade máxima de regras nth-child geradas para o stagger.
   * Default: 24. Aumente se a lista animada tiver mais itens.
   */
  staggerMax?: number

  /**
   * Injeta um guard global de prefers-reduced-motion que cobre
   * animations e transitions do elemento e dos alvos do stagger.
   * Default: true.
   */
  respectReducedMotion?: boolean
}

/** @deprecated use MaskedAnimationProps */
export type MAnimationProps = MaskedAnimationProps
