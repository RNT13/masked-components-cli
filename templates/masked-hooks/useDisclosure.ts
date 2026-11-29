import { useCallback, useState } from 'react'

export interface UseDisclosureReturn {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
  setIsOpen: (next: boolean) => void
}

/**
 * useDisclosure — estado aberto/fechado com API nomeada.  
 * Base para Popover, Collapsible, AlertDialog e menus customizados.  
 *
 * const { isOpen, open, close } = useDisclosure()  
 */
export function useDisclosure(initial = false): UseDisclosureReturn {
  const [isOpen, setIsOpen] = useState(initial)
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((current) => !current), [])
  return { isOpen, open, close, toggle, setIsOpen }
}
