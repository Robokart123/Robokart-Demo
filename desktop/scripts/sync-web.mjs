// Copies the production website build (../web/dist) into ./web so Electron can package it.
import { cpSync, existsSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const src = resolve(here, '../../web/dist')
const dest = resolve(here, '../web')
if (!existsSync(resolve(src, 'index.html'))) {
  console.error('Website build not found. Run "npm run build" inside the web folder first.')
  process.exit(1)
}
rmSync(dest, { recursive: true, force: true })
cpSync(src, dest, { recursive: true })
console.log('Copied website build into desktop/web')
