# Bowman Construction — Next.js

The complete Bowman Construction website, migrated from the original five-page HTML site to Next.js App Router. The local review now uses a brighter blue palette, Outfit typography, white and gold buttons, supplied no-filter photos, and the updated header film.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview, run `npm run build` followed by `npm run start`. In another terminal, run `npm run verify` to check that running build. Run `npm run typecheck` for TypeScript validation.

## Pages

All five pages are prerendered by Next.js. Their content and SEO metadata are present in the initial HTML.

| Route | Content |
| --- | --- |
| `/` | Home, header video, expanding services, featured work, family overview and FAQ |
| `/services` | Grading, paving/concrete, asphalt maintenance, seal coating and striping |
| `/our-story` | About Bowman Construction, Ron Bowman and his industry experience since 1995 |
| `/work` | Eight selected no-filter photographs of Bowman work and equipment, with category filters and photo viewer |
| `/contact` | Project inquiry form and direct phone links |

The original `.html` URLs permanently redirect to these routes, preserving query strings and browser fragments. Internal links use Next.js navigation.

- `app/`: routes, root layout, original stylesheet, metadata routes and 404 page.
- `components/`: shared navigation/footer, structured data and the client interaction boundary.
- `lib/`: SEO configuration and existing browser interactions with event/observer cleanup.
- `public/assets/`: original branding, licensed fonts, photographs, thumbnails and header video.
- `next.config.ts`: legacy URL redirects.

## Domain configuration

Set `SITE_URL=https://bowmancst.com` for production. Copy `.env.example` to `.env.local` for local configuration. Setting `SITE_URL` at build time configures canonical URLs, absolute social image URLs, organization/website/breadcrumb URLs, all five sitemap entries, and indexing together.

With `SITE_URL` blank, review builds send `noindex` metadata, disallow crawling in `robots.txt`, and leave the sitemap empty. Titles, descriptions, content and domain-independent structured data are still rendered. No localhost or guessed domain is published as the canonical address.

## Contact form

The Request Quote form submits to `/api/contact`, which validates the inquiry and sends it through SMTP.com. Set `SMTP_API`, `SMTP_CHANNEL`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` on the server. Production uses the authenticated sender `contactforms@citryn.com` and sends one notification to Bowman Construction at `info@bowmancst.com`. To change the destination, update `CONTACT_TO_EMAIL` and redeploy.

The form confirms submission after SMTP.com accepts the message. Email inquiries use the visitor's address for replies. Phone-only inquiries include the number in the message. Without credentials, the form directs visitors to call (661) 361-7840.

## Video and accessibility

The supplied “Bowman Construction Site.webm” replaces the original film; its opening 8.5 seconds containing the shovel-leaning sequence were removed. The video retains pause/play controls and a photograph fallback. It does not load with reduced-motion or data-saving preferences, and pauses when the header is out of view or the page is hidden. Existing keyboard service navigation, Escape-to-close menus, native FAQ details, gallery navigation, form labels, error focus and no-JavaScript content are preserved.

## Hosting

Deploy to a host that supports Next.js or a Node.js server running `npm run build` followed by `npm run start`. This application requires a Next.js deployment rather than a static-folder upload. The existing ChatGPT Sites HTML preview is a separate deployment and is not updated by pushing this migration branch.

Before public launch, confirm the phone number, contractor license, service area and company history with the client. The history is shown as industry experience since 1995, as requested.

## December 2026 local review

The supplied no-filter WebPs replace every displayed jobsite photo. Full-size files are copied unchanged; gallery thumbnails are resized without color adjustments. Photos and video have no tint, filter, or color overlay. Text sits below media to preserve legibility. The header film is 22.7 seconds after removing the opening shovel-leaning shot. Dedicated Kelly Trucking photographs have been removed and replaced with color photographs of Bowman’s crew, roller and paver. Separate grading, seal coating/striping and truck video clips remain pending source paths.

The gallery has been reduced from 56 photographs to eight selected views, removing photos of the worker indicated in the owner’s December 8 screenshots. Homepage and About Us photography was replaced accordingly, and featured work reduced to two photos.
