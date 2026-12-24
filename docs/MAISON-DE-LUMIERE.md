# v2.1 · Maison de Lumière architecture

## Product direction

Luminous Luxury × Fine Art Romance. Wedding invitation remains the first full-screen experience, without an early portrait (unless the operator selects Portrait Première). Four bright palettes use readable text tokens and gold only as a decorative accent. The previous 27 palettes and all 11 arrival modes remain in the catalogue. The default Gatefold retains a CSS-first path to avoid GPU startup on arrival; explicit Three.js is an opt-in visual comparison.

| Layer | Responsibility |
|---|---|
| Settings schema, design-tokens | Validated content, 31 palettes, identity, type scale, motion controls; CSS custom properties applied to whole site |
| SignatureMark, lumiere.css | Shared TU identity; surface depth, edges, foil and stationery design, responsive design overrides |
| physical-gesture, usePhysicalGesture | Pointer capture, direction by cover, velocity threshold, single RAF write, cancellation, click/keyboard open |
| opening-timeline, useOpeningTimeline | Real normalized progress to choreography mapping, native animation rescheduling at phase boundaries |
| OpeningPlayer, WebGLInvitation, material-engine | Lazy GPU import, lit meshes for envelope/gatefold/heirloom, material parameters, frame cap, pixel budget, context-loss fallback and disposal |
| WeddingExperience | Theme-first boot, body warmup, single opening lock, readiness handshake, handoff; audio controller independent |
| useWeddingAudio | Native playback only, gesture-based start, bounded fade, source generation, explicit mute preference, keyboard-accessible button |
| CinematicHero, storyboard | Ordered shots, two slots, first decode before next request, bounded healthy-shot selection, per-shot timing/motion and repeat toggle |
| draft-history, studio-draft | Bounded 20 snapshots, reversible edits, draft namespace by runtime mode and base fingerprint |
| Studio, QuickSettings | Explicit publish/save, portable design JSON, rich editor, local visual changes |
| server-only storage and API routes | Production authorization, byte-bounded JSON, server validation, Supabase with no client service-role key |

## All chapters and stationery

Hero: camera direction plus readable names. Couple: portrait framing. Story: editorial timeline. Date: calendar/countdown. Ceremony: two independent physical-look invite cards plus reply slip. Gallery: image grid and lightbox. RSVP/guestbook: accessible forms. Gifts: verified payment details only, clearly marked fake QR in Demo. Closing: portrait and TU identity. Photo Wall remains an optional extra surface.

## Opening flow

1. Resolve server mode/settings, then local overrides if demo. Warm selected material with decode timeout. Do not mount an old/default cover before resolution.
2. Render real CSS layers with paper dimensions and depth; pointer moves write the mapped negative animation delay at most once per RAF.
3. Commit drag after sufficient distance or flick; native animation continues from the scrub point. Tap, keyboard, skip and reduced motion remain supported.
4. GPU only if supported style and policy allow; load lazily, show previous surface until first rendered scene. If GPU unavailable, open via CSS; a timeout always provides escape.
5. Begin guest body import at opening (or first fine-pointer hover); keep cover until body reports hero readiness or fallback timeout. Fade cover once, then unmount and release GPU.

The renderer remains a physical simulation, not a texture scan of the user's actual stationery. CSS has seven 3D compositions; Three.js covers three. Vellum is an optical approximation, not volumetric refraction. No new photoreal asset required; existing WebP stage and grain reused.

## Runtime budget

Auto checks reduced motion, viewport/pointer, core/memory, Save-Data, connection effective type and a brief idle RAF sample. Eco caps petals/intensity and GPU fps, chooses CSS. Premium respects requested effects (reduced motion still wins at guest entry). The runtime object is never persisted. Offscreen/hidden petals and hero media pause; first load avoids the gallery/lightbox full-size decode. The headless benchmark measures wall time and frame interval, not physical-device FPS or field INP.

## Draft, published and compatibility

The published settings remain on the existing Local key or existing Supabase table. Drafts are explicit browser-local snapshots with a schema version and base fingerprint. Studio reload restores only a matched base; stale drafts can be manually restored. Publish checks stale base in Local and in the server when supplied. This optimistic check is not atomic across simultaneous requests; a collaborative multi-editor service requires a database revision column/RPC CAS. History is in-memory, bounded to 20; a full reload restores a saved draft but not the history. 
No schema migration required. New fields are optional for old settings and filled by Zod. Existing v2 theme envelope remains version 2 for imports/exports. Existing local theme is NOT automatically changed to Lumière. Use the new recipe manually. No audio files added; all eight previous original demos and licensed upload remain.

## Security audit notes

- **Local:** deliberate public admin, data only in that origin's localStorage/IndexedDB. Never use as actual public RSVP collector. No real credentials necessary. A client can alter its own local state by design.
- **Production:** owner authorization for Studio, staff/owner policy for check-in, signed expiring cookies, same-origin write checks, Supabase RLS/DB constraints, rate limits, no-store APIs, media validation and private bucket signed URLs. Added body-stream byte bounds for Studio, admin, analytics and media prepare/finalize; dot-segment rejection; stricter numeric session expiry. Permission policy denies microphone/geolocation/payment and allows same-origin camera for QR check-in.
- **Remaining:** real Supabase project/RLS and storage configuration verification, CSP tuning for Next.js/Turnstile, concurrent publisher atomic CAS, visual device testing, dependency audit in deployment environment, CAPTCHA enforcement and operational logging. This is code review plus local guard/database tests, not an external penetration test. No production credentials or paid deployment used.

Legacy manual synthesis helper scripts are not included in v2.1; they were unused by the runtime. The eight existing audio files are carried forward unchanged, and licensed upload remains the extension point. Historical archived documentation may refer to the retired helpers.

Runtime dependency audit was run as part of v2.1. The two ExcelJS transitive packages are pinned in npm overrides to remediate advisories while retaining XLSX import. Re-run `npm audit --omit=dev` at deployment time.

The XLSX importer deliberately loads the browser distribution of ExcelJS, not its Node stream/S3 modules in the client/SSR bundle. The selected file is capped at 5 MB and the first worksheet at 250 data rows before mapping. Keep CSV available for large batches; split them before import.
