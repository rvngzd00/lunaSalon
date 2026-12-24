import test from 'node:test'
import assert from 'node:assert/strict'
import { body, services, empty, draftReducer as reduce } from '../../src/data/model.js'
import { languages, dictionaries } from '../../src/i18n/index.js'
import spots from '../../src/data/generated/face-hotspots.json' with { type: 'json' }
import steps from '../../src/data/generated/treatment-steps.json' with { type: 'json' }
import assets from '../../src/data/generated/assets.json' with { type: 'json' }
import fs from 'node:fs'

test('all locale keys and nested values available', () => {
  for (const lang of languages) {
    const d = dictionaries[lang]
    assert.deepEqual(Object.keys(d).sort(), Object.keys(dictionaries.lv).sort())
    for (const val of Object.values(d)) assert.ok(val?.trim())
    for (const item of [...spots, ...body.zones]) assert(item.label[lang])
    for (const s of services) assert.equal(d['service.' + s.id + '.name'], s.name[lang])
    for (const s of steps) assert(d[s.bodyKey] && d[s.titleKey] && assets[s.assetId])
  }
})
test('only enabled entries cross the adapter', () => {
  assert.equal(services.length, 10)
  for (const s of services) assert.deepEqual(Object.keys(s), ['id', 'category', 'name'])
  for (const id of ['bad', 'brows', 'lashes']) assert.deepEqual(reduce(empty, { id }), empty)
  for (const d of Object.values(dictionaries))
    assert.doesNotMatch(JSON.stringify(d), /€|\bEUR\b|service\.(brows|lashes)/)
})
test('zone toggle, exclusivity, clear and service change', () => {
  let a = reduce(empty, { id: 'laser', zone: 'underarms' })
  for (const zone of ['full-legs', 'lower-legs', 'full-legs']) {
    a = reduce(a, { zone })
    assert.deepEqual(a.zones, ['underarms', zone])
  }
  assert.deepEqual(reduce(a, { zone: 'underarms' }).zones, ['full-legs'])
  assert.deepEqual(reduce(a, { clear: true }).zones, [])
  a = reduce(a, { id: 'trigger-massage', zone: 'back' })
  assert.deepEqual(reduce(a, { id: 'classic-massage' }).zones, ['back'])
  assert.deepEqual(reduce(a, { id: 'waxing', zone: 'neck' }).zones, [])
})
test('matching facial artwork has a native fallback', () => {
  for (const h of spots) {
    assert(services.find((s) => s.id === h.serviceExample))
    assert.equal(assets[h.id].fallback, h.detailAsset)
    assert(h.x > 0 && h.x < 1 && h.y > 0 && h.y < 1)
  }
  for (const a of Object.values(assets)) assert(fs.existsSync('public' + a.url))
})
