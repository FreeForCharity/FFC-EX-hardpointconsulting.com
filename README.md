# Hardpoint Consulting: copy of the old site

Hardpoint Consulting was the business consulting firm of Raymond Kusch in Clio, Michigan. This repository holds a copy of the old hardpointconsulting.com website, as it was saved in May 2026.

- **The copy:** <https://freeforcharity.github.io/FFC-EX-hardpointconsulting.com/index.html>
- **The domain** hardpointconsulting.com has been transferred away from
  [Free For Charity](https://freeforcharity.org/). Do not add a `public/CNAME` file or a custom domain
  here, and do not change any DNS for it.

- **In the copy:** Home, About Us, Services, Contact Us, and the bios of Raymond Kusch and Jeff Apple,
  with their text, pictures, colors and layout.
- **Left out:** the contact form and the mailing-list form, which only worked on the old server (the
  contact page now gives the email address), the cookie notice, all scripts of the old WordPress
  plugins, pages that were never public, and the name, photo and bio of an intern who was a high
  school student.

## Manage this site

The "Manage this site" link at the bottom of every page leads here.

1. **To ask for a change**, open an issue in this repository, or write to Free For Charity through
   [freeforcharity.org](https://freeforcharity.org/). This repository is public, so please leave
   private details out.
2. **To make a change yourself**, ask Free For Charity for access, then follow
   [Edit your charity's website](https://ffcadmin.org/site-owner/). Give your AI assistant this
   repository: `FreeForCharity/FFC-EX-hardpointconsulting.com`.
3. Changes go in through a pull request. Once its checks pass and it is merged, the site updates by
   itself.

## How it is built

- `public/` is the whole site: one `index.html` per page, `404.html`, and `assets/` with the styles,
  pictures, fonts and one small script for the phone menu.
- `assets/css/<page>.css` holds the old site's own styles for that page. Our few additions are in
  `assets/css/site.css`.
- `pnpm run build` copies `public/` to `out/` and adds `robots.txt` and `sitemap.xml`.

```bash
pnpm install
pnpm run format:check && pnpm run lint
pnpm test
pnpm run build
pnpm run test:e2e
```
