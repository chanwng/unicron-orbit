import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'

const player = await readFile('src/orbit.js', 'utf8')
const three = await readFile('node_modules/three/build/three.min.js', 'utf8')
const mix = await readFile('assets/mix.m4a', 'base64')
if (player.split('__ORBIT_MIX__').length !== 2) throw Error('Missing or duplicate audio placeholder')

await mkdir('dist', { recursive: true })
await copyFile('src/index.html', 'dist/index.html')
for (const name of ['orbit.svg', 'start.jpg']) await copyFile('assets/' + name, 'dist/' + name)
// Embedded audio also supports offline playback and seeking without a range server.
await writeFile('dist/orbit.js', three + '\n;\n' + player.replace('__ORBIT_MIX__', mix))
