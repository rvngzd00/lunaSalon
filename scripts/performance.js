import { chromium } from 'playwright'
import { launch } from 'chrome-launcher'
import lighthouse from 'lighthouse'
import fs from 'node:fs'
import os from 'node:os'
const runs = []
for (let i = 0; i < 3; i++) {
  const chrome = await launch({
    chromePath: chromium.executablePath(),
    chromeFlags: ['--headless', '--disable-extensions', '--no-first-run'],
  })
  try {
    const { lhr } = await lighthouse('http://localhost:4174/lv', {
      port: chrome.port,
      onlyCategories: ['performance', 'accessibility'],
      logLevel: 'error',
    })
    const audit = (k) => lhr.audits[k].numericValue
    const data = {
      version: lhr.lighthouseVersion,
      agent: lhr.userAgent,
      formFactor: lhr.configSettings.formFactor,
      throttling: lhr.configSettings.throttlingMethod,
      performance: lhr.categories.performance.score * 100,
      accessibility: lhr.categories.accessibility.score * 100,
      lcp: audit('largest-contentful-paint'),
      cls: audit('cumulative-layout-shift'),
      tbt: audit('total-blocking-time'),
      transfer: audit('total-byte-weight'),
      failed: lhr.categories.accessibility.auditRefs
        .filter((x) => lhr.audits[x.id].score === 0)
        .map((x) => x.id),
    }
    runs.push(data)
    console.log(data)
  } finally {
    await chrome.kill()
  }
}
const median = Object.fromEntries(
  ['performance', 'accessibility', 'lcp', 'cls', 'tbt', 'transfer'].map((k) => [
    k,
    runs.map((r) => r[k]).sort((a, b) => a - b)[1],
  ]),
)
fs.writeFileSync(
  'qa/lighthouse.json',
  JSON.stringify(
    { platform: os.platform(), arch: os.arch(), node: process.version, runs, median },
    null,
    2,
  ),
)
