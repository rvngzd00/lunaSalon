import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import fs from 'node:fs'
const snap = async (page, selector, name) => {
  if (test.info().project.name !== 'chromium') return
  await page.waitForTimeout(430)
  await page.locator(selector).screenshot({ path: 'qa/screenshots/states/' + name + '.png' })
}
const pressed = (button, value = true) =>
  expect(button).toHaveAttribute('aria-pressed', String(value))
const center = (el) => el.evaluate((n) => n.scrollIntoView({ block: 'center' }))
test('hero depth, locale and four interests', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('Kopšana')
  await page.waitForTimeout(1300)
  const transform = () =>
    page.evaluate(() =>
      ['.windowlight', '.camera', '.herocopy'].map(
        (s) => new DOMMatrix(getComputedStyle(document.querySelector(s)).transform).m41,
      ),
    )
  await page.mouse.move(1320, 470)
  await expect.poll(async () => (await transform())[0]).toBeGreaterThan(10)
  const [, photo, copy] = await transform()
  expect(photo).toBeLessThan(0)
  expect(copy).toBe(0)
  await snap(page, '.hero', 'hero')
  await page.mouse.move(200, 20)
  await expect.poll(async () => Math.abs((await transform())[0])).toBeLessThan(0.1)
  for (const [i, id] of ['laser', 'waxing', 'classic-massage', 'meder'].entries()) {
    await page.locator('.transport button').last().click()
    await expect(page.locator('.reel a')).toHaveAttribute('href', '/lv/services/' + id)
    await pressed(page.locator('.thumbs button').nth((i + 1) % 4))
  }
  await page.locator('.thumbs button').nth(2).click()
  await expect(page.locator('.heroimage.current img')).toHaveAttribute('src', '/luna/wax.webp')
  await page.locator('.transport button').first().click()
  await expect(page.locator('.heroimage.current img')).toHaveAttribute(
    'src',
    '/luna/precision.webp',
  )
  await page.locator('.herocopy a').click()
  const media = new Set()
  for (const [i, target] of ['laser', 'hydration', 'sensitive', 'classic-massage'].entries()) {
    const choice = page.locator('.discovertabs button').nth(i)
    await choice.press('Enter')
    await pressed(choice)
    await expect(page.locator('.discoveryimage a').first()).toHaveAttribute(
      'href',
      '/lv/services/' + target,
    )
    media.add(await page.locator('.discoveryimage img').getAttribute('src'))
    await snap(page, '#discover', 'discovery-' + target)
  }
  expect(media.size).toBe(4)
  await page.locator('.top [lang=en]').click()
  await pressed(page.locator('.discovertabs button').last())
  await expect(page).toHaveURL(/en#discover$/)
  await page.locator('.discoveryimage a').last().click()
  await expect(page.locator('h1')).toHaveText('Trigger point massage')
})
test('real path and list agree, draft follows locale and excludes invalid areas', async ({
  page,
  browserName,
  context,
}) => {
  await page.goto('/lv/services/laser')
  const id = (x) => page.getByTestId(x)
  await id('zone-underarms').click()
  await expect(id('path-underarms')).toHaveClass(/selected/)
  await id('path-bikini').click()
  await pressed(id('zone-bikini'))
  await id('zone-full-legs').click()
  await snap(page, '#areas', 'map-front')
  await page.locator('.mapstage button').nth(1).click()
  await id('zone-lower-legs').click()
  await pressed(id('zone-full-legs'), false)
  await expect(page.locator('.summary')).toContainText('Paduses')
  await snap(page, '#areas', 'map-back')
  await expect(page.locator('.mapvisual .lens')).toHaveAttribute('style', /1.25/)
  await page.locator('.mapstage button').last().click()
  await expect(page.locator('.mapvisual .lens')).toHaveAttribute('style', /1.85/)
  await page.locator('#areas .button').click()
  await expect(page.locator('select')).toHaveValue('laser')
  await page.locator('.top [lang=en]').click()
  await expect(page.locator('textarea')).toHaveValue(/Underarms.*Bikini area.*Lower legs/)
  await snap(page, 'main', 'draft')
  let requests = []
  page.on('request', (r) => requests.push(r.url()))
  if (browserName === 'chromium')
    await context.grantPermissions(['clipboard-write', 'clipboard-read'])
  else
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.locator('main button').click()
  if (browserName === 'chromium') {
    await expect(page.locator('main [aria-live]')).toContainText('Request copied')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      await page.locator('textarea').inputValue(),
    )
  } else await expect(page.locator('main [aria-live]')).toContainText('manually')
  expect(requests).toEqual([])
  await page.locator('select').selectOption('waxing')
  await expect(page.locator('fieldset')).toHaveCount(0)
  await expect(page.locator('textarea')).not.toHaveValue(/Underarms/)
  await page.reload()
  await expect(page.locator('select')).toHaveValue('')
})
test('massage preferences remain independent', async ({ page }) => {
  await page.goto('/en/services/trigger-massage')
  await page.getByTestId('path-back').click()
  await page.getByTestId('zone-neck').click()
  await page.locator('.massagechoice button').first().click()
  await pressed(page.getByTestId('zone-back'))
  await snap(page, '#areas', 'massage')
  await page.locator('#areas .button').click()
  await expect(page.locator('select')).toHaveValue('classic-massage')
  await expect(page.locator('textarea')).toHaveValue(/Back.*Neck/)
})
test('five face details, reset focus and five care topics', async ({ page }) => {
  await page.goto('/en/services/meder')
  for (const [i, [region, id]] of Object.entries({
    forehead: 'hydration',
    cheek: 'sensitive',
    nose: 'oil-balance',
    chin: 'lipo-oval',
    eye: 'facial-relaxation',
  }).entries()) {
    const point = page.getByTestId('hot-' + region)
    await point.press('Enter')
    await expect(page.locator('.detail img')).toHaveAttribute(
      'src',
      '/luna/concept-' + region + '.webp',
    )
    await expect(page.locator('.detail a')).toHaveAttribute('href', '/en/services/' + id)
    await snap(page, '#face', 'face-' + region)
    if (i === 0) await page.locator('#face .controls button').click()
    else await page.keyboard.press('Escape')
    await expect(point).toBeFocused()
    await expect(page.locator('.detail')).toHaveCount(0)
    await page.locator('.topicbuttons button').nth(i).click()
    await expect(page.locator('.still img').last()).toHaveAttribute(
      'src',
      '/luna/concept-' + region + '.webp',
    )
    await snap(page, '#care', 'care-' + region)
    await page.locator('.topicdetail .button').click()
    await expect(page.locator('select')).toHaveValue(id)
    await page.goBack()
  }
})
test('divider extremes, pointer capture and native keys', async ({ page }) => {
  await page.goto('/en/services/waxing')
  const stage = page.getByTestId('comparison'),
    slider = page.getByRole('slider')
  await center(stage)
  const { x, y, width, height } = await stage.boundingBox()
  await snap(page, '.compare', 'compare-50')
  await page.mouse.move(x + width / 2, y + height / 2)
  await page.mouse.down()
  await page.mouse.move(x + width * 0.21, y + height / 2, { steps: 5 })
  await page.mouse.up()
  await expect(slider).toHaveValue('21')
  for (const [key, value] of [
    ['Home', '0'],
    ['ArrowRight', '1'],
    ['End', '100'],
  ]) {
    await slider.press(key)
    await expect(slider).toHaveValue(value)
    await snap(page, '.compare', 'compare-' + value)
  }
})
test('lab selection and finite pulse playback', async ({ page }) => {
  await page.goto('/en/experience')
  await page.locator('#lab').waitFor()
  await center(page.locator('#lab'))
  await page
    .locator('.svgdiagram #epidermis path')
    .first()
    .click({ position: { x: 80, y: 18 } })
  await pressed(page.getByTestId('layer-epidermis'))
  for (const id of ['epidermis', 'dermis', 'subcutis', 'follicle', 'sebaceous']) {
    const b = page.getByTestId('layer-' + id)
    if (id !== 'epidermis') await b.click()
    await expect(page.locator('#' + id)).toHaveClass('layer-active')
    await expect(page.locator('.layer-muted')).toHaveCount(4)
    await snap(page, '#lab', 'lab-' + id)
  }
  await page.locator('.layerbuttons button').last().click()
  await expect(page.locator('.layer-muted')).toHaveCount(0)
  const stage = page.locator('#story')
  await center(stage)
  for (let i = 0; i < 4; i++) {
    await stage.locator('.switch button').nth(i).click()
    await snap(page, '#story', 'laser-' + i)
  }
  await stage.locator('.follicle').click()
  const play = page.getByTestId('play')
  await play.click()
  await expect(stage.locator('[aria-live]')).toContainText('pigment')
  await play.click()
  const frozen = await stage.locator('.pulse').evaluate((el) => el.style.opacity)
  await page.waitForTimeout(700)
  expect(await stage.locator('.pulse').evaluate((el) => el.style.opacity)).toBe(frozen)
  await page.getByTestId('replay').click()
  await expect(stage.locator('[aria-live]')).toContainText('grows')
  await expect(play).toHaveText('Play', { timeout: 10000 })
  await expect(stage.locator('[aria-live]')).toContainText('Suitability')
})
test('journey both directions and keys', async ({ page }) => {
  await page.goto('/en')
  const steps = page.locator('.steps button')
  await page.locator('.steps').waitFor()
  await page.evaluate(() => document.fonts.ready)
  for (const i of [0, 1, 2, 3, 4]) {
    await steps
      .nth(i)
      .evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - innerHeight * 0.55))
    await expect(steps.nth(i)).toHaveAttribute('aria-current', 'step')
  }
  for (const i of [3, 2, 1, 0]) {
    await steps
      .nth(i)
      .evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - innerHeight * 0.55))
    await expect(steps.nth(i)).toHaveAttribute('aria-current', 'step')
  }
})
test('deep links, disabled entries, real contacts and metadata', async ({ page }) => {
  for (const locale of ['lv', 'en', 'ru']) {
    await page.goto('/' + locale + '/services')
    await expect(page.locator('.serviceindex article')).toHaveCount(4)
    await expect(page.locator('html')).toHaveAttribute('lang', locale)
    await expect(page.locator('footer .contacts a').first()).toHaveAttribute(
      'href',
      'tel:+37129263634',
    )
    await expect(page.locator('footer .contacts a').nth(1)).toHaveAttribute(
      'href',
      'https://www.instagram.com/luna.studio.riga/',
    )
    for (const slug of ['brows', 'lashes', 'unknown']) {
      const r = await page.goto('/' + locale + '/services/' + slug)
      expect(r.status()).toBe(404)
      await expect(page.locator('main .eyebrow')).toHaveText('404')
    }
  }
  await page.goto('/en/experience#comparison')
  await expect(page.locator('#comparison')).toBeInViewport()
  await page.goto('/en/prices')
  await page.locator('.pricerow').first().click()
  await expect(page.locator('select')).toHaveValue('laser')
})
test('reduced motion, data fallbacks and no WebGL', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null
  })
  await page.route('**/concept-cheek.webp', (r) => r.abort())
  await page.goto('/en')
  await page.mouse.move(1100, 300)
  await expect(page.locator('.windowlight')).toHaveCSS('transform', 'none')
  await page.getByTestId('hot-cheek').click()
  await expect(page.locator('.detail img')).toHaveAttribute('src', '/luna/detail-cheek.webp')
  await page.goto('/en/experience')
  await page.getByTestId('layer-dermis').click()
  await expect(page.getByTestId('play')).toHaveCount(0)
  await page.locator('#story .switch button').nth(1).click()
  await expect(page.locator('.pulse')).toHaveCSS('opacity', '1')
})
test.describe('touch', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })
  test('menu, journey, map and face', async ({ page }) => {
    await page.goto('/en')
    const menu = page.getByTestId('menu')
    await menu.focus()
    await menu.press('Enter')
    await expect(page.locator('dialog')).toBeVisible()
    await snap(page, 'dialog', 'menu')
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    for (const [i, name] of [
      'discover',
      'consult',
      'prepare',
      'treatment',
      'aftercare',
    ].entries()) {
      await page.locator('.steps button').nth(i).tap()
      await expect(page.locator('.journeyvisual img')).toHaveAttribute(
        'src',
        '/luna/' +
          ['concept-eye', 'consult', 'concept-linen', 'precision-mobile', 'texture'][i] +
          '.webp',
      )
      await snap(page, '.journey', 'journey-' + name)
    }
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 })
      await page.getByTestId('path-bikini').tap()
      await pressed(page.getByTestId('zone-bikini'))
      await page.getByTestId('zone-bikini').tap()
      await page.getByTestId('hot-nose').tap()
      await expect(page.locator('.detail h3')).toHaveText('Nose')
    }
  })
  test('touch drag', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'CDP touch events')
    await page.goto('/en')
    const touchSession = await page.context().newCDPSession(page)
    for (const [type, x] of [
      ['touchStart', 320],
      ['touchMove', 90],
      ['touchEnd', null],
    ]) {
      await touchSession.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: x ? [{ x, y: 260 }] : [],
      })
    }
    await expect(page.locator('.caption')).toHaveAttribute('href', '/en/services/laser')
    await page.locator('.caption').tap()
    await expect(page.getByTestId('zone-underarms')).toBeAttached()
    await page.goto('/en/services/waxing')
    const stage = page.getByTestId('comparison')
    await center(stage)
    const { x, y, width, height } = await stage.boundingBox()
    const cdp = await page.context().newCDPSession(page)
    for (const [type, p] of [
      ['touchStart', 0.5],
      ['touchMove', 0.34],
      ['touchMove', 0.15],
      ['touchEnd', 0],
    ])
      await cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: p ? [{ x: x + p * width, y: y + height / 2 }] : [],
      })
    await expect(page.getByRole('slider')).toHaveValue('15')
  })
})
test('axe checks', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Shared accessibility audit')
  const audit = {}
  for (const route of [
    '',
    '/services',
    '/experience',
    '/services/meder',
    '/services/laser',
    '/services/trigger-massage',
    '/services/waxing',
    '/consultation',
    '/prices',
    '/privacy',
    '/studio',
    '/contact',
  ]) {
    await page.goto('/lv' + route)
    await page.locator('h1').waitFor()
    if (!route) await page.waitForTimeout(1300)
    const { violations, passes } = await new AxeBuilder({ page }).analyze()
    audit[route || '/'] = { passes: passes.length, violations }
  }
  fs.writeFileSync('qa/axe.json', JSON.stringify(audit, null, 2))
  expect(Object.values(audit).flatMap((d) => d.violations.map((v) => v.id))).toEqual([])
})
test('large text, keyboard navigation and lazy failure recovery', async ({ page, browserName }) => {
  await page.goto('/ru')
  await page.locator('h1').waitFor()
  await page.keyboard.press(
    browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab',
  )
  await expect(page.locator('.skip')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.evaluate(() => (document.documentElement.style.zoom = '2'))
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.locator('.steps button').nth(3).press('Enter')
  await expect(page.locator('.steps button').nth(3)).toHaveAttribute('aria-current', 'step')
  if (browserName === 'chromium') {
    await page.route('**/Lab-*.js', (r) => r.abort())
    await page.goto('/en/services/laser')
    await expect(page.getByText('Epidermis', { exact: false }).first()).toBeVisible()
    await expect(page.locator('.layerbuttons')).toHaveCount(0)
    await expect(page.getByTestId('zone-underarms')).toBeVisible()
  }
})
test.describe('width sweep', () => {
  test.use({ hasTouch: true, reducedMotion: 'reduce' })
  test('area, facial detail, consultation, locale and drag at every width', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'CDP touch events')
    test.setTimeout(120000)
    const cdp = await page.context().newCDPSession(page)
    const results = []
    for (const width of [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
      const touch = width <= 768
      const activate = (el) => (touch ? el.tap() : el.click())
      await page.setViewportSize({ width, height: touch ? 844 : 900 })
      await page.goto('/lv')
      await activate(page.locator('.top [lang=ru]'))
      await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
      await activate(page.getByTestId('hot-cheek'))
      await expect(page.locator('.detail h3')).toHaveText('Щека')
      await page.locator('#face .controls button').press('Enter')
      await expect(page.getByTestId('hot-cheek')).toBeFocused()
      await activate(page.getByTestId('path-bikini'))
      await pressed(page.getByTestId('zone-bikini'))
      await activate(page.locator('#areas .button'))
      await expect(page.locator('textarea')).toHaveValue(/Зона бикини/)
      await page.goto('/ru/services/waxing')
      const stage = page.getByTestId('comparison')
      await center(stage)
      const { x, y, width: w, height: h } = await stage.boundingBox()
      if (touch) {
        for (const [type, p] of [
          ['touchStart', 0.5],
          ['touchMove', 0.6],
          ['touchMove', 0.8],
          ['touchEnd', 0],
        ])
          await cdp.send('Input.dispatchTouchEvent', {
            type,
            touchPoints: p ? [{ x: x + w * p, y: y + h / 2 }] : [],
          })
      } else {
        await page.mouse.move(x + w / 2, y + h / 2)
        await page.mouse.down()
        await page.mouse.move(x + w * 0.8, y + h / 2, { steps: 4 })
        await page.mouse.up()
      }
      const slider = page.getByRole('slider')
      await expect(slider).toHaveValue('80')
      if (width === 390)
        for (const [key, val] of [
          ['Home', 0],
          ['End', 100],
        ]) {
          await slider.press(key)
          await snap(page, '.compare', 'compare-mobile-' + val)
        }
      results.push({ width, touch, passed: true })
    }
    fs.writeFileSync('qa/interaction-widths.json', JSON.stringify(results, null, 2))
  })
})

test('contact destinations and FAQ disclosure', async ({ page, context }) => {
  await page.goto('/lv')
  const item = page.locator('details').first()
  await item.locator('summary').click()
  await expect(item.locator('p')).toBeVisible()
  await item.locator('summary').press('Enter')
  await expect(item.locator('p')).not.toBeVisible()
  // Verify browser targets without sending third-party requests from the private demo.
  for (const [i, host] of [
    [1, 'www.instagram.com'],
    [2, 'www.waze.com'],
  ]) {
    const link = page.locator('footer .contacts a').nth(i)
    const target = await link.getAttribute('href')
    expect(new URL(target).hostname).toBe(host)
    await context.route('https://' + host + '/**', (route) =>
      route.fulfill({ body: '', contentType: 'text/html' }),
    )
    const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()])
    await expect(popup).toHaveURL(target)
    await popup.close()
  }
})
