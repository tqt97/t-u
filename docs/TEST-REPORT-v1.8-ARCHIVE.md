# TU v1.8.0 — Test report

## Final local build
- TypeScript: PASS (`npm run typecheck`).
- ESLint: PASS (`npm run lint`).
- Vitest: 46/46 passed, 7 suites. Palette coverage, contrast, schema migration, design presets, silent opening, cover/engine fallback, data storage and music catalogue metadata.
- Database: PASS (`npm run test:db`), PGlite SQL migration replay, atomic RSVP, invite cap/token/revoke, rate limit, anonymous access denial, seating capacity and check-in.
- Next.js optimized production build: PASS (`npm run build`).
- Both added generated tracks: original 42.000s stereo PCM; valid MP3 42.031s including encoder padding, 588843 bytes each; decoding passed, no clipped input peaks (−6.3 and −6.2 dBFS). No commercial recordings included.

## Actual desktop/mobile Chromium
Initial full regression: 40/44 cases passed; four assertions timed out waiting for deferred body after interaction (guestbook desktop; invite/RSVP desktop; ceremony reopening desktop/mobile) with a 5-second assertion budget during concurrent lab load. The final test configuration uses a 12-second asynchronous assertion budget and 60-second test timeout; no fixed sleeps were added. Final targeted regression result below.

## Visual review
Checked default Sunlit Rosé entrance in actual Chromium screenshots at 320×568, 390×844, 1440×900, and 844×390; document scroll width matched viewport at all four sizes. Mobile-first cover displayed, addresses and guest details remain sample data. Landscape wax lettering subsequently scaled to fit seal. The eight fresh palettes have paper/background contrast of at least 4.5:1 for ink, primary and muted text tokens (unit-tested; not a full WCAG audit of every custom color).
- WebP: desktop 36,070 bytes; mobile 12,202 bytes.
- Original theme does not paint before the saved settings resolve (existing test).
- Previous browser checks exercised real WebGL canvas, adaptive CSS fallback, cinematic hero transition, interactive drag, local uploads, QR, admin, Studio, import, check-in, and all arrival styles.

## Production scope
Local production build only. Vercel hosting, real Supabase auth/storage/limits and iOS Safari/Zalo/low-end physical Android not tested. Use deployment checklist and replace all placeholder couple media, event dates, addresses, bank details and fake QR before publication. Demo remains noindex by design. Performance varies by device and network; no guarantee of 95 on every device.

## Final targeted retest
10/10 passed (1.4 minutes, sequential):
- Desktop + mobile: invitation/music/gallery/RSVP/guestbook; admin QR/token/cap/moderation; five-cover Quick Settings persistence and ceremony reopening; all eight interactive arrival animations and decoded hero handoff; Sunlit collection/finish/camera persistence through Studio and licensed-music catalogue (including selecting and playing the new instrumental).
- All four previously timed-out cases passed on the final build. Across staged full and targeted runs all 44 scenarios passed at least once; a fresh single full run of all 44 on the last audio/CSS build was not performed.

## Lighthouse (local production, isolated)
- Performance 96/100; accessibility 100/100; best practices 100/100; SEO 60/100 (intentional noindex in demo).
- LCP 2.57 s; FCP 0.91 s; TBT 120 ms; CLS 0.0002. Initial concurrent audit measured 72 performance; isolated result above is the relevant lab baseline.
