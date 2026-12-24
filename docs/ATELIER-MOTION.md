# Atelier Motion v2.2 — Architecture and release notes

## Design decisions
Source baseline: original v2.1.0 ZIP SHA256 6a8fb4036181af7f737155f6d14867db9df3f407e20483583e0b319eabd8267b. Existing assets, routes and database migrations remain. No added dependencies, no new soundtrack. No sound effect when opening paper.

| Component | Responsibility |
|---|---|
| studio.ts, design-tokens.ts | additive defaults, global theme, split optical profile and intensity, unchanged local storage namespace |
| atelier.css | material appearance and composited paper hinges, static contact shadows, emboss, edge highlights; existing stage surfaces, not photographed or physically calibrated paper |
| usePhysicalGesture + atelier-motion.ts | captured pointer, directional drag progress, per-frame coalescing, commit velocity threshold, damped return on release, cancel on unmount |
| useOpeningTimeline | existing native CSS animation phase mapping, manual preview, configurable timing |
| WebGLInvitation | Three.js only for existing three modes; brightness changes key light, prior shadow and context disposal budget |
| WeddingExperience + guest-settings | neutral bootstrap until validated config, selected stage warming with bounded wait; decoration deferred, no hover body import; handoff only when scene completed and hero decoded or bounded fallback |
| CinematicHero | dual decoded slots, per-shot camera variables retained, manual navigation, existing storyboard and grade |
| AtelierLab | isolated CSS preview, snapshot current draft, one or seven covers sequentially, cancel on hidden, export frame stats; never mutates draft or published settings |
| QuickSettings | material controls and timeline preview, existing save/undo/replay and local-only gate |

## Additive settings
`effects.atelierDetail`: realistic (default) or heritage (previous optical appearance and instant cancel). `effects.atelierReturn`: 100–600 ms, default 280. `effects.atelierLight`: 0–100, default 70; controls key light and base optical gradient, not all secondary highlights. Zod supplies defaults on v2.1 imports, old theme package versions supported. No DB migrations. Local storage and IndexedDB stay the same; back up full configuration before upgrading; use same origin to retain previous values. Theme JSON V2 retains settings. Existing published contents stay in place.

## Interaction
1. Render neutral bootstrap; retrieve validated server/runtime settings. If local, migrate saved settings. No early default cover when override exists.
2. Resolve selected stage and wait at most 200ms for selected stage decode; optional paper grain warmup asynchronously. Render closed cover.
3. Start decorations 1 second after readiness, if permitted; suspend while opening/hidden. On drag use pointer capture; a short pull returns via normalized critically damped function. A committed pull resumes at mapped progress; keyboard/click unchanged.
4. On opening launch CSS or optional lazy GPU path; wait for decoded hero (bounded fallback) then fade the cover, release scroll lock. No added modal or foley.
5. Existing nine chapters, RSVP, guestbook, gallery, QR, admin, photo wall and thank-you remain.

## Performance Lab
RAF intervals are wall-clock intervals between callbacks, nearest-rank p95, filtered finite positive values. They estimate responsiveness but do not observe GPU present, frames dropped by compositor, Lighthouse or real-user INP. Run with tab foreground and no reduced-motion, disable CPU contention, run multiple times. Lab preview CSS only (not full route or GPU). The external benchmark runs full guest opening and handoff, both desktop/mobile viewports, 11 modes, with RFC-style JSON data. Real hardware and Vercel measurements are separate.

## Release gates
- Typecheck/lint/unit, build, PGlite, production fail-closed tests, Chromium desktop/iPhone-size emulation, Firefox and WebKit if available.
- Separate v2.2 golden screenshots to retain v2.1 baselines. Generate after intentional material change and re-run without update. Compare against old by looking at PNG files; do not overwrite historical snapshots.
- Lighthouse >95 target, not an asserted result. Re-run on Vercel mobile with production assets; inspect long tasks, LCP and INP; compare same browser, same environment, isolated runs. Optimize image/font pipeline and profile GPU on real Apple/Android devices next.
- Production settings mode is explicitly WEDDING_MODE=production. Use existing Supabase migrations and credentials, restrict admin with secret/password. Do not deploy default local write access for real wedding data. See deployment checklist.
