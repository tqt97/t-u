# TU v1.7 — Test report
Date: 2026-12-24 (Vietnam)
## Compilation and contracts
- TypeScript, ESLint, 42/42 Vitest tests in 7 suites and production Next.js build passed.
- Database: PGlite PostgreSQL schema and repeatable migrations, token/cap, atomic upsert, revoke, rate limits, anonymous denial, pending media metadata, table capacity and single check-in passed. No new migration.
- Unit test covers 19 themes, all nine entries, schema migration of prior designs, adaptive engine policy, explicit Three.js, constrained/touch and save-data preferences.
## Real browser regression
- Full Chromium desktop + iPhone 13 emulation regression on v1.7 feature-complete build: 38/38 passed (including all eight interactive entries with real motion, direct no-autoplay, and delayed API saved-theme no-flash).
- Subsequent targeted run after stage decode and material changes: 14/16. Both failures were a strict selector matching Next.js route announcer as well as the actual error paragraph; the failure state itself was shown correctly. Selector scoped to neutral bootstrap and rerun on final build.
- Legacy coverage: gallery, music, RSVP, wishes, QR, imports, seating/check-in, local media, moderation, theme/presets, CSS and actual Three.js canvas/cleanup, unsupported fallback, pointer drag, cinematic transitions.
- Desktop + mobile visual review: eight interactive cover styles, 320×568, 390×844, 768×1024, 844×390 landscape, 1440×900. Corrected gray envelope/vellum material and tablet music/date overlap; final layout smoke below.
## Limitations
- Browser emulation and software GPU, not physical Safari/iOS/Android/Zalo or field performance.
- Production mode UI gating tested with API fixtures; actual hosted Vercel/Supabase credentials unavailable. Production deployment must be verified using the checklist.
- Opening materials are procedural CSS/Three.js with photo-style fabric texture, not photoreal physics. Motion smoothness depends on hardware and browser; no fixed device FPS guarantee.
- Photo, time, date, location, payments/demo QR and music choices remain sample data; replace/verify rights before distributing wedding invitations.

## Final release browser run
10/10 passed on the final production build after the selector correction and the final hover/curtain alignment polish. All 42 distinct browser scenarios passed across the full 38-test run and focused final runs (not a single 42-test run). The final run includes desktop and mobile no-flash, all eight animated arrival styles, direct entry, new Quick Settings persistence and API failure retry.

## Final performance and responsive results
- Synthetic Lighthouse 13.9.1 mobile, standard headless Chromium, final build: Performance **97**, Accessibility **100**, Best Practices **100**, SEO **60** (intentional demo noindex). LCP 2.442 s, FCP 0.919 s, CLS 0.000191, TBT 120.5 ms. Before early preload optimization: 94, LCP 2.536 s, TBT 193.7 ms. v1.6 recorded 97 with faster LCP but had the default-to-saved-theme flash. The v1.7 neutral bootstrap prioritizes correctness; it deliberately waits for config/material instead of painting the wrong invitation.
- Final clean Chromium check: one /api/settings request (early fetch preload reused). API sends Cache-Control: no-store; preloads do not mount any theme; mobile/desktop default satin assets preload conditionally.
- Gatefold RAF sample, identical animation code before final preload-only optimization, 390×844 touch emulation, 2.4 s, no artificial CPU throttle: 142 callback intervals, median 16.7 ms, p95 16.8 ms, max 33.4 ms, no observed long tasks in sample window. This is not a measurement of compositor or physical screen FPS; no universal 60 FPS guarantee.
- Final visible viewport smoke: 320×568, 390×844, 768×1024, 844×390, 1440×900; no horizontal overflow, opening button visible, no music/date overlap, correct satin background. Previewed all eight interactive entries after material and curtain centering fixes.
- Final preload-only build confirmed compile and 10/10 focused browser tests: delayed settings no-flash, API failure, direct entry, live-mode ignores local storage, and new Quick Settings controls on desktop/mobile.
