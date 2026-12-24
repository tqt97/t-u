# TU v2.0.0 — Haute Joaillerie test report

## Automated checks
- TypeScript and ESLint: PASS; Vitest 57/57 in 9 suites. Includes v2 timeline mapping and validation, legacy data upgrade, existing/new recipes, adaptive quality, sanitized theme package and storyboard.
- PGlite database integration: PASS (migrations, RSVP, anonymous access denial, rate limits, token/cap/revoke, seating and check-in).
- Next.js optimized production build: PASS, including final framing/background/recipe changes.

## Chromium regression
- Initial focused v2 tests: 6/6 passed (Desktop Chrome and iPhone 13 viewport/touch emulation in Chromium).
- Full 54-case regression before final visual refinement: 54/54 passed, 0 failed.
- Targeted rerun after background, material, recipe, and UI refinements: 14/14 passed, 0 failed (v2 timeline/comparison/theme import/export/quick recipe, storyboard, two WebGL assemblies, existing WebGL Canvas lifecycle and CSS fallback, legacy quick settings and Maison recipe). The entire 54-case suite was not rerun after the final visual/recipe refinement.

- Final camera-only build: 2/2 separate Gatefold and Heirloom browser tests passed, 0 failed.
- Prior regression covers all ten opening animations + direct entry, RSVP, admin, invite QR, local/live separation, guest media, moderation, seating, check-in, gallery, audio, and saved settings.
- Visual inspection at desktop 1200×800 and mobile 390×844 verified no horizontal overflow on the closed Gatefold and Heirloom. Initial WebGL frame revealed cropping and stage change; corrected fit distance and inherited stage background. Second visual review confirmed both wings and matching satin background; the box lid remained close to top edge so the final box camera has additional vertical margin. See final renderer checks.
- Only envelope, gatefold and heirloom use WebGL (explicit selection or eligible Auto; Eco and drag use CSS). No photo-scanned materials; these are simulated meshes and CSS layers.

## Lighthouse — isolated local production build, closed invitation
- Performance: 94/100 (first final-build run), 97/100 (repeat); other metrics below describe the repeat.
- Accessibility: 100/100
- Best practices: 100/100
- SEO: 60/100 (demo deliberately noindex)
- FCP: 0.91s; LCP: 2.57s; TBT: 47ms; CLS: 0.0002.
- See LIGHTHOUSE-SUMMARY.json for full summary.

## Remaining real-world validation
- This is Chromium emulation, not actual iOS Safari, Android or Zalo WebView. Vercel and hosted Supabase not deployed/tested here; GPU FPS and thermal performance on real hardware are not benchmarked.
- Use licensed wedding images/music, real wedding date/venue, verified QR/payment details and proper production credentials before distributing. Eight existing original instrumental demos retained; no new music.
- Local browser storage is not shared between guests. No SQL migration required for existing v1.3+ databases.
