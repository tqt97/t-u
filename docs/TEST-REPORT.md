# TU v1.4 validation report
Date: 2026-12-23 (Vietnam).

## Scope
The real WebGL opening uses Three.js r180 and WebGL2. Chromium tests use SwiftShader software rendering (actual WebGL API/scene, not a physical GPU). The default public cover deliberately stays CSS and triggers the Three.js module only after opening. The prior app/database routes, Studio, local/production modes and media paths remain in place.

## Automated
- TypeScript, ESLint and Next.js production compilation.
- Vitest 33 assertions in 5 test files: schema, migration defaults, timeline bounds/order, existing guest flows, storage/mode contracts.
- PGlite PostgreSQL repeatable schema/migrations and v1.3 storage metadata, RSVP/token, rate-limit, capacity, check-in and permissions. No v1.4 migration needed.
- E2E runs on desktop Chromium and iPhone 13 Chromium emulation (see results below), including old guest/admin workflows, indexed binary media, presets, CSS opening and cinematic switch/pause, real WebGL canvas creation/release and WebGL unavailable → CSS fallback.

## Manual checks
Tested actual WebGL2 renders on 390×844, 1440×900 and 844×390; inspected captured raised card, wax seal, shadows and landscape scene. Canvas removed after leaving opening. CSS cover has no early requests for portraits/music/film. Demo images and date remain placeholders.

## Remaining acceptance
Lighthouse covers first paint, not physical GPU performance or frame rate. WebGL2 capability, battery/thermal, hardware acceleration, physical iOS Safari/Zalo/Android devices and permission-based camera must be verified in real staging. Real Vercel/Supabase accounts and credentials were not supplied, so live Storage and production auth integration remain unverified. Use CSS/Instant mode on problematic devices. Browser-local data remains isolated to each origin/browser.

## Recorded execution results
- TypeScript, ESLint, production build: passed.
- Vitest: 33/33 tests passed; PGlite migration and DB checks: passed.
- Full Playwright run: 21/22 passed. Desktop software-rendered WebGL timed out waiting for Hero; mobile WebGL and remaining regression cases passed.
- After limiting renderer pixel budget and finalizing the crossfade, six targeted desktop/mobile tests: 5/6 passed, including both real WebGL opening/cleanup cases and both unsupported WebGL fallback cases. Desktop CSS-to-Hero timed out at the five-second assertion. Isolated retest with a 15-second Hero wait passed (15.5 seconds for the whole scenario including the five-second shot change). All 22 distinct scenarios passed across runs; the full final suite was not re-run as a single clean run.
- Responsive cover checks: five viewport sizes; no horizontal overflow, opening control inside viewport, no media requests before interaction.
- Lighthouse 13.9.1, mobile simulated throttling, local production build: Performance **98**, Accessibility **100**, Best Practices **100**, SEO **60** (demo intentionally noindex). LCP 0.92 s, CLS 0.0033, TBT 174 ms. See LIGHTHOUSE-SUMMARY.json for audit scope and metrics. This does not certify GPU animation FPS or field data.
