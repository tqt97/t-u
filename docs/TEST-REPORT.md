# TU Wedding Experience v2.2 — Atelier Motion
## Release verification · 2026-12-24
Source: exact v2.1.0 ZIP, SHA-256 6a8fb4036181af7f737155f6d14867db9df3f407e20483583e0b319eabd8267b. Node 24.24.0, npm 11.21.3, Next 16.5.3. Local Linux container. All original source entries remain, eight demo MP3s byte-identical; no new music, SQL migration, runtime dependency or secret.

### Audit findings and changes
| Finding | Action / validation |
|---|---|
| Short pull previously reset immediately | Normalized damped return, bounded configurable duration, cancellation on pointer loss; add unit and live browser tests |
| First-load default stage preload may be wrong | Remove unconditional image preload; choose saved theme and texture before cover render, bound stage wait at 200ms, warm grain asynchronously |
| Incidental desktop hover could evaluate the entire wedding body | Remove hover import; schedule body load at opening, defer petals by 1s |
| Surface look too uniform | New optical gradients, layered edges, wax highlights, staggered hinge choreography, per-style settling, adjustable light. Initial visual check found gray grain overriding pink; corrected blend to preserve palette and regenerated goldens. This is simulated optical material, not product photography. |
| Studio lacked live performance comparison | CSS preview rAF metrics for one/all seven, cancellation, export; no settings side effects |
| Lighthouse target was not a release gate | Add performance:gate script, default 96. Actual report fails; no claim of passing. |
| Production auth missing credentials | Fail closed (503 settings / admin); with temporary valid auth and no DB, six expected guards pass. No changes to existing production auth/RLS. |

### Results
| Suite | Result |
|---|---|
| TypeScript final build / typecheck | PASS |
| ESLint final | PASS |
| Vitest final | 66/66 across 11 files |
| Next.js final production build | PASS |
| PGlite existing database schema and repeatable migrations | PASS |
| Chromium complete legacy + Atelier suite before final tint/texture correction | 60/60 across desktop and mobile viewport |
| Chromium focused after correction | 14/14 focused cases (desktop and mobile viewports) |
| Chromium + Firefox cross browser after correction | 4/4 (2 Chromium, 2 Firefox) |
| WebKit attempted (pre-correction build) | Not runnable — missing libgtk-4-1 and libgraphene-1.0-0, 2 tests launch failure; no Safari claim |
| Final Firefox visual regression | 2/2 suite, 19 screenshots; created new goldens then reran without updating, reviewed key screens |
| Production fail-closed guard with temporary auth | 6/6 (no real Supabase keys) |
| npm audit --omit=dev | 0 known vulnerabilities at run time, lockfile dependencies unchanged |
| External Firefox full invitation benchmark | 22 measurements including direct; see opening-benchmark.json and OPENING-BENCHMARK-v2.2.md |
| Asset continuity | 8/8 bundled MP3 files byte-identical; no real personal bank details or commercial music added |
| Lighthouse default mobile synthetic | See LIGHTHOUSE-SUMMARY.json. Target >95 NOT met; no actual Vercel deploy or device test. |

### Performance limitations
The browser lab uses headless Chromium and Firefox, and the first final Lighthouse run as well as CSS opening benchmark overlapped regression runs. Unattributed blocking dominates Lighthouse, but cannot be attributed solely to infrastructure. Score does not validate 60fps, CPU/GPU profiles, real phone performance or INP. Full opening CSS benchmark p95 varies materially, especially software-rendered desktop viewports; some results are worse than v2.1 under different load. Do not label this production-performance-verified. Use an isolated benchmark and real iPhone, midrange Android, desktop Chrome; inspect profiler, decode and composition and enforce release gate. Demo intentionally noindex, which explains SEO audit penalty. The sample photos, dates, location and QR must be replaced before publishing.

See raw logs and Lighthouse JSON in reports-v2.2, previous v2.1 reports archived without rewriting. 

### Isolated final Lighthouse run
Performance **67**, Accessibility **100**, Best Practices **100**, SEO **60**. LCP 2572 ms, FCP 915 ms, TBT 3704 ms, CLS 0.000208. This run had no parallel regression work. Prior candidate and concurrent final results are retained for transparency.
