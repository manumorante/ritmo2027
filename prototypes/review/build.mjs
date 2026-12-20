import { copyFile, cp, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const local = (path) => fileURLToPath(new URL(path, import.meta.url))
const artwork = '../../docs/storyboard'

await mkdir(local('dist'), { recursive: true })
await cp(local('public'), local('dist'), { recursive: true })
await cp(local('../forest/dist'), local('dist/escena'), { recursive: true })
for (const [source, target] of [
  ['01-clara.png', 'RITMO-2027.png'],
  ['archive/nocturna.png', 'RITMO-2027-nocturna.png'],
  ...['06', '07', '08', '09'].map((frame) => ['mobile/' + frame + '.png', 'movil/' + frame + '.png']),
]) {
  await copyFile(local(`${artwork}/${source}`), local(`dist/${target}`))
}
