// Regenerates the scene images from the layer masters. Run from the repository root after changing them.
import sharp from 'sharp'

for (const [image, width, quality] of [
  ['woodland', 1152, 84],
  ['pine', 1160, 78],
  ['poppy', 960, 82],
  ['petals', 640, 78],
  ['canopy', 1280, 81],
  ['crowd', 1500, 88],
]) {
  const source = image === 'crowd' ? 'public/photos/10.jpg' : `docs/storyboard/layers/${image}.png`
  const file = `public/2027/${image}.webp`
  const { size } = await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 78, effort: 5 })
    .toFile(file)
  console.log(file, size)
}

// Out-of-focus shapes, blurred here because a live CSS blur is recalculated while it moves.
// The margin leaves room for the soft edge. art.css enlarges each box to match.
for (const [name, image, crop, width, margin, blur] of [
  ['pine-blur', 'pine', null, 320, 0.1, 5.4],
  ['petal-blur', 'petals', { left: 627, top: 627, width: 627, height: 627 }, 160, 0.3, 11],
]) {
  let source = sharp(`docs/storyboard/layers/${image}.png`)
  if (crop) source = source.extract(crop)
  const { data, info } = await source.resize({ width }).png().toBuffer({ resolveWithObject: true })
  const x = Math.round(info.width * margin)
  const y = Math.round(info.height * margin)
  const padded = await sharp(data)
    .extend({ left: x, right: x, top: y, bottom: y, background: '#0000' })
    .png()
    .toBuffer()
  const file = `public/2027/${name}.webp`
  const { size } = await sharp(padded).blur(blur).webp({ quality: 80, effort: 5 }).toFile(file)
  console.log(file, size)
}
