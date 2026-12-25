/** @jest-environment node */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'
import robots from '../src/app/robots'
import sitemap, { pages } from '../src/app/sitemap'
import { site } from '../src/lib/site'

const PUBLIC = join(process.cwd(), 'public')
const files = [...pages().map((page) => `${page}index.html`), '404.html']
const read = (file: string) => readFileSync(join(PUBLIC, file), 'utf8')

function target(from: string, address: string): string {
  const path = decodeURI(address.split(/[?#]/)[0])
  const full = path.startsWith('/') ? join(PUBLIC, path) : join(PUBLIC, dirname(from), path)
  const isFolder = existsSync(full) && statSync(full).isDirectory()
  return normalize(isFolder ? join(full, 'index.html') : full)
}

test('the sitemap and robots.txt name every page at the GitHub Pages address', () => {
  expect(sitemap().map((entry) => entry.url)).toEqual(pages().map((page) => `${site.url}/${page}`))
  expect(pages()).toEqual([
    '',
    'about-us/',
    'contact-us/',
    'jeff-apple-bio/',
    'raymond-kusch-bio/',
    'services/',
  ])
  expect(robots().sitemap).toBe(`${site.url}/sitemap.xml`)
})

describe.each(files)('%s', (file) => {
  const html = read(file)

  test('every local link, picture, style and script exists', () => {
    const found = [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1])
    const sets = [...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) =>
      m[1].split(', ').map((part) => part.split(' ')[0])
    )
    const local = [...found, ...sets].filter((a) => !/^(https?:|mailto:|#)/.test(a))
    expect(local.length).toBeGreaterThan(5)
    for (const address of local) {
      expect(address).not.toBe('')
      const path = target(file, address)
      expect(path.startsWith(PUBLIC)).toBe(true)
      expect([address, existsSync(path)]).toEqual([address, true])
    }
  })

  test('has the footer links and only our own script, with nothing left of the old server', () => {
    expect(html).toContain('href="https://freeforcharity.org/">Free For Charity</a>')
    expect(html).toMatch(/href="https:\/\/github\.com\/[^"]+#manage-this-site">Manage this site</)
    expect(html.match(/<script/g)).toHaveLength(1)
    expect(html).not.toMatch(
      /<form|<iframe|wp-content|wp-json|\/\/(www\.)?hardpointconsulting\.com/
    )
    expect(html).not.toMatch(/lorem|pellentesque|vivamus|curabitur/i)
  })
})

test('style sheets only use files that exist', () => {
  const folder = join(PUBLIC, 'assets', 'css')
  for (const css of readdirSync(folder)) {
    const text = readFileSync(join(folder, css), 'utf8')
    for (const [, address] of text.matchAll(/url\(["']?([^"')]+)/g)) {
      if (address.startsWith('data:') || address.startsWith('#')) continue
      expect([css, address, existsSync(join(folder, address))]).toEqual([css, address, true])
    }
  }
})

test('no photo carries hidden details such as where it was taken', () => {
  const folder = join(PUBLIC, 'assets', 'images')
  const names = readdirSync(folder)
  expect(names.length).toBeGreaterThan(3)
  for (const name of names) {
    const head = readFileSync(join(folder, name)).toString('latin1')
    expect([
      name,
      /Exif\0\0|EXIF[^]{4}(II|MM|Exif)|http:\/\/ns\.adobe\.com\/xap/.test(head),
    ]).toEqual([name, false])
  }
})
