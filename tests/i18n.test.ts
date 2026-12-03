import { describe, expect, it } from 'vitest'
import en from '../i18n/locales/en.json'
import pt from '../i18n/locales/pt.json'

function flattenKeys(value: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(value)
    .flatMap(([key, child]) => {
      const path = prefix ? `${prefix}.${key}` : key
      return child && typeof child === 'object' && !Array.isArray(child)
        ? flattenKeys(child as Record<string, unknown>, path)
        : [path]
    })
    .sort()
}

describe('i18n locales', () => {
  it('has the same keys in English and Portuguese', () => {
    expect(flattenKeys(pt)).toEqual(flattenKeys(en))
  })
})
