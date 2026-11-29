import type { CSSProperties, ReactNode } from 'react'
import type { ColorThemeName } from '@/styles/MaskedThemes/ColorThemes'
import type { ComboboxTokenOverrides } from './comboboxTokens'

export interface ComboboxOption {
  value: string
  label: string
  /** Termos extras para a busca (sinônimos, siglas). */
  keywords?: string[]
  description?: string
  icon?: ReactNode
  disabled?: boolean
}

export interface MaskedComboboxProps {
  options: ComboboxOption[]
  /** Valor selecionado (controlado). */
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Texto do input enquanto nada está selecionado. */
  placeholder?: string
  /** Nome acessível do combobox (default localizado). */
  label?: string
  /** Mensagem quando a busca não retorna opções. */
  emptyMessage?: string
  /** Botão × para limpar a seleção. */
  clearable?: boolean
  /** name do input oculto — participa de <form>/FormData. */
  name?: string
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  colorTheme?: ColorThemeName
  tokens?: ComboboxTokenOverrides
  className?: string
  style?: CSSProperties
}
