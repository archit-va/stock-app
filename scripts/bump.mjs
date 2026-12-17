// Adds one to the build counter (run by `npm run release`).
import { readFileSync, writeFileSync } from 'node:fs'
const f = new URL('../version.json', import.meta.url)
const v = JSON.parse(readFileSync(f, 'utf8'))
v.n += 1
writeFileSync(f, JSON.stringify(v) + '\n')
console.log('build counter', v.n)
