# FY Technologies website

The company site, built with Next.js 16 (App Router, React 19). Every word on every page comes from a JSON API, and the pages are prerendered so they load fast and search engines get complete HTML.

## Run it

```bash
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

For production:

```bash
npm run build
npm run start
```

`npm run lint` runs ESLint.

## Settings

Set these in `.env.local` for development, or in the hosting dashboard for production.

| Variable | Needed | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes, before `npm run build` | The public address of the site. Canonical URLs, `sitemap.xml`, `robots.txt` and share images are built from it. |
| `CONTENT_API_URL` | No | An external backend or CMS that serves the same JSON as the built-in `/api` routes. Leave unset to use the built-in API. |
| `BRIEF_WEBHOOK_URL` | No | Where "Start a project" briefs are sent, as a JSON POST (Slack, Zapier, Make, or your own endpoint). Without it, briefs are emailed when the mail settings below are set. With neither, "Send brief" cannot deliver anything and the form points the visitor to its "Send on WhatsApp" button. |
| `SMTP_USER`, `SMTP_PASS` | For the forms to send email | The login that sends the forms' email: job applications from `/careers` (resume attached) and project briefs. For Gmail, the Gmail address and an app password (Google Account, Security, 2-Step Verification, App passwords), never the normal password. |
| `SMTP_HOST`, `SMTP_PORT`, `MAIL_TO` | No | Default to `smtp.gmail.com`, `465` and the email address in the content store. |

On the server these come from GitHub: add `SMTP_USER` and `SMTP_PASS` under Settings, Secrets and variables, Actions, and the deploy workflow writes them to `.env.production.local` on the server. Never commit them.

## How content reaches the page

```
src/data/content.ts  ->  /api/content, /api/services  ->  src/lib/api.ts  ->  pages
```

1. `src/data/content.ts` is the content store. All copy, service details, FAQs, SEO titles and descriptions live there. The shape is defined in `src/lib/types.ts`.
2. The route handlers in `src/app/api/` serve that store as JSON.
3. `src/lib/api.ts` fetches the JSON over HTTP and caches it for an hour. Pages and metadata only ever read content through it.
4. Server components render the result. Nothing is hard-coded in the components.

### API endpoints

| Endpoint | Returns |
| --- | --- |
| `GET /api/content` | Everything |
| `GET /api/content/:section` | One section, for example `hero`, `faq`, `footer` |
| `GET /api/services` | All services |
| `GET /api/services/:slug` | One service, for example `crm-development` |
| `POST /api/brief` | Accepts the "Start a project" form |

### One thing to know about builds

During `npm run build` the site's own server is not running, so the built-in API cannot be reached. The build then reads the content store directly and logs `[content] API unreachable, using local store`. This is expected. Once the site is running, the hourly refresh goes through the API.

If `CONTENT_API_URL` points at a separate backend, that backend is used at build time too, and the message does not appear.

### Changing content

- **Using the built-in API:** edit `src/data/content.ts` and redeploy.
- **Using your own backend:** serve the same JSON at `/api/content`, `/api/services` and `/api/services/:slug`, then set `CONTENT_API_URL`. Changes show up within an hour without a redeploy.

To add a live project, save a 1440 x 900 picture of its first screen in `public/work/` and add an entry to `projects.items` in the content store. For an app, give the entry `screens` (phone screenshots, each with a `label`) instead of `image`, and it is shown in phone frames. It then shows as a card in the stack on `/work`, linking out to the real site. The home page stack shows only the CRM, LMS and app screens.

Phone numbers and WhatsApp are under `site` in the content store. `site.phones` lists the numbers shown on `/contact` and in the footer. `site.whatsapp` holds the one number (digits only, with the country code) that the corner button, the "Chat on WhatsApp" links and the brief form's "Send on WhatsApp" button open a chat with, and the greeting a new chat starts with. Remove `site.whatsapp` and all of these disappear. `site.linkedin` is the company page the LinkedIn icon in the footer links to. `site.address` is the office address: it shows on `/contact` and in the footer, links to Google Maps, and goes into the structured data. Its map link searches for the address; to point at an exact pin, add a `mapUrl` with the share link from Google Maps. With an address set, the structured data also marks the company as a local business (`ProfessionalService`). The panel Google shows beside search results (call, directions, hours) comes from a verified Google Business Profile, not from the site: create one at business.google.com with the same name, address, phone and this site's URL.

To add a service, add an entry to `services` in the content store. Its page, sitemap entry, share image and structured data are created from it, and it appears on `/services` and `/faq`.

## Pages

| Route | What it is | File |
| --- | --- | --- |
| `/` | Home: a preview of everything, with links onward | `src/app/page.tsx` |
| `/work` | What we build, one product at a time | `src/app/work/page.tsx` |
| `/services` | All five services and how they fit together | `src/app/services/page.tsx` |
| `/services/:slug` | One page per service | `src/app/services/[slug]/page.tsx` |
| `/process` | The five steps, with what the client gets and gives at each | `src/app/process/page.tsx` |
| `/about` | What the company holds to | `src/app/about/page.tsx` |
| `/faq` | Every question, grouped | `src/app/faq/page.tsx` |
| `/careers` | Open positions. Apply opens a form that is emailed to the company with the resume attached, plus an Aadhaar card if the applicant adds one (`/api/apply`). The files are not stored on the server | `src/app/careers/page.tsx` |
| `/vault` | Document vault: asks for an email, then shows one upload box for each document (10th, 12th, Bachelor's, Master's, Aadhaar, PAN) and emails the files to the company (`/api/vault`). The files are not stored on the server. The page is kept out of search results (`noindex` in the content store) | `src/app/vault/page.tsx` |
| `/contact` | The project brief form and what happens next | `src/app/contact/page.tsx` |
| 404 | | `src/app/not-found.tsx` |

The navigation links go to these pages, not to sections of the home page. The copy for each page is under `pages` in the content store and is served at `/api/content/pages`.

"Start a project" opens the brief in a dialog. On `/contact`, where the same form is already on the page, it moves focus to that form instead. Without JavaScript the button is a plain link to `/contact`.

Next.js keeps pages the visitor has left in the document, hidden, so going back is instant. Scripts that look elements up by selector must ignore those hidden pages; `SiteEffects` and `BriefDialog` already do.

Sections of the home page are in `src/components/sections/`. Styles are in `src/app/globals.css`.

Four components run in the browser: `Nav` (menu, hide on scroll), `HeroCanvas` (the animated background), `BriefDialog` (the form) and `SiteEffects` (scroll and hover effects). Everything else is rendered on the server.

## SEO

- Title, description, canonical URL, Open Graph and Twitter tags on every page, from the content API.
- `sitemap.xml`, `robots.txt` (blocks `/api/`) and a web manifest, generated by `src/app/sitemap.ts`, `robots.ts` and `manifest.ts`.
- Share images generated per page (`opengraph-image.tsx`).
- Structured data (`src/lib/seo.ts`): Organization and WebSite on every page; BreadcrumbList on every page below the home page; Service and FAQPage on service pages; FAQPage on `/faq` and `/process`; ItemList on `/services`; AboutPage and ContactPage on those pages. Each question is marked up on one page only.
- Unknown service addresses return a real 404 status (`src/proxy.ts`).
- Fonts are self-hosted through `next/font`, so there is no request to Google Fonts.

## Before launch

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain and rebuild.
- [ ] Replace the placeholder email `hello@fytechnologies.example` in `src/data/content.ts`. Until then the email is left out of the structured data.
- [ ] Set `BRIEF_WEBHOOK_URL` so briefs sent with "Send brief" arrive somewhere. Until then only "Send on WhatsApp" reaches you.
- [ ] Check that the phone numbers and the WhatsApp number in `site` are the ones you want public.
- [ ] Add the real company story to the About page (`pages.about.body` in `src/data/content.ts`): when it started, where it is based, who is on the team. The current text makes no claims about any of that.
- [ ] Add a phone number, address and social links to the Contact page if you want them shown. Only email is there now.
- [ ] Read through the page and service copy in `src/data/content.ts`. It is a first draft written without client names, numbers or testimonials, so add real ones where you have them.
- [ ] After deploying, submit `sitemap.xml` in Google Search Console and check the live site with PageSpeed Insights.
