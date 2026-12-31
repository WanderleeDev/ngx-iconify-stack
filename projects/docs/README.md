# ngx-iconify-stack Docs

Official documentation site for **ngx-iconify-stack**, built with **Astro 7 + Starlight** (theme-next) and Tailwind CSS v4.

Live site: https://ngx-iconify-stack-docs.wanderlee.site/

## Development

Run commands from the monorepo root:

```bash
npm install
npm run dev:docs      # local dev server
npm run build:docs    # production build -> projects/docs/dist
cd projects/docs && npm run preview   # preview production build
```

## Structure

```text
projects/docs/
├── public/                     # static assets (banner, favicon)
├── src/
│   ├── assets/                 # logo and content images
│   ├── components/             # Starlight overrides (banner, social icons)
│   ├── content/docs/           # English content (Starlight docs collection)
│   │   └── es/                 # Spanish translations
│   └── styles/global.css       # custom theme styles
├── astro.config.mjs
└── package.json
```
