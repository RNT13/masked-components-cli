import { useCallback, useState } from 'react'  
  
/**  
 * useToggle — booleano com toggle estável.  
 *  
 * const [enabled, toggleEnabled, setEnabled] = useToggle(false)  
 */  
export function useToggle(initial = false): [boolean, () => void, (next: boolean) => void] {  
  const [value, setValue] = useState(initial)  
  const toggle = useCallback(() => setValue((current) => !current), [])  
  return [value, toggle, setValue]  
}  