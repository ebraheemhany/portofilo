# Ebraheem Hany · Portfolio

Personal portfolio of Ebraheem Hany, Full Stack Developer in Cairo.
Live at **[portofilo-six.vercel.app](https://portofilo-six.vercel.app/en)**, in English and Arabic (RTL), with light and dark themes.

## Stack

- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- [next-intl](https://next-intl.dev) for English / Arabic routing and messages
- Tailwind CSS 4, shadcn/ui (Base UI), lucide-react and react-icons
- next-themes for light / dark mode
- Deployed on Vercel; every page is prerendered as static HTML

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Projects, experience, education, skills, contact links | [`lib/site.ts`](lib/site.ts) |
| Interface text in each language | [`messages/en.json`](messages/en.json), [`messages/ar.json`](messages/ar.json) |
| Pages | [`app/[locale]/(pages)/`](app/[locale]/(pages)) |
| Sections and components | [`components/`](components) |
| Colors, fonts and shared styles | [`app/globals.css`](app/globals.css) |
| Canonical URLs, hreflang and share images | [`lib/seo.ts`](lib/seo.ts), [`app/sitemap.ts`](app/sitemap.ts), [`app/robots.ts`](app/robots.ts) |
| Locale routing | [`i18n/`](i18n), [`proxy.ts`](proxy.ts) |

### Adding a project

Add an entry to `projects` (or `otherProjects`) in `lib/site.ts`, with its screenshot in `public/`.
Each project's text has an `en` and an `ar` version.

### Updating the CV

Replace `public/Ebraheem_Hany_CV.pdf`; every "Download CV" button points to it.

### Share images

`public/og-en.png` and `public/og-ar.png` (1200×630) are the previews shown when the site is shared on LinkedIn, WhatsApp or X.
Regenerate them if the headline or role changes.
