import sharp from 'sharp'
import fs from 'node:fs'
import { createHash } from 'node:crypto'
const hash = (p) => createHash('sha256').update(fs.readFileSync(p)).digest('hex')
const prompts = {
  serum:
    '1600×1200 photographic macro still life of one unbranded frosted glass skincare dropper bottle set in soft warm sand with a single suspended droplet of liquid falling from a hovering glass pipette. no label, no typography, no logo. tight editorial composition, generous space above bottle for drop.',
  linen:
    '1800×1200 atmospheric macro photograph of folded thick warm ivory towels on muted taupe rumpled linen sheets in raking sunlight. close tactile detail, a whisper of massage oil in a softly out of focus amber glass bottle at left. No people, no room visible, absolutely no text or logos.',
}
const regions = {
  eye: 'open brown eye on the viewer’s right and its delicate eyelashes',
  cheek: 'sunlit right side of the image, the luminous cheekbone below the eye',
  nose: 'tip and bridge of the nose with adjacent cheek',
  chin: 'chin and lower lip and jawline',
  forehead: 'forehead between dark hairline and eyebrows',
}
const result = []
for (const file of fs.readdirSync('artwork').filter((f) => f.endsWith('.png'))) {
  const id = file.split('.')[0],
    original = 'artwork/' + file,
    macro = !!regions[id]
  const image = sharp(original)
  const { width, height } = await image.metadata()
  const url = '/luna/concept-' + id + '.webp'
  const info = await image
    .resize({ width: macro ? 720 : 1200, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile('public' + url)
  result.push({
    id,
    original,
    width,
    height,
    sha256: hash(original),
    origin: 'Built-in ImageGen',
    reference: macro ? 'face' : null,
    permission: 'Fictional private concept only. Owner and rights review before commercial use.',
    focalPoint: [0.5, 0.5],
    optimized: {
      url,
      width: info.width,
      height: info.height,
      sha256: hash('public' + url),
      fallback: macro ? 'detail-' + id : id === 'linen' ? 'massage-texture' : 'serum',
    },
    prompt: macro
      ? 'Use the supplied fictional adult beauty portrait as identity, lighting, texture and composition reference. Create a new 1600x1600 square photographic extreme macro, cropped tightly to just the ' +
        regions[id] +
        '. The specified region fills frame. Keep identical camera angle, expression and warm ivory, champagne color grade, 85mm editorial, soft light upper left. Fine authentic pore detail and fine hairs, no skin smoothing, no invented blemishes, no text, no graphics, no products. One image only.'
      : prompts[id] +
        ' Premium beauty campaign concept. Landscape orientation. 85mm editorial, soft key light upper-left, warm ivory, champagne and espresso shadows, creamy bokeh. No UI or lettering.',
  })
}
fs.writeFileSync('artwork/ASSET_MANIFEST.json', JSON.stringify(result, null, 2))
export default result
