export interface MaskedTypewriterProps {
  /** Texto (ou textos) a digitar. Com array, cicla entre eles. */
  text: string | string[]
  /** ms por caractere digitado. Default: 45 */
  speed?: number
  /** ms apagando por caractere (só com múltiplos textos). Default: speed/2 */
  deleteSpeed?: number
  /** Pausa em ms com o texto completo antes de apagar/reiniciar. Default: 1600 */
  pause?: number
  /** Mostra o cursor piscante. Default: true */
  cursor?: boolean
  /** Caractere do cursor. Default: '|' */
  cursorChar?: string
  /** Repete o ciclo (com array, sempre cicla). Default: true */
  loop?: boolean
  /** Inicia sem esperar entrar em view. Default: false */
  startOnMount?: boolean
  className?: string
}
