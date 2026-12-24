# TU v1.9.0 — Maison Étoile test report

## Automated checks
- TypeScript: PASS (`npm run typecheck`).
- ESLint: PASS (`npm run lint`).
- Vitest: 50/50, 8 suites. Includes validation of all 11 entry modes, previous settings migration, coordinated recipes, preservation of wedding content and bounded failed-shot navigation.
- Database: PASS (`npm run test:db`), real PGlite migration replay, RSVP/token, anonymous access denial, rate limits, table capacity and check-in.
- Next.js production build: PASS after final CSS correction.

## Chromium browser regression
Desktop Chrome and iPhone 13 viewport/touch emulation in Chromium; 48 cases. Initial full run: 47 passed, 1 failed (mobile Hero pause click). The failure was a genuine UI regression: new shot-control region intercepted taps on the existing pause control. Moved shot controls above the pause button and fixed Studio preview position. See final targeted rerun below.
- The ten animated cover types passed the full open/handoff regression in desktop and mobile; direct entry passed separately.
- Local/live isolation, RSVP, QR, media uploads, guestbook, seating, check-in, theme persistence, audio, WebGL loading and cleanup, CSS fallback, and all four v1.9 focused cases passed in the initial test run.
- Screenshots inspected at 1200×800 and 390×844 for both Heirloom and Accordion: no horizontal overflow (0 px); visible foil, card geometry, CTA and settings controls. These are not real-device tests.

## Final targeted browser rerun
6/6 passed after moving the new Hero controls away from the old pause button (including both desktop and mobile configurations). Full regression result was 47/48 on the prior CSS, and the affected scenarios were rerun on the final build; the complete 48-case suite was not rerun after that final positioning-only correction.

## Lighthouse (mobile lab, local production build)
- Performance: 97/100
- Accessibility: 100/100
- Best practices: 100/100
- SEO: 60/100 (demo noindex)
- LCP: 2.57s, FCP: 0.91s, TBT: 43ms, CLS: 0.0002.
See LIGHTHOUSE-SUMMARY.json for audit metadata. This is not a Vercel or real-phone benchmark.

## Limits
- Existing sample photo, date, venue, demo QR and local storage still require replacement or production configuration. Eight original instrumental tracks retained.
- Browser tests emulate mobile Chromium, not actual iOS Safari/Zalo WebView. Supabase live service, real Vercel deployment, device FPS, battery and network reliability require staging and real-device checks.
- Only Wax Envelope uses Three.js; newer CSS 3D covers are simulated materials.
- Demo intentionally noindex; SEO lab score is not a production SEO result.
