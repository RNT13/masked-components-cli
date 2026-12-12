import { AnimationName } from '../registry/AnimationRegistry'
import type { MaskedAnimationPosition } from './MaskedAnimation'

export type AnimationTrigger = 'scroll' | 'hover' | 'mount' | 'controlled' | 'always'

/**
 * Alvo da animação — onde o CSS da variante é aplicado.
 *
 * Semânticos (não exigem conhecer o DOM interno):
 * - 'self'     → o próprio container (default)
 * - 'children' → filhos diretos (> *) — grids, stacks
 * - 'list'     → li — listas e navs
 * - 'tabs'     → [role="tab"] — MaskedTabs
 * - 'rows'     → [role="row"], tr — MaskedTable
 * - 'options'  → [role="option"], [role="menuitem"] — menus e selects
 * - 'items'    → [data-mc-item] — marcação explícita da lib (universal)
 *
 * Camadas (profundidade de filhos diretos — útil para efeitos de
 * contorno como continuous*Border*, que precisam cair no elemento
 * visual certo dentro de um componente composto):
 * - 'layer1' → > *           (equivale a 'children')
 * - 'layer2' → > * > *       (ex.: o card interno de um MaskedCTA)
 * - 'layer3' → > * > * > *
 * - 'layer4' → > * > * > * > *
 * - 'layer5' → > * > * > * > * > *
 *
 * Para qualquer outro caso, use `selector` (escape hatch avançado).
 */
export type MaskedAnimationTarget =
  | 'self'
  | 'children'
  | 'list'
  | 'tabs'
  | 'rows'
  | 'options'
  | 'items'
  | 'layer1'
  | 'layer2'
  | 'layer3'
  | 'layer4'
  | 'layer5'

export const ANIMATION_TARGETS: Record<MaskedAnimationTarget, string | null> = {
  self: null,
  children: '> *',
  list: 'li',
  tabs: '[role="tab"]',
  rows: '[role="row"], tr',
  options: '[role="option"], [role="menuitem"]',
  items: '[data-mc-item]',
  layer1: '> *',
  layer2: '> * > *',
  layer3: '> * > * > *',
  layer4: '> * > * > * > *',
  layer5: '> * > * > * > * > *'
}

export type MaskedAnimationProps = {
  children: React.ReactNode

  /** Nome da variante registrada (autocomplete via AnimationName). */
  variant: AnimationName

  /** Como a animação dispara. Default: 'mount'. */
  trigger?: AnimationTrigger

  /** Estado externo — obrigatório com trigger="controlled". */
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
   * Onde a variante é aplicada. Default: 'self' (o container).
   *
   * Use os alvos semânticos ('items', 'tabs', 'rows'...) para
   * componentes da lib, ou 'layerN' para descer N níveis de
   * filhos diretos — ex.: 'layer2' aplica a variante no
   * primeiro div interno do filho (o card de um MaskedCTA).
   */
  target?: MaskedAnimationTarget

  /**
   * Seletor CSS customizado (uso avançado). Sobrescreve `target`.
   * Prefira `target` sempre que possível — o autocomplete guia
   * o uso e os alvos semânticos sobrevivem a mudanças de DOM.
   */
  selector?: string

  /**
   * Intervalo (em segundos) entre a animação de cada alvo.
   * Quando definido, cada elemento que combina com `target`/
   * `selector` anima em cascata (nth-child com delay progressivo)
   * em vez de todos juntos. Ignorado com target="self".
   */
  stagger?: number

  /**
   * Quantidade máxima de regras nth-child geradas para o stagger.
   * Default: 24. Aumente se a lista animada tiver mais itens.
   */
  staggerMax?: number

  /**
   * Injeta um guard global de prefers-reduced-motion que cobre
   * animations e transitions do elemento e dos alvos.
   * Default: true.
   */
  respectReducedMotion?: boolean
}

/** @deprecated use MaskedAnimationProps */
export type MAnimationProps = MaskedAnimationProps
