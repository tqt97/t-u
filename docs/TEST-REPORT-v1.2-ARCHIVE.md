# QU Wedding Studio v1.2.0 — Validation report
Test date: 2026-12-23 (Vietnam).
## Automated
- Next.js 16.5.3 production build: passed (/, /admin, /studio, /check-in, /thank-you and API routes).
- TypeScript: passed. ESLint: 0 errors/warnings.
- Vitest: 22/22 passed (date/time, RSVP, token, metrics, validation, theme/media safety, CSV, import, seating).
- Playwright: 12/12 passed (six scenarios each on desktop Chromium and iPhone 13 emulation): original guest flow, API validation, administration/token/revoke, Studio publish & CSV import & seating & QR image decode/check-in, upload/Photo Wall moderation, Excel XLSX import.
- PostgreSQL WASM (PGlite): actual engine executed schema and v1.1/v1.2 migrations twice; validated RSVP upsert, token cap and revoke, rate limits, table capacity, duplicate check-in, batch import and anonymous access restrictions.
## Responsive walkthrough
320x568, 390x844, 768x1024, 844x390 landscape, 1440x900. No horizontal overflow on invitation, opened site or Studio. Landscape CTA adjusted from clipping to button bottom ~253px in 390px viewport. No couple image DOM element or request to /images/, /music/, /video/ before opening in every tested size. Normal motion: GSAP opened, hero visible and video readyState 4. Physical iOS Safari, Zalo and cameras not exercised.
## Lighthouse
Lighthouse 13.9.1, local production server, Chromium mobile lab audit of invitation before opening. Initial run performance 73; deferred GSAP/ScrollTrigger, Lenis and form/gift components until interaction. Final scores:
- Performance 97
- Accessibility 100
- Best Practices 100
- SEO 60 (demo intentionally noindex)
- LCP 763.614 ms, CLS 0.002052565, TBT 203.693 ms.
These are local synthetic results, not field Web Vitals or performance of the opened gallery. Environment/network, real media and Vercel deployment can change results. Analytics includes p75 on recent measurements, not guaranteed statistically representative.
## Release limits
Demo browser storage is not multi-device. Live Supabase and Vercel not connected; Turnstile and staff authentication need staging verification with real credentials. Camera requires browser permission and actual device; QR image decoding tested. Media limit 2 MB/file; localStorage quota applies; live PostgreSQL base64 storage intended for a small wedding, large real pre-wedding videos should use a separate storage/CDN. All prior placeholder wedding information, photos, video and gift details must be confirmed/replaced before release.
