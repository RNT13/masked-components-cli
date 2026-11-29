'use client'

import { useMemo, type CSSProperties } from 'react'
import { MaskedPopover } from '../MaskedPopover/MaskedPopover'
import type {
  MaskedNotificationCenterProps,
  NotificationItem
} from './MaskedNotificationCenter.types'
import {
  NcAction,
  NcActions,
  NcBadge,
  NcDot,
  NcEmpty,
  NcHeader,
  NcItem,
  NcItemBody,
  NcItemDescription,
  NcItemIcon,
  NcItemTime,
  NcItemTitle,
  NcList,
  NcPanel,
  NcTrigger
} from './MaskedNotificationCenter.styles'

const DEFAULT_TOKENS: Record<string, string> = {
  '--mc-nc-bg': 'var(--mc-popover-bg, #ffffff)',
  '--mc-nc-fg': 'var(--mc-popover-fg, #111111)',
  '--mc-nc-muted': 'var(--mc-popover-muted, #6b7280)',
  '--mc-nc-border': 'var(--mc-popover-border, #e5e7eb)',
  '--mc-nc-accent': 'var(--mc-accent, #2563eb)',
  '--mc-nc-unread-bg': 'var(--mc-surface-hover, #f3f4f6)'
}

function tokenVars(tokens?: MaskedNotificationCenterProps['tokens']): CSSProperties {
  const vars: Record<string, string> = { ...DEFAULT_TOKENS }
  if (tokens?.bg) vars['--mc-nc-bg'] = tokens.bg
  if (tokens?.fg) vars['--mc-nc-fg'] = tokens.fg
  if (tokens?.muted) vars['--mc-nc-muted'] = tokens.muted
  if (tokens?.border) vars['--mc-nc-border'] = tokens.border
  if (tokens?.accent) vars['--mc-nc-accent'] = tokens.accent
  if (tokens?.unreadBg) vars['--mc-nc-unread-bg'] = tokens.unreadBg
  if (tokens?.radius) vars['--mc-nc-radius'] = tokens.radius
  return vars as CSSProperties
}

function BellIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  )
}

/**
 * NotificationCenter: sino com badge de não-lidas + painel (Popover) com a  
 * lista de notificações. Composição pura — nenhuma lógica de overlay própria.  
 *
 * @example  
 * <MaskedNotificationCenter  
 *   notifications={[{ id: '1', title: 'Deploy concluído', unread: true }]}  
 *   onMarkAllRead={markAll}  
 *   markAllReadLabel="Marcar todas como lidas"  
 * />  
 */
export function MaskedNotificationCenter({
  notifications,
  title = 'Notificações',
  emptyMessage = 'Nenhuma notificação',
  markAllReadLabel,
  onMarkAllRead,
  clearLabel,
  onClear,
  maxHeight = '320px',
  trigger,
  badgeMax = 9,
  side = 'bottom',
  align = 'end',
  disabled = false,
  tokens,
  className,
  style
}: MaskedNotificationCenterProps) {
  const unreadCount = useMemo(() => notifications.filter((n) => n.unread).length, [notifications])
  const badge = unreadCount > badgeMax ? `${badgeMax}+` : String(unreadCount)

  const defaultTrigger = (
    <NcTrigger type="button" aria-label={title as string} disabled={disabled}>
      <BellIcon />
      {unreadCount > 0 ? <NcBadge>{badge}</NcBadge> : null}
    </NcTrigger>
  )

  const panel = (
    <NcPanel>
      <NcHeader>
        <span>{title}</span>
        <NcActions>
          {markAllReadLabel && onMarkAllRead ? (
            <NcAction type="button" onClick={onMarkAllRead}>
              {markAllReadLabel}
            </NcAction>
          ) : null}
          {clearLabel && onClear ? (
            <NcAction type="button" onClick={onClear}>
              {clearLabel}
            </NcAction>
          ) : null}
        </NcActions>
      </NcHeader>
      {notifications.length === 0 ? (
        <NcEmpty>{emptyMessage}</NcEmpty>
      ) : (
        <NcList style={{ maxHeight }}>
          {notifications.map((n: NotificationItem) => (
            <NcItem key={n.id} $unread={n.unread} $clickable={!!n.onClick} onClick={n.onClick}>
              {n.unread ? <NcDot aria-hidden /> : null}
              {n.icon ? <NcItemIcon aria-hidden>{n.icon}</NcItemIcon> : null}
              <NcItemBody>
                <NcItemTitle>{n.title}</NcItemTitle>
                {n.description ? <NcItemDescription>{n.description}</NcItemDescription> : null}
              </NcItemBody>
              {n.time ? <NcItemTime>{n.time}</NcItemTime> : null}
            </NcItem>
          ))}
        </NcList>
      )}
    </NcPanel>
  )

  return (
    <span className={className} style={{ ...tokenVars(tokens), ...style }}>
      <MaskedPopover content={panel} side={side} align={align} disabled={disabled}>
        {trigger ?? defaultTrigger}
      </MaskedPopover>
    </span>
  )
}
