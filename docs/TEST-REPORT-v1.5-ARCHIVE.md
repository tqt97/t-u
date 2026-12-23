# TU v1.5 — Test report
Date: 2026-12-24 (Vietnam)

## Verified scope
- Production compilation (npm run build), TypeScript and ESLint; 38/38 Vitest tests in 6 suites.
- PostgreSQL PGlite schema + replay migrations, token/capacity, revoke, rate limits, access denial, metadata and check-in. No new SQL migration.
- Full Playwright Chromium Desktop + iPhone 13 mobile emulation: **26/26 passed** in the clean serial run. Earlier parallel run was 23/26 (sticky preview intercepted controls; build overlap/timeout affected two desktop cases). Sticky preview fixed; all 26 scenarios then passed.
- Tests include real WebGL2 canvas render/cleanup with SwiftShader, unsupported context fallback, CSS motion, cinematic shot changes/pause, desktop mouse drag and CDP touch events on mobile, theme palette/layout/typography persistence, gift demo QR, guest RSVP/wishes, admin, token/QR/check-in, media IndexedDB, CSV/XLSX, presets.
- Final polish improves release easing and chunk-load fallback; focused regression results recorded below.
- Responsive visual inspection at 320×568, 390×844, 768×1024, 844×390 and 1440×900; no horizontal overflow, opening button within viewport, no image/audio/video requests before opening. Inspected closed Ivory and Rosewood cover and themed ceremony cards.
- Audio assets verified with FFprobe: 5 music tracks 23.8–36.2s, 3 original opening sounds ~1.23s. No copyrighted commercial recordings included. Demo QR generated from a text string rather than payment payload.

## Scope limits
Synthetic browser and software GPU, not physical iPhone/Safari/Android/Zalo or Vercel live. WebGL scene is procedural; CSS drag is a tactile approximation. Lighthouse is closed-cover performance only, not physical GPU FPS or field Core Web Vitals. Hosted Supabase Storage/Auth and account-specific Vercel settings not tested, credentials not supplied. Demo photos/date/address and bank data must be replaced before distributing.

## Final polish verification
- Final production build, TypeScript and lint passed. Focused WebGL, unsupported fallback and drag regression: **6/6 passed** on final source, after full 26/26 regression earlier.
- Final screenshot smoke across all five viewports again passed. Selected Mãi bên nhau demo and paper Foley requested only after click, audio playback readyState=4, paused=false, error=null.

## Lighthouse 13.9.1
- Final standard headless mobile synthetic test: Performance **100**, Accessibility **100**, Best Practices **100**, SEO **60** (intentional demo noindex). LCP 1.216s, CLS 0.00434, TBT 45.5ms.
- Forced ANGLE SwiftShader runs: preliminary Performance 61 and final 67, each with ~8.5s simulated unattributable long task; final LCP 0.917s, CLS 0.00434, TBT 8574ms. Do not present the standard score as a guarantee on low-power/forced software graphics. The standard audit avoids explicitly forcing software ANGLE; both are retained. See LIGHTHOUSE-SUMMARY.json.
