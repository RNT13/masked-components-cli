import { describe, expect, it } from 'vitest'
import {
  isEmail,
  isURL,
  isPhone,
  isStrongPassword,
  isRequired
} from '../../templates/masked-utils/validators'
import {
  deepMerge,
  groupBy,
  pick,
  omit,
  uniqueBy,
  clamp,
  safeParseJSON,
  generateId,
  formatBytes
} from '../../templates/masked-utils/data'

describe('validators', () => {
  it('isEmail', () => {
    expect(isEmail('a@b.com')).toBe(true)
    expect(isEmail('a@b')).toBe(false)
    expect(isEmail('nope')).toBe(false)
  })

  it('isURL', () => {
    expect(isURL('https://site.com/path')).toBe(true)
    expect(isURL('site.com')).toBe(true)
    expect(isURL('nope')).toBe(false)
  })

  it('isPhone', () => {
    expect(isPhone('+55 (11) 98765-4321')).toBe(true)
    expect(isPhone('123')).toBe(false)
  })

  it('isStrongPassword', () => {
    expect(isStrongPassword('Abcdef1!')).toBe(true)
    expect(isStrongPassword('abcdefgh')).toBe(false)
    expect(isStrongPassword('Ab1!')).toBe(false)
  })

  it('isRequired', () => {
    expect(isRequired('x')).toBe(true)
    expect(isRequired('  ')).toBe(false)
    expect(isRequired([])).toBe(false)
    expect(isRequired(null)).toBe(false)
    expect(isRequired(0)).toBe(true)
  })
})

describe('data', () => {
  it('deepMerge mescla aninhados e sobrescreve folhas', () => {
    const base = { a: 1, nested: { x: 1, y: 2 } }
    expect(deepMerge(base, { nested: { y: 9 } })).toEqual({ a: 1, nested: { x: 1, y: 9 } })
  })

  it('groupBy / pick / omit / uniqueBy', () => {
    const list = [
      { t: 'a', v: 1 },
      { t: 'b', v: 2 },
      { t: 'a', v: 3 }
    ]
    expect(groupBy(list, (i) => i.t).a).toHaveLength(2)
    expect(pick(list[0], ['t'])).toEqual({ t: 'a' })
    expect(omit(list[0], ['v'])).toEqual({ t: 'a' })
    expect(uniqueBy(list, (i) => i.t)).toHaveLength(2)
  })

  it('clamp / safeParseJSON / generateId / formatBytes', () => {
    expect(clamp(15, 0, 10)).toBe(10)
    expect(safeParseJSON('{"a":1}', {})).toEqual({ a: 1 })
    expect(safeParseJSON('invalid', { ok: true })).toEqual({ ok: true })
    expect(generateId()).not.toBe(generateId())
    expect(formatBytes(0)).toBe('0 B')
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(1048576)).toBe('1.0 MB')
  })
})
