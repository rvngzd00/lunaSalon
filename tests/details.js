import { chromium } from 'playwright'
import sharp from 'sharp'
import assert from 'node:assert/strict'
const browser = await chromium.launch()
const page = await browser.newPage({
  baseURL: 'http://localhost:4174',
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  reducedMotion: 'reduce',
})
// Derive section crops from the full page at scroll origin so the sticky header
// stays outside long mobile sections. Leave the actual site styles intact.
async function capture(selector, name) {
  await page.waitForTimeout(500) // Allow the native tap highlight to fade.
  await page.evaluate(async () => {
    window.scrollTo(0, 0)
    await document.fonts.ready
    await Promise.all([...document.images].map((img) => img.decode()))
  })
  const box = await page.locator(selector).boundingBox()
  const shot = await page.screenshot({ fullPage: true })
  await sharp(shot)
    .extract({ left: 0, top: Math.floor(box.y), width: 390, height: Math.ceil(box.height) })
    .toFile('qa/screenshots/states/' + name + '.png')
}
try {
  await page.goto('/ru/services/waxing')
  for (const [key, value] of [
    ['Home', 0],
    ['End', 100],
  ]) {
    const slider = page.getByRole('slider')
    await slider.press(key)
    assert.equal(await slider.inputValue(), String(value))
    await capture('.compare', 'compare-mobile-' + value)
  }
  await page.goto('/en/services/laser')
  await page.getByTestId('zone-underarms').tap()
  await page.getByTestId('zone-lower-legs').tap()
  await capture('#areas', 'mobile-map')
  await page.getByTestId('layer-sebaceous').tap()
  await capture('#lab', 'mobile-lab')
  await page.locator('#story .switch button').nth(1).tap()
  await capture('#story', 'mobile-laser')
  await page.locator('#areas .button').tap()
  await page.locator('textarea').waitFor()
  await capture('main', 'mobile-draft')
  await page.goto('/ru/services/meder')
  await page.getByTestId('hot-eye').tap()
  await capture('#face', 'mobile-face')
  await page.locator('.topicbuttons button').last().tap()
  await capture('#care', 'mobile-care')
  await page.goto('/lv/services/classic-massage')
  await page.getByTestId('zone-neck').tap()
  await capture('#areas', 'mobile-massage')
} finally {
  await browser.close()
}
