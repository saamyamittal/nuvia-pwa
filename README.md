# nuvia PWA starter

A Next.js + TypeScript starter for the nuvia emotional wellness PWA homepage.

## Requirements
- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Included
- Responsive dashboard homepage
- Interactive mood check-in
- Check-in dialog
- Navigation shell for the six product spaces
- Design system in `app/globals.css`
- PWA web manifest

## Next implementation steps
1. Add real app icons and a service worker / offline strategy.
2. Add Supabase authentication and database migrations.
3. Persist check-ins and journal entries with explicit user consent.
4. Add the AI companion through a server-side API route with safety checks.

The current check-in is a frontend prototype: it does not send or persist journal content.

The starter also includes a basic service worker and SVG app icon. The service worker caches the app shell and same-origin GET responses; verify offline behavior on target browsers before production deployment. For broad store/device compatibility, add generated 192px and 512px PNG icons before release.
