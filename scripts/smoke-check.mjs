// Opens the published site after a deploy: node scripts/smoke-check.mjs <address>
const base = (process.argv[2] || '').replace(/\/$/, '')
if (!base) {
  console.error('Usage: node scripts/smoke-check.mjs <address>')
  process.exit(2)
}
const checks = [
  ...['', 'about-us/', 'services/', 'contact-us/', 'raymond-kusch-bio/', 'jeff-apple-bio/'].map(
    (page) => [`/${page}`, 200, 'id="ffc-strip"']
  ),
  ['/robots.txt', 200, 'Sitemap:'],
  ['/sitemap.xml', 200, '<urlset'],
  ['/no/such/page/', 404, 'Page not found'],
]
const deadline = Date.now() + 180_000
let failed = 0
for (const [path, status, text] of checks) {
  let ok = false
  let seen = ''
  while (!ok) {
    try {
      const res = await fetch(base + path, { signal: AbortSignal.timeout(15_000) })
      const body = await res.text()
      seen = `status ${res.status}`
      ok = res.status === status && body.includes(text)
    } catch (error) {
      seen = String(error)
    }
    if (ok || Date.now() > deadline) break
    await new Promise((resolve) => setTimeout(resolve, 5_000))
  }
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${path} (${seen})`)
  if (!ok) failed++
}
process.exitCode = failed ? 1 : 0
