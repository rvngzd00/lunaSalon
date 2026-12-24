import sharp from 'sharp'
import fs from 'node:fs'

const output = {}
async function exportImage(id, image, quality = 87) {
  const url = '/luna/' + id + '.webp'
  const { width, height } = await image.webp({ quality }).toFile('public' + url)
  output[id] = { url, width, height }
}
for (const name of ['ritual', 'release', 'wax', 'precision']) {
  const original = sharp('artwork/campaign/' + name + '.png')
  const { width, height } = await original.metadata()
  await exportImage(name, original.clone())
  const portrait = original.clone().extract({ left: width - height, top: 0, width: height, height })
  await exportImage(name + '-mobile', portrait.clone(), 84)
  await exportImage(name + '-thumb', portrait.clone().resize(180, 140), 82)
}
for (const [i, view] of ['front', 'back'].entries()) {
  const source = sharp('artwork/campaign/figure.png')
  const { width, height } = await source.metadata()
  await exportImage(
    'figure-' + view,
    source.extract({ left: (i * width) / 2, top: 0, width: width / 2, height }),
    91,
  )
}
for (const name of ['consult', 'still', 'texture']) {
  await exportImage(name, sharp('artwork/campaign/' + name + '.png').resize(1250), 85)
}
fs.writeFileSync('artwork/campaign/media.json', JSON.stringify(output, null, 2))
