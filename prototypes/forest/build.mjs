import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

const output = 'dist'
await mkdir(output, { recursive: true })
const { lineup } = JSON.parse(await readFile('../../data/lineup.json', 'utf8'))
const names = lineup.map(({ name }) => name.replaceAll('&', '&amp;').replaceAll('<', '&lt;'))
const page = await readFile('src/index.html', 'utf8')
const ticker = names.map((name) => `<span>${name}</span>`).join('')
const artists = names.map((name) => `<li>${name}</li>`).join('')
await writeFile(
  `${output}/index.html`,
  page.replaceAll('<!-- ticker -->', ticker).replace('<!-- artists -->', artists),
)
await cp('assets', `${output}/assets`, { recursive: true })
await cp('../../public/2025/ritmo2025-summary-small.mp4', `${output}/assets/film.mp4`)
await build({
  entryPoints: ['src/main.js', 'src/styles/main.css'],
  outdir: output,
  entryNames: '[name]',
  bundle: true,
  format: 'esm',
  splitting: true,
  minify: true,
  external: ['./assets/*'],
  target: ['es2022', 'safari16.4'],
  legalComments: 'eof',
})
