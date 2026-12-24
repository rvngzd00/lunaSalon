import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const read = (name) => JSON.parse(fs.readFileSync('qa/' + name + '.json'))
const { results, issues } = read('results')
const e2e = read('e2e').stats
const widths = read('interaction-widths')
const audit = read('axe')
const perf = read('lighthouse').median
assert.equal(results.length, 798)
assert.equal(issues.length, 0)
assert.equal(e2e.unexpected, 0)
assert.equal(e2e.flaky, 0)
assert.equal(widths.filter((w) => w.passed).length, 12)
assert.equal(Object.values(audit).flatMap((a) => a.violations).length, 0)
const files = {}
const full = results
  .filter((r) => r.full)
  .sort((a, b) => a.path.localeCompare(b.path) || b.width - a.width)
const states = fs
  .readdirSync('qa/screenshots/states')
  .filter((f) => f.endsWith('.png'))
  .sort()
const matrix = results
  .filter((r) => r.matrix)
  .sort((a, b) => a.path.localeCompare(b.path) || a.width - b.width)
for (const row of results) {
  for (const name of [row.full, ...(row.sections || []), row.matrix].filter(Boolean)) {
    const { width, height } = await sharp('qa/screenshots/' + name + '.webp').metadata()
    assert.equal(width, row.width)
    assert(height > 0)
    const dir = name.split('/')[0]
    files[dir] = (files[dir] || 0) + 1
  }
}
files.states = states.length
const link = (file, label) => '[' + label + '](screenshots/' + file + '.webp)'
const lines = [
  '# LUNA Studio Riga · private review',
  '',
  'Open a viewport link to see the full page. Numbered links show individual sections in reading order.',
  '',
  '## Routes',
  '',
  '| Path | Width | Sections |',
  '|---|---|---|',
  ...full.map(
    (r) =>
      '| ' +
      r.path +
      ' | ' +
      link(r.full, String(r.width)) +
      ' | ' +
      r.sections.map((s, i) => link(s, String(i + 1))).join(' · ') +
      ' |',
  ),
  '',
  '## Interactive states',
  '',
  ...states.map((f) => '- [' + f.slice(0, -4) + '](screenshots/states/' + f + ')'),
  '',
  '## Viewport checks',
  '',
  ...Array.from(
    new Set(matrix.map((r) => r.path)),
    (path) =>
      '- ' +
      path +
      ' ' +
      matrix
        .filter((r) => r.path === path)
        .map((r) => link(r.matrix, String(r.width)))
        .join(' · '),
  ),
]
fs.writeFileSync('qa/INDEX.md', lines.join('\n') + '\n')
const summary = {
  matrixChecks: results.length,
  issues,
  e2e,
  interactionWidths: widths.length,
  axePages: Object.keys(audit).length,
  medianMobile: perf,
  screenshots: files,
}
fs.writeFileSync('qa/summary.json', JSON.stringify(summary, null, 2))
console.log(summary)
