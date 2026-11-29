/**
 * data — helpers de objetos, coleções e formato.  
 * Funções puras, sem dependências, SSR-safe.  
 */

/** Merge profundo simples: objetos planos mesclam, o resto sobrescreve. */
export function deepMerge<T extends Record<string, unknown>>(target: T, source: Partial<T>): T {
  const out = { ...target }
  for (const key of Object.keys(source) as (keyof T)[]) {
    const s = source[key]
    const t = target[key]
    out[key] =
      s !== null &&
      t !== null &&
      typeof s === 'object' &&
      typeof t === 'object' &&
      !Array.isArray(s) &&
      !Array.isArray(t)
        ? (deepMerge(t as Record<string, unknown>, s as Record<string, unknown>) as T[keyof T])
        : (s as T[keyof T])
  }
  return out
}

export function groupBy<T>(list: T[], key: (item: T) => string): Record<string, T[]> {
  const out: Record<string, T[]> = {}
  for (const item of list) {
    const k = key(item)
    ;(out[k] ??= []).push(item)
  }
  return out
}

export function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const out = {} as Pick<T, K>
  for (const k of keys) if (k in obj) out[k] = obj[k]
  return out
}

export function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> {
  const out = { ...obj }
  for (const k of keys) delete out[k]
  return out
}

export function uniqueBy<T>(list: T[], key: (item: T) => string | number): T[] {
  const seen = new Set<string | number>()
  return list.filter((item) => {
    const k = key(item)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function safeParseJSON<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

let counter = 0
/** Id único estável por sessão (prefixo + contador + random). Para chaves de React e ids de a11y. */
export function generateId(prefix = 'mc'): string {
  counter += 1
  return `${prefix}-${counter.toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

const BYTES = ['B', 'KB', 'MB', 'GB', 'TB'] as const

/** formatBytes(1536) → "1.5 KB". Usado pelo FileInput e futuros FileList/Dropzone. */
export function formatBytes(bytes: number, decimals = 1): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B'
  if (bytes === 0) return '0 B'
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), BYTES.length - 1)
  const value = bytes / 1024 ** i
  return `${value.toFixed(value >= 10 || i === 0 ? 0 : decimals)} ${BYTES[i]}`
}
