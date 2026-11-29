import type { CSSProperties, ReactNode } from 'react'

export interface NotificationItem {
  id: string
  title: ReactNode
  description?: ReactNode
  /** Rótulo de tempo livre ("há 5 min", "12:30"). */
  time?: string
  icon?: ReactNode
  /** Não lida — marca visual + contagem no badge. */
  unread?: boolean
  /** Ação ao clicar na notificação. */
  onClick?: () => void
}

export interface MaskedNotificationCenterTokens {
  bg?: string
  fg?: string
  muted?: string
  border?: string
  accent?: string
  unreadBg?: string
  radius?: string
}

export interface MaskedNotificationCenterProps {
  notifications: NotificationItem[]
  /** Título do painel. @default 'Notificações' */
  title?: ReactNode
  /** Mensagem quando a lista está vazia. @default 'Nenhuma notificação' */
  emptyMessage?: ReactNode
  /** Rótulo do botão "marcar todas como lidas". Omitir esconde o botão. */
  markAllReadLabel?: ReactNode
  onMarkAllRead?: () => void
  /** Rótulo do botão "limpar". Omitir esconde o botão. */
  clearLabel?: ReactNode
  onClear?: () => void
  /** Altura máxima da lista (scroll interno). @default '320px' */
  maxHeight?: string
  /** Gatilho customizado — substitui o botão de sino padrão. */
  trigger?: ReactNode
  /** Máximo exibido no badge (ex.: 9 → "9+"). @default 9 */
  badgeMax?: number
  side?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
  disabled?: boolean
  tokens?: MaskedNotificationCenterTokens
  className?: string
  style?: CSSProperties
}
