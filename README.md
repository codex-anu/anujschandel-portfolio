# Anuj Chandel — Portfolio

Responsive portfolio built with Next.js 16, React 19, TypeScript and Tailwind CSS. It keeps the original hybrid light and dark visual design, animated intro, selected work, skills, about, contact links and a clearly labeled resume placeholder.

## Verified project links

- [SRMS](https://github.com/codex-anu/SRMS) — Python student results manager with a command-line backend and Django interface for records, search, updates, grade summaries and report export.
- [Weather Web App](https://github.com/codex-anu/Weather-Web-App) — Flask weather dashboard using Open-Meteo for current weather, hourly and five-day forecasts, air quality, plus a Leaflet map.

These descriptions were checked against the public repository READMEs and source on 7 December 2026. The portfolio also looks up public repositories at runtime to show their current language/description when available; each card has a direct repository link if that request is unavailable.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck` to check TypeScript. For a production build, run `npm run build`, then `npm start`.

## Resume

The footer currently downloads `public/resume-placeholder.txt`, which is explicitly labeled as a placeholder. When an approved PDF is ready, add it as `public/resume.pdf` and change the footer link in `app/page.tsx`.

## Deploy to Vercel

Import this project folder into Vercel or connect its GitHub repository. Vercel detects Next.js automatically; use the default build command (`npm run build`) and output settings. Configure the custom domain only after confirming ownership and approval. This source package is prepared for deployment but has not been published or deployed.
