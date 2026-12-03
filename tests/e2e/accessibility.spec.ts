import { expect, test } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const devtoolsTarget = (target: unknown) => String(target).includes('devframes-onboard')

test('home page has no detectable accessibility violations', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })

  const results = await new AxeBuilder({ page }).analyze()

  // Nuxt DevTools injects an unnamed dialog in development only. Ignore that node,
  // but keep the rule active for the site's own dialogs.
  const violations = results.violations.filter((violation) => {
    if (violation.id !== 'aria-dialog-name') return true
    return violation.nodes.some((node) => !node.target.some(devtoolsTarget))
  })

  expect(violations).toEqual([])
})

test('mobile menu dialog is accessible and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(200)

  const trigger = page.getByRole('button', { name: 'Menu' })
  await trigger.click()

  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible()

  await page.keyboard.press('Escape')

  await expect(trigger).toBeFocused()
})
