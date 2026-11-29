import type { CSSProperties, HTMLAttributes, ReactNode, RefObject } from 'react'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'

/** Overrides granulares de tokens --mc-modal-*. */
export interface ModalTokenOverrides {
  bg?: string
  fg?: string
  muted?: string
  border?: string
  /** Cor do overlay (fundo escurecido). */
  overlayBg?: string
  /** Raio de borda do painel. */
  radius?: string
  /** Largura máxima do painel. */
  maxWidth?: string
  /** Sombra do painel. */
  shadow?: string
}

export type ModalSize = 'sm' | 'md' | 'lg' | 'full'

/** 'dialog' padrão; 'alert' = alertdialog (confirmação destrutiva/importante). */
export type ModalVariant = 'dialog' | 'alert'

/** Props próprias do MaskedModal (API pública). */
export type MaskedModalBaseProps = {
  /** Controla a visibilidade. */
  open: boolean
  /** Chamado ao pedir fechamento (Escape, overlay, botão fechar). */
  onClose: () => void
  /** Título acessível (aria-labelledby). */
  title?: ReactNode
  /** Descrição acessível (aria-describedby). */
  description?: ReactNode
  /** Conteúdo do modal. */
  children?: ReactNode
  /** Rodapé (ações). */
  footer?: ReactNode
  /** Tamanho do painel. Default: 'md'. */
  size?: ModalSize
  /**
   * 'alert' → role="alertdialog" e defaults restritivos  
   * (closeOnOverlay/closeOnEscape/showClose = false). Default: 'dialog'.  
   */
  variant?: ModalVariant
  /**
   * Elemento que recebe o foco ao abrir (ex.: botão "Cancelar" de um  
   * alertdialog). Sem ele, o foco vai ao primeiro focável do painel.  
   */
  initialFocusRef?: RefObject<HTMLElement | null>
  /** Fecha ao clicar no overlay. Default: true ('alert': false). */
  closeOnOverlay?: boolean
  /** Fecha com Escape. Default: true ('alert': false). */
  closeOnEscape?: boolean
  /** Mostra o botão de fechar (×). Default: true ('alert': false). */
  showClose?: boolean
  /** Paleta registrada ou chave da paleta. */
  colorTheme?: ColorThemeName
  /** Overrides granulares de tokens --mc-modal-*. */
  tokens?: ModalTokenOverrides
  className?: string
  style?: CSSProperties
}

/** Props transient internas (styled-components) — nunca API pública. */
export type MaskedModalInternalProps = {
  $size: ModalSize
}

export type MaskedModalProps = MaskedModalBaseProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof MaskedModalBaseProps | 'style' | 'children' | 'title'>
