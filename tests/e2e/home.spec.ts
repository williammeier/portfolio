import { expect, test } from '@playwright/test'

test('home page renders the hero', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Building thoughtful')
  await expect(page.getByRole('link', { name: 'GitHub' })).toBeVisible()
})
