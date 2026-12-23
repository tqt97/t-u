# TU v1.6 — Test report
Date: 2026-12-24 (Vietnam)
## Verified 
- TypeScript, ESLint and production Next.js build passed. Final CSS positioning polish also compiled.
- Vitest: 39/39 in 6 suites, including Rose Couture defaults, 16 palettes, legacy migration with silent opening, design range validation, media files, storage and invitation contracts.
- PostgreSQL PGlite: schema and repeatable migrations, token/cap, atomic upsert, revoke, rate limits, anonymous denial, pending media metadata, table capacity and single check-in passed.
- First Playwright regression: 30/32 passed (both failed only because an ambiguous test locator matched HTML output status elements as well as the successful save message). Fixed selector, focused retest results below.
- Desktop and iPhone 13 mobile Chromium coverage: existing gallery, music, RSVP, guestbook, QR, seating, check-in, CSV/XLSX import, IndexedDB media, presets, theme/layout, real CSS/Three.js canvas, cleanup, fallback and touch/mouse drag. New tests cover live local setting changes, five covers, persistent save and replay, production-mode UI gating by API response and silent folio transitions.
- Responsive smoke: closed cover at 320×568, 390×844, 768×1024, 844×390 and 1440×900; no horizontal overflow, open button in viewport, no initial couple media/music/video requests. Visual inspection of desktop/mobile cover and ceremony suite. Final CSS moves the cover music button above the date.
- Original new MP3 verified with FFprobe: 45.035 seconds, 540778 bytes; verified background playback in first guest regression. Rose petal image 6750 bytes, alpha-preserving WebP. 
## Lighthouse 13.9.1
Standard headless mobile synthetic audit (no forced software ANGLE), before final minor CSS positioning polish: performance **97**, accessibility **100**, best practices **100**, SEO **60** (intentional noindex). LCP 0.920s, CLS 0.00212, TBT 185ms. Independent closed-cover audit, not measured opened-page animation FPS or field metrics. See LIGHTHOUSE-SUMMARY.json.
## Limitations
No actual Safari/iOS/Android/Zalo device testing or hosted Vercel/Supabase test: credentials not provided. Production-mode UI gating tested with a live-mode API fixture; remote authorization/storage tests remain staging requirements. Original AI-generated Vietnamese-style instrumental, not a licensed commercial Vietnamese vocal recording. Demo content and QR must be replaced/disabled before inviting guests. CSS 3D covers are stylized but tactile renderings, not a photoreal physics simulation.

## Final focused browser regression
6/6 passed on final production build (Desktop + mobile: local Quick Settings five covers → save/reload → ceremony → replay → Studio, live-mode fixture gating, silent folio). Thus all 32 distinct browser tests passed across the initial run and corrected focused rerun. The initial full-suite run was 30/32, not a single 32/32 run.
