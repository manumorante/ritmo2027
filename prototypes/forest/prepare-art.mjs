// Optional asset refresh for designers with Sharp installed. Runtime and build use the committed exports.
import sharp from 'sharp'

for (const [image, width, quality] of [
  ['woodland', 1152, 84],
  ['pine', 1160, 78],
  ['poppy', 960, 82],
  ['petals', 640, 78],
  ['canopy', 1280, 81],
  ['crowd', 1500, 88],
]) {
  const source =
    image === 'crowd' ? '../../public/photos/10.jpg' : `../../docs/storyboard/layers/${image}.png`
  const file = `assets/${image}.webp`
  const { size } = await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 78, effort: 5 })
    .toFile(file)
  console.log(file, size)
}
