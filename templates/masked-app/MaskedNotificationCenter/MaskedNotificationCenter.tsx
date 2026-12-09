'use client'

import { useMemo, useState, type CSSProperties } from 'react'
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
  NcItemButton,
  NcItemDescription,
  NcItemIcon,
  NcItemTime,
  NcItemTitle,
  NcList,
  NcPanel,
  NcTrigger
} from './MaskedNotificationCenter.styles'

const DEFAULT_TOKENS: Record<string, string> = {
  '--mc-nc-accent': 'var(--mc-accent, #2563eb)'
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
 * NotificationCenter: sino com badge + painel de notificações.
 * Estado de "lido" é gerenciado internamente — clicar num item marca como
 * lido, "mark all" e "clear" funcionam sem callbacks. `onChange` notifica
 * mudanças para quem quiser persistir.
 *
 * @example
 * <MaskedNotificationCenter
 *   notifications={[{ id: '1', title: 'Deploy concluído', unread: true }]}
 * />
 */
export function MaskedNotificationCenter({
  notifications,
  title = 'Notificações',
  emptyMessage = 'Nenhuma notificação',
  markAllReadLabel = 'Mark all read',
  clearLabel = 'Clear',
  onChange,
  onMarkAllRead,
  onClear,
  maxHeight = '320px',
  trigger,
  badgeMax = 9,
  side = 'bottom',
  align = 'start',
  disabled = false,
  tokens,
  className,
  style
}: MaskedNotificationCenterProps & {
  onMarkAllRead?: () => void
  onClear?: () => void
}) {
  // Estado interno: ids lidos e removidos. A prop é a fonte inicial;
  // interações atualizam localmente e notificam via onChange.
  const [readIds, setReadIds] = useState<Set<string>>(new Set())
  const [removedIds, setRemovedIds] = useState<Set<string>>(new Set())

  const items = useMemo(
    () =>
      notifications
        .filter((n) => !removedIds.has(n.id))
        .map((n) => ({ ...n, unread: n.unread && !readIds.has(n.id) })),
    [notifications, readIds, removedIds]
  )

  const emit = (next: NotificationItem[]) => onChange?.(next)

  const markRead = (item: NotificationItem) => {
    const nextRead = new Set(readIds).add(item.id)
    setReadIds(nextRead)
    item.onClick?.(item)
    emit(items.map((i) => (i.id === item.id ? { ...i, unread: false } : i)))
  }

  const markAllRead = () => {
    setReadIds(new Set(items.map((i) => i.id)))
    emit(items.map((i) => ({ ...i, unread: false })))
  }

  const clearAll = () => {
    setRemovedIds(new Set(items.map((i) => i.id)))
    emit([])
  }

  const handleMarkAllRead = () => {
    markAllRead()
    onMarkAllRead?.()
  }

  const handleClear = () => {
    clearAll()
    onClear?.()
  }

  const unreadCount = items.filter((n) => n.unread).length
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
          {markAllReadLabel ? (
            <NcAction type="button" onClick={handleMarkAllRead}>
              {markAllReadLabel}
            </NcAction>
          ) : null}
          {clearLabel ? (
            <NcAction type="button" onClick={handleClear}>
              {clearLabel}
            </NcAction>
          ) : null}
        </NcActions>
      </NcHeader>
      {items.length === 0 ? (
        <NcEmpty>{emptyMessage}</NcEmpty>
      ) : (
        <NcList style={{ maxHeight }}>
          {items.map((n) => (
            <NcItem key={n.id} $unread={n.unread} data-mc-item>
              {n.unread ? <NcDot aria-hidden /> : null}
              {n.icon ? <NcItemIcon aria-hidden>{n.icon}</NcItemIcon> : null}
              <NcItemButton type="button" onClick={() => markRead(n)}>
                <NcItemBody>
                  <NcItemTitle $unread={n.unread}>{n.title}</NcItemTitle>
                  {n.description ? <NcItemDescription>{n.description}</NcItemDescription> : null}
                </NcItemBody>
                {n.time ? <NcItemTime>{n.time}</NcItemTime> : null}
              </NcItemButton>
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
