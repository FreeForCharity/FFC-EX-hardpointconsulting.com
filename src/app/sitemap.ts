import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

/** Every folder in public/ that holds a page, as '' or 'about-us/'. */
export function pages(): string[] {
  const all = readdirSync(join(process.cwd(), 'public'), { recursive: true }) as string[]
  return all
    .map((file) => file.replace(/\\/g, '/'))
    .filter((file) => file === 'index.html' || file.endsWith('/index.html'))
    .map((file) => file.slice(0, -'index.html'.length))
    .sort()
}

export default function sitemap(): MetadataRoute.Sitemap {
  return pages().map((page) => ({ url: `${site.url}/${page}` }))
}
