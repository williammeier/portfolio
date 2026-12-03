import { describe, expect, it } from 'vitest'
import { portfolio } from '../app/data/portfolio'

describe('portfolio content', () => {
  it('has the same top-level sections in both locales', () => {
    expect(Object.keys(portfolio.pt)).toEqual(Object.keys(portfolio.en))
  })

  it('has the same amount of structured content in both locales', () => {
    expect(portfolio.pt.nav).toHaveLength(portfolio.en.nav.length)
    expect(portfolio.pt.experience.items).toHaveLength(portfolio.en.experience.items.length)
    expect(portfolio.pt.work.projects).toHaveLength(portfolio.en.work.projects.length)
    expect(portfolio.pt.stack.groups).toHaveLength(portfolio.en.stack.groups.length)
    expect(portfolio.pt.contact.links).toHaveLength(portfolio.en.contact.links.length)
  })
})
