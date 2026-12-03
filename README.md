# GIRLS CHRISTMAS

A mobile-first invitation and dish sign-up for Ali’s Girls Christmas party. Saturday, December 12, 2026, 4:00 PM. Christmas jammies.

The page is designed around a 390px-wide phone. On a larger screen it sits as a single cream invitation on a blush background.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

With no Redis credentials, dishes are stored in `data/dishes.json`. That file is created on the first claim and is gitignored. The list starts empty.

## Environment variables

| Name | Purpose |
| --- | --- |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token |
| `NEXT_PUBLIC_SITE_URL` | Optional. Public site URL for Open Graph links, such as `https://your-domain.example` |

Copy `.env.example` to `.env.local` for local Redis. Both Upstash variables must be set, or neither. They are read from the environment only.

All Redis keys use the prefix `girls-christmas-2026` (the dish list is `girls-christmas-2026:dishes`), so this app will not read another project’s keys in a shared database.

On Vercel production and preview, the filesystem is not a safe place to keep sign-ups. Deploy with both Upstash variables set. You can create a database at [Upstash](https://upstash.com) or add the Upstash integration from the Vercel Marketplace, then paste the REST URL and token into the project’s environment variables.

## Edit the party

Change copy, the address, the schedule, and the “what we still need” targets in [`src/config/event.ts`](src/config/event.ts). The page reads from that file.

`dishes.categories[].target` is how many claimed dishes make a category feel covered. The hint is based on those counts. A target of `0` (Other) is never requested. Do not seed dishes in the config or in `data/dishes.json` — Ali claims her own dish on the live site, the same way guests do.

Someone who claims a dish gets a secret token stored in that phone’s `localStorage` (`girls-christmas-2026:claims`). Edit and remove only work on that phone. The token is not included in the public list.

## QR code

After the site is deployed:

```bash
npm run qr -- https://your-domain.example
```

That writes `girls-christmas-qr.png` in the current directory (gitignored).

## Deploy on Vercel

1. Push this repo and import the project in Vercel. Framework preset: Next.js.
2. Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for Production and Preview.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to the public URL once you have a domain.
4. Deploy. The invitation is static; `/api/dishes` reads and writes Redis on each request.

The site sends `noindex` so a home address is less likely to show up in search. Open Graph tags still unfurl when the link is shared. Remove `robots` in `src/app/layout.tsx` if you want the page indexed.

## Scripts

- `npm run dev` — local dev server
- `npm run lint` — ESLint
- `npm run build` — production build
- `npm run qr -- <url>` — QR code PNG for the live URL
