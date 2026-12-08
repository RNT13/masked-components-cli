'use client'

import { useMemo } from 'react'
import { MaskedAvatar } from '../MaskedAvatar/MaskedAvatar'
import { MaskedDropdownMenu } from '../MaskedDropdownMenu/MaskedDropdownMenu'
import type { MenuEntry } from '../MaskedDropdownMenu/MaskedDropdownMenu.types'
import type { MaskedUserMenuProps } from './MaskedUserMenu.types'
import {
  UserMenuChevron,
  UserMenuHeader,
  UserMenuHeaderEmail,
  UserMenuHeaderName,
  UserMenuHeaderText,
  UserMenuName,
  UserMenuTriggerContent
} from './MaskedUserMenu.styles'

/**
 * Menu de usuário para headers/shells de app.  
 *
 * Composição pura: MaskedAvatar como gatilho do MaskedDropdownMenu, com  
 * cabeçalho (avatar + nome + e-mail) injetado como primeiro item disabled.  
 * Herda toda a navegação por teclado, click-outside e Escape do menu.  
 *
 * @example  
 * <MaskedUserMenu  
 *   name="Ana Souza"  
 *   email="ana@empresa.com"  
 *   src="/ana.jpg"  
 *   items={[  
 *     { id: 'profile', label: 'Meu perfil', onSelect: goProfile },  
 *     { id: 'settings', label: 'Configurações', onSelect: goSettings },  
 *     { type: 'separator' },  
 *     { id: 'logout', label: 'Sair', danger: true, onSelect: logout }  
 *   ]}  
 * />  
 */
export function MaskedUserMenu({
  name,
  email,
  src,
  status,
  items,
  showName = false,
  open,
  defaultOpen,
  onOpenChange,
  placement = 'bottom-end',
  label,
  disabled = false,
  avatarSize = 'sm',
  colorTheme,
  className,
  style
}: MaskedUserMenuProps) {
  const entries = useMemo<MenuEntry[]>(
    () => [
      {
        id: '__user-header__',
        disabled: true,
        label: (
          <UserMenuHeader>
            <MaskedAvatar name={name} src={src} status={status} size="sm" colorTheme={colorTheme} />
            <UserMenuHeaderText>
              <UserMenuHeaderName>{name}</UserMenuHeaderName>
              {email ? <UserMenuHeaderEmail>{email}</UserMenuHeaderEmail> : null}
            </UserMenuHeaderText>
          </UserMenuHeader>
        )
      },
      { type: 'separator' },
      ...items
    ],
    [name, email, src, status, colorTheme, items]
  )

  return (
    <MaskedDropdownMenu
      mode="dropdown"
      trigger={
        <UserMenuTriggerContent>
          <MaskedAvatar
            name={name}
            src={src}
            status={status}
            size={avatarSize}
            colorTheme={colorTheme}
          />
          {showName ? <UserMenuName>{name}</UserMenuName> : null}
          <UserMenuChevron aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </UserMenuChevron>
        </UserMenuTriggerContent>
      }
      items={entries}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      placement={placement}
      label={label ?? `Menu de ${name}`}
      disabled={disabled}
      colorTheme={colorTheme}
      className={className}
      style={style}
    />
  )
}
