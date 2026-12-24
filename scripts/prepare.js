import fs from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import sharp from 'sharp'

const root = 'LUNA_STUDIO_RIGA_PREMIUM_WEBSITE_PACK/'
const read = (p) => fs.readFileSync(root + p, 'utf8')
const json = (p) => JSON.parse(read(p + '.json'))
const dir = 'src/data/generated/'
fs.mkdirSync(dir, { recursive: true })
fs.mkdirSync('public/luna', { recursive: true })
const save = (name, data) => fs.writeFileSync(dir + name + '.json', JSON.stringify(data, null, 2))
const pack = json('02_PACKAGE_MANIFEST')
for (const { path, sha256 } of pack.files) {
  const bytes = fs.readFileSync(root + path)
  assert.equal(createHash('sha256').update(bytes).digest('hex'), sha256, path)
  if (path.endsWith('.json')) JSON.parse(bytes)
}
const refs = json('research/SOURCE_REGISTRY')
const services = json('data/services')
assert.deepEqual(services, json('research/VERIFIED_SERVICES'))
assert.deepEqual(json('data/business'), json('research/VERIFIED_BUSINESS_DATA'))
assert.deepEqual(json('data/pricing'), json('research/PRICING_RESEARCH'))
const live = services.filter((x) => x.demoEnabled)
for (const s of live)
  assert(
    s.status === 'VERIFIED' &&
      refs.some((r) => r.id === s.source) &&
      !s.publicEnabled &&
      s.priceEUR === null &&
      s.durationMinutes === null,
  )
const { instagram, phone } = json('data/contacts')
save('contacts', { instagram, phone, map: refs.find((r) => r.id === 'S3').url })
save(
  'services',
  live.map(({ id, category, name }) => ({ id, category, name })),
)
const body = json('data/body-zones')
save('body-zones', {
  exclusiveGroups: body.exclusiveGroups,
  zones: body.zones.map(({ id, category, views, label }) => ({ id, category, views, label })),
})
save('face-hotspots', json('data/face-hotspots'))
const photos = {
  discover: 'eye',
  consult: 'consult',
  prepare: 'linen',
  treatment: 'precision-mobile',
  aftercare: 'texture',
}
save(
  'treatment-steps',
  json('data/treatment-steps').map((step) => ({ ...step, assetId: photos[step.id] })),
)
const paths = json('data/asset-map'),
  assets = {}
const manifest = json('asset-production/ASSET_MANIFEST')
assert.equal(Object.keys(paths).length, pack.assetCount)
for (const { id, path, width, height } of manifest) {
  assert.equal(paths[id], path)
  const img = await sharp(root + path).metadata()
  assert.equal(img.width, width, id)
  assert.equal(img.height, height, id)
  if (/^(hero-|body-|mask-|journey-|pearl-arc)/.test(id)) continue
  if (id === 'anatomy') {
    const svg = read(path)
    assert(
      !/<(?!\/?(?:svg|defs|linearGradient|stop|path|ellipse|rect|g)\b)|\son\w+=|href|javascript:/i.test(
        svg,
      ),
    )
    fs.writeFileSync(dir + 'skin.svg', svg)
  }
  const url = '/luna/' + id + '.' + path.split('.').pop()
  fs.copyFileSync(root + path, 'public' + url)
  assets[id] = { url, width, height }
}
for (const x of (await import('./art.js')).default)
  assets[x.id === 'serum' ? 'drop' : x.id] = x.optimized
const mediaPath = 'artwork/campaign/media.json'
if (
  !fs.existsSync(mediaPath) ||
  Object.values(JSON.parse(fs.readFileSync(mediaPath))).some(
    ({ url }) => !fs.existsSync('public' + url),
  )
)
  await import('./campaign.js')
const campaign = JSON.parse(fs.readFileSync(mediaPath))
for (const { url } of Object.values(campaign)) assert(fs.existsSync('public' + url))
save('assets', { ...assets, ...campaign })
const { locales, routeMetadata } = json('content/SEO_CONTENT')
assert(!json('data/business').ownerApproved)
assert(!json('data/pricing').historicalPublicEnabled)
assert.equal(json('data/pricing').current.length, 0)
assert.equal(new Set(live.map((s) => s.id)).size, live.length)
for (const zone of json('data/body-zones').zones)
  assert(
    zone.category === 'massage'
      ? zone.status.startsWith('PROPOSED')
      : zone.status.startsWith('VERIFIED'),
  )
for (const locale of locales) {
  const content = json('content/' + locale)
  for (const s of live)
    assert.equal(
      routeMetadata[locale][s.id].description,
      content['service.' + s.id + '.description'],
    )
  assert.deepEqual(Object.keys(content).sort(), Object.keys(json('content/lv')).sort())
  assert.equal(Object.keys(content).length, pack.translationKeys)
  for (const s of services)
    if (!s.demoEnabled)
      for (const field of ['name', 'description']) delete content['service.' + s.id + '.' + field]
  save(locale, content)
}
for (const font of ['onest', 'playfair']) {
  const src = 'node_modules/@fontsource-variable/' + font + '/'
  assert(JSON.parse(fs.readFileSync(src + 'metadata.json')).license.type === 'OFL-1.1')
  fs.copyFileSync(src + 'LICENSE', 'public/fonts/' + font + '-OFL.txt')
}
fs.copyFileSync(root + 'brand/DESIGN_TOKENS.css', dir + 'tokens.css')
console.log(
  pack.files.length,
  'source files verified,',
  manifest.length,
  'assets,',
  pack.translationKeys,
  'keys per locale,',
  live.length,
  'enabled services',
)
