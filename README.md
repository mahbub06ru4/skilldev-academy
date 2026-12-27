# skilldev-academy

Website for **SkillDev Academy** — AI-Powered Early Years, School & Future Skills Institute.
A static single-page site built with Vite, React, TypeScript, Tailwind CSS, Motion, Lucide, React Hook Form and Zod.

## 1. Install

Requires Node.js 22.12 or newer.

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

## 3. Build for production

```bash
npm run build
```

`npm run preview` serves the built `dist/` folder.

## 4. Repository name and base path

Nothing needs editing. The workflow reads the path and URL from the GitHub Pages settings, so it works for both
`username.github.io` and `username.github.io/repository-name/`.

To set them by hand (for another host), use `VITE_BASE_PATH` (e.g. `/repository-name`) and `VITE_SITE_URL`
(the full public address, used for canonical, Open Graph and sitemap). Without `VITE_BASE_PATH`, assets use relative paths.

## 5. Deploy with GitHub Actions

1. Push this project to the `main` branch.
2. In the repository, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Each push to `main` then runs `.github/workflows/deploy.yml`. It can also be run from the **Actions** tab.

## 6. WhatsApp number and contact details

In the repository: **Settings → Secrets and variables → Actions → Variables → New repository variable**.
Then re-run the workflow. For local development, copy `.env.example` to `.env.local`.

| Variable | Example format |
| --- | --- |
| `VITE_WHATSAPP_NUMBER` | country code + number, digits only |
| `VITE_CONTACT_EMAIL` | email address |
| `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL`, `VITE_INSTAGRAM_URL`, `VITE_LINKEDIN_URL` | full `https://` links |

These values are public in the built site. Until the WhatsApp number is set, the booking form says the inquiry
was **not** sent and offers to copy the message. Empty contact details show as "coming soon".

Content lives in `src/data/` (`site.ts`, `curriculum.ts`, `schedule.ts`, `faq.ts`). Set `timeZone` in `site.ts`
once confirmed.

## 7. Add a custom domain later

1. In **Settings → Pages → Custom domain**, enter the domain and save.
2. At your DNS provider, add a `CNAME` record for a subdomain pointing to `<owner>.github.io`, or for a root
   domain add the `A`/`AAAA` records listed in
   [GitHub's documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. Enable **Enforce HTTPS**, then re-run the workflow so paths and SEO URLs update.

Note: search engines only read `robots.txt` at the root of a host, so on a `/repository-name/` URL it takes effect
once you use a custom domain. You can submit `sitemap.xml` in Google Search Console meanwhile.

## Project structure

```
src/
  components/layout/    Navbar, Footer, floating actions
  components/sections/  Page sections
  components/ui/        Button, Card, Modal, Accordion, Tabs, BookingForm
  data/                 Editable content and settings
  hooks/  lib/  styles/
public/                 Favicon and social images
```

## Later extensions

Booking logic is isolated in `src/lib/booking.ts` and `src/components/ui/BookingForm.tsx`; replace the WhatsApp
hand-off there to connect a backend or CRM. Portals, payments and an LMS will need a backend and are not included.
