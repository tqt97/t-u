# TU v2.1.0 — test & benchmark report
**Date:** 2026-12-24 (Asia/Ho_Chi_Minh)  
**Base:** retained v2.0 workspace, existing media, Supabase SQL and local data keys.  
**Environment:** Node 24.24, Linux Debian 13, Next.js 16.5.3 optimized production build. Headless Chromium 158 and Firefox 162; mobile tests are viewport/device emulation, not actual hardware.

## Automated gates

| Gate | Observed outcome |
|---|---|
| TypeScript, ESLint | Pass |
| Vitest | 63 tests / 10 files passed (57 historical plus 6 new) |
| PGlite integration / repeatable migrations | Pass: tokens, cap, atomic upsert, revoke, rate limit, anonymous denial, media metadata, table capacity, single check-in |
| Next.js production build | Pass |
| Functional Chromium baseline | 56/56 pass on desktop and emulated iPhone 13 (2.7 min) |
| Cross-browser smoke | Chromium 2/2, Firefox 2/2 |
| WebKit | **Blocked at browser launch** for both tests: libgtk-4-1 and libgraphene-1.0-0 missing. The browser downloaded, but host dependency installation was unavailable. Not a test of app behavior, no Safari certification. |
| Production guards (without real Supabase credentials) | 6/6 pass: settings 503; Studio/admin unauthenticated 401; unauthorized publish/media upload and cross-site login 403 |
| Visual regression | 19 PNG baselines, two scenarios (seven desktop paper covers, mobile cover/hero/ceremony, nine desktop chapters). Initial capture and independent comparison passed. Masked countdown digits on date snapshot. |

### Key regression cases

- Legacy theme, local setting key, presets, draft publish isolation, Undo/Redo, quick visual sample.
- Cover before portraits, configuration-first boot, settings failure remains neutral, direct arrival, 10 animated entries, keyboard/tap/drag, reduced motion, CSS and on-demand Three.js canvas + cleanup.
- Gallery, RSVP/guestbook, token caps, QR invite creation and check-in, photo wall, large IndexedDB media, seating, Excel import, moderation and demo QR labeling.
- Studio theme export/import, per-shot director, material settings, audio control and licensed track list.

## Opening benchmark (Firefox software-rendered headless)

Run `npm run benchmark:opening` against an optimized build on port 3003. Test 11 entry types at 1280×900 and 390×844; 10 animated paths use CSS, configured 2.4s and .55s handoff. Direct measures navigation to initial hero visibility, not the same event as animated cover removal. Frame intervals are **RAF intervals**, not independently measured GPU presentation FPS. All covers reached content; sample conditions differ from real devices.

| Mode | Desktop handoff ms | Desktop P95 frame ms | Mobile handoff ms | Mobile P95 frame ms |
|---|---:|---:|---:|---:|
| gatefold | 3130 | 133 | 3107 | 33.4 |
| ribbon | 3048 | 50.4 | 3040 | 17.2 |
| vellum | 3109 | 67.5 | 3041 | 17.2 |
| folio | 3068 | 83.6 | 3048 | 33.2 |
| envelope | 3043 | 116.9 | 3051 | 34.2 |
| heirloom | 3093 | 99.9 | 3050 | 33.2 |
| accordion | 3040 | 67.5 | 3057 | 33.3 |
| curtain | 3050 | 33.2 | 3027 | 17.2 |
| monogram | 3072 | 66.7 | 3044 | 17.2 |
| portrait | 3048 | 17.3 | 3045 | 17.2 |
| direct | 388 | — | 294 | — |

The mobile viewport generally held ~17–34ms P95 intervals, while several desktop CSS 3D covers had much longer frame intervals in headless software rendering (Gatefold worst 133ms). This is a measurable remaining performance limitation: **cannot claim 60fps across all hardware**. Use Eco or a simpler entry on constrained devices. Validate CSS and GPU paths on real iOS/Android/desktop GPUs. Three.js paths were functionally exercised in Chromium, not individually scored in this benchmark.

## Lighthouse

See machine-readable `LIGHTHOUSE-SUMMARY.json`. Previous v2.0 score is archived rather than presented as this release's measurement. SEO for demo intentionally remains noindex. First v2.1 run uncovered an accessible-name issue on the decorative signature; fixed by giving it an appropriate semantic role. The first performance run had a large unattributed main-thread task; repeated after rebuild to distinguish run variability from the design.

## Limitations

- Photoreal appearance is simulated with existing still textures and CSS/Three.js material shading, not scanned stationery or a full rigid/cloth-body simulation. GPU supported for three covers; all seven paper covers have CSS 3D.
- Drafts and undo history are browser-local/in-memory respectively, not server-synchronized. Production stale-publish check is optimistic rather than atomic CAS.
- No live Vercel deployment or real Supabase project, iOS Safari, Zalo WebView, physical device or external penetration test. Real staging remains required.
- The eight previous original demos were preserved; unused legacy synthesis helpers removed from this package. No protected commercial recording bundled or new track generated.

### Final follow-up
- Fixed actual audio state issue discovered in new test: changing source now derives playing status from the current source key rather than relying on an old pause event. Rebuild passed; **6/6** targeted Chromium cases (2 audio + 2 draft + 2 guest invitation workflows) passed.
- Final semantic-role build: visual comparison **2/2** scenarios with **19** snapshots passed; audio state change has no effect on static visual rendering.
- Lighthouse repeated: Performance 65, 66 and 65 after fixes; Accessibility 100, Best Practices 100, SEO 60. LCP ~2.56–2.58s. Same-environment control using untouched v2.0 source scored 67 Performance with similar unattributed long task (TBT ~3842ms). Historical v2.0 94/97 figures came from another host/session. **95+ is not verified** on this environment; investigate on actual deployed site/devices.

### Dependency audit
The first `npm audit --omit=dev` found three reported dependency entries (two high, one moderate) involving ExcelJS transitive unzipper and uuid. Kept ExcelJS 4.4.0 and pinned its transitive versions to unzipper 0.12.5 and uuid 11.1.1 in npm overrides and lockfile. Re-run reported **0 vulnerabilities** for production dependencies. This only reflects the configured npm advisory database at test time; it is not a guarantee of application security. Raw final audit in `NPM-AUDIT-PRODUCTION.json`.
Final dependency patch uses the ExcelJS browser distribution to avoid importing Node-only optional S3 modules in the client/SSR bundle. Final optimized build passed; **4/4** targeted cases (XLSX import and audio on desktop/mobile) passed with the patched dependency lockfile. The importer additionally bounds file size to 5 MB and first-sheet data rows to 250. 
