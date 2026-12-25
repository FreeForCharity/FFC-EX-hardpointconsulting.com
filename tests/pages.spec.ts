import { test, expect } from '@playwright/test'

const pages = ['', 'about-us/', 'services/', 'contact-us/', 'raymond-kusch-bio/', 'jeff-apple-bio/']

for (const width of [360, 390, 820, 1024, 1366]) {
  for (const page of pages) {
    test(`/${page} fits and loads whole at ${width}px`, async ({ page: tab }) => {
      const problems: string[] = []
      tab.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`))
      tab.on('pageerror', (e) => problems.push(String(e)))
      tab.on('request', (r) => {
        if (!/^(http:\/\/localhost|data:)/.test(r.url())) problems.push(`outside: ${r.url()}`)
      })
      await tab.setViewportSize({ width, height: 900 })
      await tab.goto(`/${page}`)
      for (const image of await tab.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded()
        await expect
          .poll(() => image.evaluate((i: HTMLImageElement) => i.naturalWidth))
          .toBeGreaterThan(0)
      }
      expect(await tab.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width
      )
      const strip = tab.locator('#ffc-strip')
      await strip.scrollIntoViewIfNeeded()
      for (const name of ['Free For Charity', 'Manage this site']) {
        // a trial click fails when anything lies over the link
        await strip.getByRole('link', { name }).click({ trial: true })
      }
      expect(problems).toEqual([])
    })
  }
}

test('the phone menu opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/')
  const link = page.locator('#mobile_menu').getByRole('link', { name: 'About Us' })
  await expect(link).toBeHidden()
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(link).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(link).toBeHidden()
})

test('a made-up address shows our own page', async ({ page }) => {
  const response = await page.goto('/no/such/page/')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.getByRole('link', { name: 'Go to the home page' }).click()
  await expect(page).toHaveURL(/localhost:3000\/$/)
})
