// Runs after `next build`. Puts our own "page not found" page in place of the
// framework's. That page is shown at any address, so its links start at the site
// root and need the folder the site is served from (/<repository>/ on GitHub Pages).
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '')
if (base && !/^(\/[\w.-]+)+$/.test(base)) throw new Error(`Bad NEXT_PUBLIC_BASE_PATH: ${base}`)

const page = readFileSync('public/404.html', 'utf8')
writeFileSync('out/404.html', page.replace(/(\s(?:href|src)=")\/(?!\/)/g, `$1${base}/`))
for (const extra of ['404', '_not-found']) rmSync(`out/${extra}`, { recursive: true, force: true })
