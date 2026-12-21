import { expect, test } from '@playwright/test'

test('home page renders the portfolio hero and case studies', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle('Idan Sagi — Portfolio')
  await expect(page.getByRole('heading', { name: /ship hard systems/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Snappy' })).toBeVisible()
  await expect(page.getByRole('link', { name: /get in touch/i })).toBeVisible()
})

test('mobile menu opens and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  await page.getByRole('button', { name: /open menu/i }).click()
  await expect(page.getByRole('link', { name: 'case files', exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'contact', exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)
})
