import { defineConfig } from '@playwright/test'
import path from 'node:path'
import fs from 'node:fs'
// Isolate Firefox from the macOS user profile, which may be inaccessible.
const home = path.resolve('node_modules/.cache/luna-firefox')
fs.mkdirSync(path.join(home, 'Library/Application Support/Firefox/Profiles'), { recursive: true })
const isolated = {
  env: { HOME: home, CFFIXED_USER_HOME: home, PATH: process.env.PATH, TMPDIR: process.env.TMPDIR },
}
export default defineConfig({
  testDir: './tests/e2e',
  workers: 3,
  timeout: 45000,
  expect: { timeout: 6000 },
  projects: ['chromium', 'webkit', 'firefox'].map((browserName) => ({
    name: browserName,
    use: {
      browserName,
      launchOptions: browserName === 'firefox' && process.platform === 'darwin' ? isolated : {},
    },
  })),
  reporter: [['list'], ['json', { outputFile: 'qa/e2e.json' }]],
  use: {
    baseURL: 'http://localhost:4174',
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4174',
    reuseExistingServer: true,
    timeout: 30000,
  },
})
