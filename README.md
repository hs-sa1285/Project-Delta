# Project Delta

Single-page interactive program dashboard. Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion. Fully static, no backend.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

```bash
npx vercel
```

Or push to GitHub and import the repo at vercel.com — zero config needed.

## Before launch

1. **WhatsApp link** — replace `WHATSAPP_URL` in `lib/sessions.ts` with the real invite link (currently `#join`). Both CTA buttons read from it.
2. **QR code** — swap the placeholder box in `components/Cta.tsx` for an `<img>` of the generated QR once the link exists.
3. **Session content** — all program copy lives in `lib/sessions.ts` (`SESSIONS` array). Edit titles/covers/outcomes/insights there; nothing else needs touching.

## Structure

```
app/
  layout.tsx        fonts (Inter + IBM Plex Mono), metadata
  page.tsx          single page, owns active-session state
  globals.css       tokens, backdrop, focus/reduced-motion rules
components/
  Hero.tsx          headline, credentials, primary CTA
  Timetable.tsx     4-week interactive grid (left column)
  SessionDetail.tsx animated detail panel (right column)
  Cta.tsx           closing CTA + QR placeholder
lib/
  sessions.ts       typed session data + WhatsApp URL
```
