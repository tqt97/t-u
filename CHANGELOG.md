# Changelog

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
