import type { ReactNode } from 'react'

// The pages are the static files in public/. Next.js only builds robots.txt and
// the sitemap around them, but it needs a root layout to do so.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
