# Bowman Construction — Next.js

The complete Bowman Construction website, migrated from the original five-page HTML site to Next.js App Router. The website uses white content sections balanced by dark brand sections, uppercase lettering, restrained blue accents, Barlow Condensed display type and Outfit body type, supplied no-filter photos, and the updated header film.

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
| `/` | Home, header video, service overview, featured work, family overview and FAQ |
| `/services` | Grading, paving/concrete, asphalt maintenance, seal coating and striping |
| `/our-story` | About Bowman Construction, Ron Bowman and his industry experience since 1995 |
| `/work` | Eight selected no-filter photographs of Bowman work and equipment, with category filters and photo viewer |
| `/contact` | Project inquiry form and direct phone links |

The original `.html` URLs permanently redirect to these routes, preserving query strings and browser fragments. Internal links use Next.js navigation.

- `app/`: routes, root layout, shared stylesheet, metadata routes and 404 page.
- `components/`: shared navigation/footer, structured data and the client interaction boundary.
- `lib/`: SEO configuration and existing browser interactions with event/observer cleanup.
- `public/assets/`: original branding, licensed fonts, photographs, thumbnails and header video.
- `next.config.ts`: legacy URL redirects.

## Domain configuration

Set `SITE_URL=https://bowmancst.com` for production. Copy `.env.example` to `.env.local` for local configuration. Setting `SITE_URL` at build time configures canonical URLs, absolute social image URLs, organization/website/breadcrumb URLs, all five sitemap entries, and indexing together.

With `SITE_URL` blank, review builds send `noindex` metadata, disallow crawling in `robots.txt`, and leave the sitemap empty. Titles, descriptions, content and domain-independent structured data are still rendered. No localhost or guessed domain is published as the canonical address.

## Contact form

The Request Quote form submits to `/api/contact`, which validates the inquiry and sends it through SMTP.com. Set `SMTP_API`, `SMTP_CHANNEL`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` on the server. Use `ron@bowmancst.com` as the primary recipient and set `CONTACT_BCC_EMAIL=citryn.contactforms@gmail.com` to send a blind copy. Redeploy after changing these settings.

Set `CONTACT_FROM_EMAIL` to an address on a domain authenticated in SMTP.com. The existing sender is `contactforms@citryn.com`. Verify `bowmancst.com` in SMTP.com before switching the sender to `ron@bowmancst.com`.

The form confirms submission after SMTP.com accepts the message. Email inquiries use the visitor's address for replies. Phone-only inquiries include the number in the message. Without credentials, the form directs visitors to call (661) 361-7640.

## Video and accessibility

The supplied “Bowman Construction Site.webm” replaces the original film; its opening 8.5 seconds containing the shovel-leaning sequence were removed. The video retains pause/play controls and a photograph fallback. It does not load with reduced-motion or data-saving preferences, and pauses when the header is out of view or the page is hidden. Service-specific quote links, Escape-to-close menus, native FAQ details, gallery navigation, form labels, error focus and no-JavaScript content are preserved.

## Hosting

Deploy to a host that supports Next.js or a Node.js server running `npm run build` followed by `npm run start`. This application requires a Next.js deployment rather than a static-folder upload. The existing ChatGPT Sites HTML preview is a separate deployment and is not updated by pushing this migration branch.

Before public launch, confirm the phone number, contractor license, service area and company history with the client. The history is shown as industry experience since 1995, as requested.

## December 2026 local review

The supplied no-filter WebPs replace every displayed jobsite photo. Full-size files are copied unchanged; gallery thumbnails are resized without color adjustments. Photos and video have no tint, filter, or color overlay. Text sits below media to preserve legibility. The header film is 22.7 seconds after removing the opening shovel-leaning shot. Dedicated Kelly Trucking photographs have been removed and replaced with color photographs of Bowman’s crew, roller and paver. Separate grading, seal coating/striping and truck video clips remain pending source paths.

The gallery has been reduced from 56 photographs to eight selected views, removing photos of the worker indicated in the owner’s December 8 screenshots. Homepage and About Us photography was replaced accordingly, and featured work reduced to two photos.

## December 11 design refresh

The hero now leads with the Bowman Construction name. All displayed lettering uses uppercase, and text decorations have been removed, including current-page and hover underlines. The address, 21215 Kratzmeyer Rd, Bakersfield, CA 93314, appears on Contact and in the shared footer with map links, and is included in the organization schema. Quote links from the service overview select the corresponding service on Contact.

The service overview shows a road-paving operation. Incorrect grading and seal-coating images have been removed. The owner will provide the dirt-moving and seal-coat application photos; those service photographs remain pending. The original paving images are preserved in the asset folder.

## December 11 follow-up revision

Restored the supplied metallic gray SVG in the header and footer. Content sections use white backgrounds with dark lettering, balanced by a dark header, company section and footer. The homepage title is smaller. Removed service-link arrows, the service ribbon, the homepage “From The Ground Up” introduction and its supporting copy, the paving caption, and the oversized footer wordmark. Grading and seal-coat photographs remain pending from the owner.
