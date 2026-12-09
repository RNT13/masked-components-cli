'use client'

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent
} from 'react'
import { useControllable } from '@/hooks/masked-hooks/useControllable'
import { useClickOutside } from '@/hooks/masked-primitives/useClickOutside'
import { useEscapeKey } from '@/hooks/masked-primitives/useEscapeKey'
import { useMaskedConfig } from '@/components/ui/MaskedConfigProvider'
import { useMaskedTheme } from '@/styles/MaskedThemes/useMaskedTheme'
import { filterCommands, moveActive } from '@/utils/masked-utils/commandScore'
import { resolveComboboxTokens } from './comboboxTokens'
import type { ComboboxOption, MaskedComboboxProps } from './MaskedCombobox.types'
import {
  ComboboxCheck,
  ComboboxChevron,
  ComboboxClear,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxListbox,
  ComboboxOption as OptionRow,
  ComboboxOptionIcon,
  ComboboxOptionText,
  ComboboxRoot,
  ComboboxSrOnly
} from './MaskedCombobox.styles'

export function MaskedCombobox({
  options,
  value,
  defaultValue,
  onChange,
  placeholder,
  label,
  emptyMessage,
  clearable = false,
  name,
  size = 'md',
  disabled = false,
  colorTheme,
  tokens,
  className,
  style
}: MaskedComboboxProps) {
  const { locale = 'pt-BR' } = useMaskedConfig()
  const isPt = locale.toLowerCase().startsWith('pt')
  const theme = useMaskedTheme()
  const listboxId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  /* value vai direto: undefined = não-controlado (defaultValue manda);  
     null explícito = controlado vazio */
  const [selectedValue, setSelectedValue] = useControllable<string | null>({
    value: value === undefined ? undefined : value,
    defaultValue: defaultValue ?? null,
    onChange: (v: string | null) => onChange?.(v ?? '')
  })
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [highlighted, setHighlighted] = useState(-1)

  const selected = useMemo(
    () => options.find((o) => o.value === selectedValue) ?? null,
    [options, selectedValue]
  )

  const items = useMemo(
    () =>
      options.map((o) => ({
        id: o.value,
        label: o.label,
        keywords: o.keywords,
        description: o.description,
        disabled: o.disabled
      })),
    [options]
  )

  const filtered = useMemo(() => filterCommands(items, query), [items, query])

  /* defaultEmpty: texto da região viva (sempre o padrão do dict).  
     emptyText: texto visível na lista (respeita emptyMessage). */
  const defaultEmpty = isPt ? 'Nenhum resultado' : 'No results'
  const emptyText = emptyMessage ?? defaultEmpty
  const countText = (n: number) =>
    isPt ? (n === 1 ? '1 resultado' : `${n} resultados`) : n === 1 ? '1 result' : `${n} results`

  const openList = useCallback(() => {
    if (disabled) return
    setOpen(true)
    setHighlighted(0)
  }, [disabled])

  const closeList = useCallback(() => {
    setOpen(false)
    setQuery('')
    setHighlighted(-1)
  }, [])

  const select = useCallback(
    (option: ComboboxOption) => {
      if (option.disabled) return
      setSelectedValue(option.value)
      setQuery(option.label)
      setOpen(false)
      setHighlighted(-1)
      inputRef.current?.focus()
    },
    [setSelectedValue]
  )

  /* assinatura real: (refs, active, handler) */
  useClickOutside(rootRef, open, closeList)

  /* assinatura real: (active, handler) */
  useEscapeKey(open, closeList)

  useEffect(() => {
    if (!open || highlighted < 0) return
    document
      .getElementById(`${listboxId}-opt-${highlighted}`)
      ?.scrollIntoView?.({ block: 'nearest' })
  }, [highlighted, open, listboxId])

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
    if (!open) openList()
    setHighlighted(0)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!open) return openList()
      setHighlighted((h) => moveActive(filtered, h, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (open) setHighlighted((h) => moveActive(filtered, h, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const item = filtered[highlighted]
      if (open && item) {
        const original = options.find((o) => o.value === item.id)
        if (original) select(original)
      }
    } else if (e.key === 'Tab') {
      if (open) closeList()
    }
  }

  const handleClear = () => {
    setSelectedValue(null)
    setQuery('')
    inputRef.current?.focus()
  }

  const tokenStyle = resolveComboboxTokens({ colorTheme, tokens }, theme)

  return (
    <ComboboxRoot className={className} style={{ ...tokenStyle, ...style }} ref={rootRef}>
      <ComboboxControl $size={size} $disabled={disabled} $open={open}>
        <ComboboxInput
          ref={inputRef}
          $size={size}
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={highlighted >= 0 ? `${listboxId}-opt-${highlighted}` : undefined}
          aria-label={label ?? (isPt ? 'Buscar' : 'Search')}
          disabled={disabled}
          placeholder={placeholder ?? (isPt ? 'Buscar…' : 'Search…')}
          value={open ? query : (selected?.label ?? query)}
          onChange={handleInputChange}
          onFocus={openList}
          onKeyDown={handleKeyDown}
        />
        {clearable && selected && !disabled ? (
          <ComboboxClear
            type="button"
            aria-label={isPt ? 'Limpar seleção' : 'Clear selection'}
            onClick={handleClear}
          >
            ×
          </ComboboxClear>
        ) : null}
        <ComboboxChevron $open={open} aria-hidden>
          ▾
        </ComboboxChevron>
      </ComboboxControl>
      {name ? <input type="hidden" name={name} value={selected?.value ?? ''} /> : null}
      {open ? (
        <ComboboxListbox role="listbox" id={listboxId}>
          {filtered.length === 0 ? (
            <ComboboxEmpty>{emptyText}</ComboboxEmpty>
          ) : (
            filtered.map((item, i) => {
              const original = options.find((o) => o.value === item.id)
              if (!original) return null
              const isSelected = selected?.value === item.id
              return (
                <OptionRow
                  key={item.id}
                  id={`${listboxId}-opt-${i}`}
                  role="option"
                  data-mc-item
                  aria-selected={isSelected}
                  aria-disabled={item.disabled || undefined}
                  $size={size}
                  $highlighted={i === highlighted}
                  $selected={isSelected}
                  $disabled={!!item.disabled}
                  onMouseEnter={() => setHighlighted(i)}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    select(original)
                  }}
                >
                  {original.icon ? (
                    <ComboboxOptionIcon aria-hidden>{original.icon}</ComboboxOptionIcon>
                  ) : null}
                  <ComboboxOptionText>{item.label}</ComboboxOptionText>
                  {isSelected ? <ComboboxCheck aria-hidden>✓</ComboboxCheck> : null}
                </OptionRow>
              )
            })
          )}
        </ComboboxListbox>
      ) : null}
      <ComboboxSrOnly role="status" aria-live="polite" aria-atomic="true">
        {open ? (filtered.length === 0 ? defaultEmpty : countText(filtered.length)) : ''}
      </ComboboxSrOnly>
    </ComboboxRoot>
  )
}
