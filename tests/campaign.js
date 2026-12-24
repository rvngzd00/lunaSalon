import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { expect } from '@playwright/test'
import fs from 'node:fs'
import { services, zonesFor } from '../src/data/model.js'

const browser = await chromium.launch()
const out = 'qa/campaign/'
fs.mkdirSync(out, { recursive: true })
const errors = []
async function check(width, height, label) {
  const mobile = width < 768
  const page = await browser.newPage({
    baseURL: 'http://localhost:4174',
    viewport: { width, height },
    hasTouch: mobile,
    isMobile: mobile,
  })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  const click = (el) => (mobile ? el.tap({ timeout: 4000 }) : el.click({ timeout: 4000 }))
  const shot = async (name) => page.screenshot({ path: out + label + '-' + name + '.png' })
  await page.goto('/lv')
  await page.locator('h1').waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(4250)
  await shot('home')
  for (const [i, name] of ['precision', 'wax', 'release', 'ritual'].entries()) {
    await click(page.locator('.transport button').last())
    await page.waitForTimeout(1100)
    const image = page.locator('.heroimage.current img')
    assert((await image.evaluate((img) => img.currentSrc)).includes(name))
    await image.evaluate((img) => img.decode())
    if (i !== 3) await shot(name)
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const id of ['laser', 'classic-massage']) {
    await page.goto('/lv/services/' + id + '#areas')
    await page.locator('.mapstage').waitFor()
    for (const side of id === 'laser' ? ['front', 'back'] : ['back']) {
      if (side === 'back' && id === 'laser')
        await click(page.locator('.mapstage .switch button').nth(1))
      for (const z of zonesFor(id).filter((z) => z.views.includes(side))) {
        const zone = page.getByTestId('zone-' + z.id)
        const point = page.getByTestId('path-' + z.id)
        const actual = await zone.getAttribute('aria-pressed')
        await click(point)
        await expect(zone).not.toHaveAttribute('aria-pressed', actual)
        await click(zone)
        await expect(zone).toHaveAttribute('aria-pressed', actual)
      }
    }
  }
  for (const lang of ['en', 'lv', 'ru']) {
    await page.goto('/' + lang + '/consultation')
    await page.locator('select').waitFor()
    for (const id of services.map((s) => s.id)) {
      await page.locator('select').selectOption(id)
      assert(
        (await page.locator('textarea').inputValue()).includes(
          services.find((s) => s.id === id).name[lang],
        ),
      )
      for (const zone of zonesFor(id)) {
        const field = page.getByLabel(zone.label[lang], { exact: true })
        await field.check()
        assert((await page.locator('textarea').inputValue()).includes(zone.label[lang]))
      }
    }
    await page.locator('select').selectOption('')
    assert(await page.locator('.booking button').isDisabled())
  }
  await page.close()
  console.log(
    label,
    'all four slides, all available zone markers in both views and 30 localized drafts passed',
  )
}
try {
  await Promise.all([check(1440, 900, 'desktop'), check(390, 844, 'mobile')])
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
