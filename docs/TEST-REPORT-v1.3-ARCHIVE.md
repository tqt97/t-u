# TU Wedding Experience v1.3.0 — Validation
Date: 2026-12-23 (Vietnam).

## Automated
- Next.js 16.5.3 production build passed, including all previous routes and media upload prepare/finalize route.
- TypeScript and ESLint passed.
- Vitest 29/29 in four files, including explicit local/production mode, storage protocol mocked fetch, effect schema, 9 themes, presets, backward compatibility, invitation/RSVP and gallery.
- Playwright: 18/18 across desktop Chromium + iPhone 13 Chromium emulation, including v1.2 guest workflows (RSVP, guestbook, QR token revoke, moderation, seating, check-in duplicate prevention, Photo Wall and CSV/XLSX); v1.3 saved design preset after reload, public local admin, IndexedDB 3 MB metadata fixture, seal click, actual 3D motion and cinematic shot switching and pause. 3 MB fixture is a binary storage test, not a valid video playback test.
- PGlite actual PostgreSQL: schema and incremental migrations run twice, validates v1.2 guarantees and v1.3 pending large media metadata row (90 MB). Storage-specific bucket DDL is conditionally skipped outside Supabase. Mocked Storage REST test verifies request protocol, not a hosted account.
- Explicit WEDDING_MODE=production without credentials smoke: /api/settings 503, /api/admin 503, /api/studio 401, /api/media/upload 403 (no silent local fallback).

## Manual browser checks
Closed invitation checked in 1440×900, 768×1024, 390×844, 320×568 and 844×390 landscape; no horizontal overflow, button visible, no portrait image elements and no requests to /images/, /music/, /video/ prior to opening. Actual motion showed hinged flap and raised card. Mobile hero rendered and shot switching verified. Inspected screenshots and corrected landscape card text overflow/alignment, flap overlap, mobile card width, contrast and background weight. Final landscape button bottom 243 px in 390 px viewport. Browser screenshots not shipped.

## Lighthouse
Lighthouse local production mobile audit of initial closed invite, synthetic simulated throttling: Performance 88, Accessibility 100, Best Practices 100, SEO 60 (noindex for demo), LCP 2.61 s, CLS .00354, TBT 379 ms. v1.2 previous local run was 97; v1.3's richer scene is costlier and these are not controlled A/B field measurements. Compressed/mobile-specific linen images and preloaded tiny paper texture. Initial score is not a measurement of opened hero FPS.
See LIGHTHOUSE-SUMMARY.json for raw metric summary.

## Remaining staging acceptance
No Vercel/Supabase deployment or live credentials supplied. Confirm actual signed upload/download, bucket quotas, range playback, DB/RLS/session/Turnstile and physical camera/browser permissions on real staging. Physical iOS Safari, Zalo webview and different hardware not tested. Local storage is browser scoped; no automatic data migration across browsers or into Supabase. PWA offline fallback only. Sample content remains fictional. Production credentials and real wedding details needed.
