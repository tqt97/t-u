# Changelog

## v2.2.0 — Atelier Motion

- Seven CSS invitation motion curves, spring-like interrupted return and optical paper/satin/velvet/vellum surfaces respecting palette tint. Existing Three.js light intensity control for three scenes.
- Local Quick Settings frame scrub and optical controls; Studio Performance Lab with cancellable per-cover rAF statistics and JSON export.
- Add backwards-compatible effects defaults; no SQL migration or storage-key change. Keep existing music and media without modification.
- Defer decoration, avoid eager hover imports and unused default texture preload; prioritize chosen arrival texture; begin loading wedding body after animation frame.
- New unit and E2E tests and separate Firefox visual baseline set. Reports record real lab limits, including Lighthouse >95 target not met if measured below it.

## v2.1.0 — Maison de Lumière

- Four luminous palettes, new default theme, TU signature and coordinated typography, stationery cards and reply slip.
- Shared directional physical gesture engine with coalesced writes, calibrated material profile, opt-in WebGL crossfade and refined layered paper for all seven CSS paper styles.
- Native audio fade, source-generation cancellation, director loop and first-frame-aware preloading; deferred lightbox image rendering.
- Local Quick Settings visual preview and undo/redo. Studio browser-persistent drafts, published-vs-draft status, bounded history, stale-base check.
- Connection/visibility/reduced-motion runtime budgets and bounded idle frame sampling.
- Request byte limits, stricter session expiration, dot-segment validation, fail-closed production smoke script and permissions header. Pin patched ExcelJS transitive unzipper/uuid; production npm audit found 0 known entries.
- New unit, cross-engine, screenshot regression, benchmark and guard suites; no SQL migration or runtime dependency added. All previous configuration keys remain compatible.

## v2.0.0 — Haute Joaillerie
- New lit mesh assemblies for gatefold and presentation box, upgraded physical material roughness, sheen, foil and paper edge depth across CSS and WebGL.
- Timeline editor with validated phase boundaries, scrub, playback and native animation speed mapping. WebGL uses the same piecewise time mapping.
- Per-shot storyboard with reordered sources, duration, motion, focus and fade settings.
- A/B design snapshots, synchronized scrub and apply; portable versioned Wedding Theme JSON with legacy import.
- Auto/Premium/Eco runtime policy, Quick Settings material/quality controls. No new runtime deps, no SQL migration, existing settings and music retained.

## v1.9.0 — Maison Étoile
- New Heirloom Box and Accordion invitations; 11 entry modes, 7 physical. Gesture-based scrubbing and release for all physical paper covers.
- Four coordinated recipes; configurable stage light, hero focal position, optional manual shot controls and ordered cinematic shots.
- Studio device preview, opt-in Hero preview, Quick Settings jump navigation and shared recipes.
- Bounded failed-shot traversal and two decoded Hero slots; no additional runtime dependency or music download.
- Backward-compatible configuration, existing audio and workflows retained; no SQL migration.

## v1.8.0 — Sunlit Couture
- 8 new luminous palettes, bright photographic satin stage (responsive WebP), coordinated controls and theme application.
- Material finish, camera modes, refined gatefold/ribbon choreography, light theatre, enhanced portrait and monogram.
- 2 new hero camera directions and configurable dissolve, reduced default vignette.
- Quick Settings fresh collection and 12-song Vietnamese metadata catalogue with licensed upload; two new original Vietnamese-inspired instrumental demos and a refreshed default track.
- Compatible local/live settings, all previous presets/features retained; no SQL migration.

## v1.7.0 — Haute Couture
- Configuration-first neutral bootstrap: no original-theme or original-cover flash, selected stage decode with bounded timeout and production fail-closed retry.
- Refined five physical stationery covers with layered foil, richer material, hinge/back panels, cast contact shadows and smoother CSS transform timeline.
- Grand Theatre (full-screen curtain), Monogram Lumière, Portrait Première, Direct Editorial.
- 19 coordinated themes, satin photo backdrop with separate mobile WebP, configurable three stage surfaces and three motion profiles.
- Quick Settings groups physical/nonphysical choices and adds paper, body font, density, camera motion/intensity and handoff controls.
- Adaptive CSS-first auto envelope for touch/low-resource devices, explicit Three.js retained; WebGL pixel/shadow/normal-update optimization.
- Deferred body mount, decode-gated handoff and serialized slot-specific cinematic transitions. No new SQL migration.


## v1.6.0 — Rose Couture
- Default soft rose/plum/rose-gold palette, 16 coordinated themes and five selectable opening covers.
- Four distinct CSS 3D stationery animations plus legacy Wax Envelope WebGL/drag.
- Local-only Quick Settings with live preview, save/undo/replay, theme/type/ceremony/hero/petals/music editing and media upload.
- Two face-like stationery ceremony cards, high-contrast text, accessible icon-only music jewel.
- Original AI-generated Vietnamese-style instrumental ballad and compressed transparent rose petal texture.
- Removed all opening sound playback and packaged Foley; old settings migrate silently. No new SQL migration.
- Regression tests for local/live gating, cover switching, silent animations and settings persistence.


## v1.1.0
- Tactile envelope, CSS glint, petals and muted MP4 hero with reduced-motion fallback and pause.
- Gesture gallery with thumbnails.
- Gift cards, no fake bank details; dedicated thank-you route and automatic RSVP closure.
- Private 256-bit tokens, separate cap per invitation, QR PNG and token rotation/revoke.
- Admin demo dashboard and live password session, metrics, search, CSV export, wish moderation.
- Supabase migration, atomic RSVP RPC, minute buckets, no-referrer headers.
- Unit, browser and SQL engine tests; deployment and migration docs.

## v1.0.0
- Original nine-chapter wedding experience, envelope, countdown, music, album, demo RSVP and guestbook, optional Supabase.

## v1.2.0 — Wedding Website Studio
- Full-viewport invitation, no couple image or media request before opening; compact/landscape layouts.
- Studio content editing, three themes, envelope customization, explicit publish and restore.
- Local demo or live Supabase configuration, media upload, gallery reorder and unused asset removal.
- CSV/XLSX import, guest segments, table allocation with capacity constraints, camera and QR-image check-in.
- Guest photo wall with moderation, owner/staff roles, optional Turnstile, audit log and aggregated Web Vitals.
- PWA manifest, offline fallback (never caches private invitation/admin responses).

## v1.3.0 — TU
- Rebrand visible TU and PWA icon; preserve legacy DB/table and browser keys.
- Realistic physical CSS 3D envelope on generated linen, tap wax seal, camera/hinge/card sequence, configurable animation/petals.
- Cinematic photo crossfade/pan/zoom, configurable shots, separate video/static, native scroll by default.
- Nine themes, twenty named design presets, persistent design settings.
- Local explicit default: public admin, IndexedDB binary media; 100 MB owner/10 MB guest limit.
- Production explicit: Supabase Storage signed direct upload, metadata validation, private signed access, legacy base64 compatibility and migration.
- Existing visitor flow, RSVP, guest list, QR, seating, check-in, moderation, analytics and audit retained.

## v1.4.0 — WebGL Edition
- Three.js physical invitation opening: thick paper, hinged flap, liner/pocket, embossed wax, printed invitation, real directional/hemisphere lights, configurable camera and shadows.
- Interaction-only renderer/code split, adaptive render scale/30–60 fps target, CSS fallback for unavailable/failed WebGL and reduced-motion bypass; release GPU resources on completion.
- Lazy-load guest body after opening, lightweight settings/analytics path before opening.
- Hero double buffer, decode-gated crossfade, configurable direction, intensity, grading, vignette and letterbox.
- Persist all rendering settings within existing JSON settings/design preset schema; older v1.3 records upgrade by default. No SQL migration required.

## v1.5.0 — Signature Wedding Edition
- 15 full-site coordinated palettes; 3 layouts with independent overrides, density, portrait frame, Vietnamese headings/body type and font size.
- Physical CSS pointer scrubbing, three original opening sounds, up to 15s duration, configurable seamless handoff, removed WebGL preparation popup.
- PBR wax clearcoat, curved card, cover-aligned camera start, adaptive GPU pixel budget.
- Four additional original instrumental Vietnamese-titled demo tracks, preview and existing media upload.
- Clearly labeled non-payment demo QR, restricted to demo content.
- Design JSON import/export; existing presets preserve new settings; no SQL migration for v1.4 users.
- Native compositor reveal, deferred media/3D, mobile-first styling and responsive checks.
