import type { CSSProperties, ReactNode } from 'react'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'
import type { MenuEntry } from '../MaskedDropdownMenu/MaskedDropdownMenu.types'

export interface MaskedUserMenuProps {
  /** Nome do usuário — usado no avatar (iniciais) e no cabeçalho do menu. */
  name: string
  /** E-mail ou linha secundária exibida sob o nome no cabeçalho. */
  email?: string
  /** Foto do avatar (repassada ao MaskedAvatar). */
  src?: string
  /** Presença exibida no avatar (repassada ao MaskedAvatar). */
  status?: 'online' | 'away' | 'busy' | 'offline'
  /** Itens do menu (mesmo shape do MaskedDropdownMenu, com onSelect por item). */
  items: MenuEntry[]
  /** Mostra o nome ao lado do avatar no gatilho. Default false (só avatar). */
  showName?: boolean
  /** Aberto (controlado). */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Lado do gatilho onde o menu ancora. Default 'bottom-end'. */
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
  /** Rótulo acessível do menu. Default: "Menu de {name}". */
  label?: string
  disabled?: boolean
  /** Tamanho do avatar no gatilho (repassado ao MaskedAvatar). */
  avatarSize?: 'sm' | 'md' | 'lg'
  colorTheme?: ColorThemeName
  className?: string
  style?: CSSProperties
}
