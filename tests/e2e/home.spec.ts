import { expect, test } from '@playwright/test'

test('home page renders the hero and selected work', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toContainText('William')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Meier')
  await expect(page.getByRole('heading', { name: /A few things I have shipped/i })).toBeVisible()
})
