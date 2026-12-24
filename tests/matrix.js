import { chromium } from 'playwright'
import fs from 'node:fs'
import sharp from 'sharp'
import { services } from '../src/data/model.js'
import { translate } from '../src/i18n/index.js'
const routes = [
  '',
  'services',
  ...services.map((s) => 'services/' + s.id),
  'experience',
  'studio',
  'prices',
  'contact',
  'privacy',
  'consultation',
  'missing',
]
const widths = [320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920, 2560, 844, 640]
const out = 'qa/screenshots/'
const origin = 'http://localhost:4174'
const browser = await chromium.launch()
const results = [],
  issues = []
const thumb = async (buffer, path) =>
  sharp(buffer)
    .webp({ quality: 82 })
    .toFile(out + path + '.webp')
async function run(lang, touch) {
  const ctx = await browser.newContext({
    hasTouch: touch,
    isMobile: touch,
    reducedMotion: 'reduce',
  })
  const page = await ctx.newPage()
  let path
  const problem = (m) => issues.push({ path, issue: m })
  page.on('pageerror', (e) => problem(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error' && !(path.endsWith('missing') && m.text().includes('404')))
      problem(m.text())
  })
  page.on('requestfailed', (r) => problem(r.url() + ' ' + r.failure().errorText))
  page.on('request', (r) => {
    if (!r.url().startsWith(origin) || r.method() !== 'GET') problem(r.url())
  })
  for (const route of routes) {
    path = '/' + lang + (route ? '/' + route : '')
    const name = lang + '-' + (route.replaceAll('/', '-') || 'home')
    const response = await page.goto(origin + path)
    const status = response.status()
    if (status !== (route === 'missing' ? 404 : 200)) problem(status)
    await page.locator('h1').waitFor()
    if (['experience', 'services/laser'].includes(route)) await page.locator('#story').waitFor()
    await page.evaluate(async () => {
      for (const img of document.images) img.loading = 'eager'
      await Promise.all([...document.images].map((img) => img.decode()))
      await document.fonts.ready
    })
    for (const width of widths.filter((w) => touch === (w <= 768 || w === 844))) {
      const height =
        width === 844
          ? 390
          : width === 640
            ? 450
            : width === 768
              ? 1024
              : width < 768
                ? 844
                : width > 1440
                  ? 1080
                  : 900
      await page.setViewportSize({ width, height })
      const data = await page.evaluate(async () => {
        await document.fonts.ready
        const links = [...document.links].map((a) => a.getAttribute('href'))
        const clipped = [...document.querySelectorAll('h1,h2,h3,p,a,button,summary')]
          .filter((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2)
          .map((el) => el.innerText)
        const boxes = [
          ...document.querySelectorAll('main>section,main>div.wrap,main>.home>section'),
        ].map((el) => {
          const b = el.getBoundingClientRect()
          return [Math.floor(b.y + scrollY), Math.ceil(b.height)]
        })
        return {
          boxes,
          clipped,
          links,
          lang: document.documentElement.lang,
          overflow: document.documentElement.scrollWidth - innerWidth,
          robots: document.querySelector('meta[name=robots]').content,
          title: document.title,
          body: document.body.innerText,
        }
      })
      const { body, links, boxes, ...stats } = data
      const t = translate(lang)
      if (
        stats.overflow ||
        stats.clipped.length ||
        stats.lang !== lang ||
        stats.robots !== 'noindex,nofollow' ||
        !stats.title.includes('LUNA') ||
        /€|\bEUR\b|\b(?:service|face|cta|lab|discovery|booking)\.[\w.]+/.test(body) ||
        ['brows', 'lashes'].some((id) => body.includes(t('service.' + id + '.name'))) ||
        links.some(
          (h) =>
            !h ||
            h === '#' ||
            (h.startsWith('/') && !routes.includes(h.split('#')[0].split('/').slice(2).join('/'))),
        )
      )
        problem({ width, ...stats })
      const row = { path, width, height, touch, status, ...stats }
      if (width === 1440 || width === 390) {
        const key = name + '-' + width
        const shot = await page.screenshot({ fullPage: true, animations: 'disabled' })
        row.full = 'full/' + key
        await thumb(shot, row.full)
        row.sections = []
        const info = await sharp(shot).metadata()
        for (const [i, [top, h]] of boxes.entries()) {
          const file = 'sections/' + key + '-' + (i + 1)
          await sharp(shot)
            .extract({ top, left: 0, width, height: Math.min(h, info.height - top) })
            .webp({ quality: 83 })
            .toFile(out + file + '.webp')
          row.sections.push(file)
        }
      }
      if (!route || lang === 'lv') {
        row.matrix = 'matrix/' + name + '-' + width
        await thumb(await page.screenshot(), row.matrix)
      }
      results.push(row)
    }
  }
  await ctx.close()
}
try {
  for (const lang of ['lv', 'en', 'ru']) {
    await Promise.all([run(lang, true), run(lang, false)])
    console.log(lang, results.length, issues.length)
  }
} finally {
  fs.writeFileSync(
    'qa/results.json',
    JSON.stringify({ browser: browser.version(), results, issues }, null, 2),
  )
  await browser.close()
}
if (issues.length) {
  console.log(issues.slice(0, 6))
  process.exitCode = 1
}
