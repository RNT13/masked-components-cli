import type { CSSProperties, ReactNode } from 'react'

export type NotificationItem = {
  id: string
  title: ReactNode
  description?: ReactNode
  time?: ReactNode
  icon?: ReactNode
  /** Começa como não lida. O componente gerencia o estado internamente. */
  unread?: boolean
  /** Side-effect ao clicar (navegar, abrir detalhe). Marcar como lida é automático. */
  onClick?: (item: NotificationItem) => void
}

export type MaskedNotificationCenterTokens = {
  bg?: string
  fg?: string
  muted?: string
  border?: string
  accent?: string
  unreadBg?: string
  radius?: string
}

export type MaskedNotificationCenterProps = {
  notifications: NotificationItem[]
  title?: ReactNode
  emptyMessage?: ReactNode
  /** Rótulo do botão "marcar todas". @default 'Mark all read' — passe null para esconder. */
  markAllReadLabel?: ReactNode | null
  /** Rótulo do botão "limpar". @default 'Clear' — passe null para esconder. */
  clearLabel?: ReactNode | null
  /** Notifica mudanças de estado (para persistir em backend, se quiser). */
  onChange?: (notifications: NotificationItem[]) => void
  maxHeight?: string
  trigger?: ReactNode
  badgeMax?: number
  side?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
  disabled?: boolean
  tokens?: MaskedNotificationCenterTokens
  className?: string
  style?: CSSProperties
}
