# TU — The Wedding Experience v2.2.0 · Atelier Motion

Quốc Tuấn & Kiều Uyên · Quiet Luxury × Cinematic Romance.
Next.js App Router, TypeScript, Tailwind CSS, Three.js, GSAP, Motion, Lenis, Zod.
Maison de Lumière Edition: 31 coordinated themes, seven physical invitation covers and four alternative entry experiences, neutral configuration-first bootstrap, material-aware stage, adaptive motion and an improved local Quick Settings panel. All guest and administration workflows are retained.

## Run immediately (no account or DB required)

Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No .env is necessary. Local is the default even for a production build (Next environment and app storage mode are independent). Admin, Studio and Check-in are open without password in local mode. ALL operations work locally, but data belongs to the current browser/origin, not other guests/devices. Do not use local mode to collect real RSVP from different devices.

| URL | Local capability |
|---|---|
| / | Fullscreen invitation, wax seal tap, 9 chapters, music, gallery, RSVP, guestbook, gift and photo wall |
| /studio | Content, design, media, guests & CSV/XLSX, seating, photo moderation, analytics and audit |
| /admin | Invite tokens/QR, RSVP, moderation |
| /check-in | Camera (permission needed), QR image decode, token input and check-in |
| /thank-you | Post-wedding thank-you |

`/?guest=Anh%20Minh` is a display-name preview, not access control. Use a generated token for invitation-specific RSVP.

## v2.2 — Atelier Motion

Nâng cấp trực tiếp từ v2.1, không thay đổi storage key, Supabase schema hoặc thư viện nhạc. Tone mặc định Maison de Lumière (hồng ngọc/kem/champagne). 

- **Quick Settings → Kiểu mở thiệp**: Optical material engine (Atelier Motion / Maison v2.1), ánh sáng vật liệu, thời gian lắng khi kéo hụt, preview thanh tua. Lưu để áp dụng qua lần tải sau.
- **Studio → Performance Lab**: thử riêng 7 mẫu CSS hoặc chạy tất cả, thu RAF frame intervals, p95, số mẫu >34ms; xuất JSON. Bản đo không đại diện GPU FPS, WebGL, end-to-end hay Lighthouse. Hủy khi tab ẩn; không ghi vào thiết lập.
- **Physical motion**: bản lề có quán tính nhỏ, độ lắng khi kéo hụt, vật liệu có vân, ánh sáng, viền nhiều lớp, giữ màu từ palette. CSS 3D giữ nguyên cho tất cả 7 mẫu; Three.js tùy chọn cho 3 mẫu cũ.
- **Performance**: texture đúng theo cấu hình, ưu tiên background đã chọn, giảm tải decoration ban đầu, không tải body chỉ vì hover, tách việc tải body sau frame bắt đầu, giữ chủ đề đã lưu.
- Xem [kiến trúc Atelier](docs/ATELIER-MOTION.md), [báo cáo kiểm thử mới](docs/TEST-REPORT.md), [Lighthouse](docs/LIGHTHOUSE-SUMMARY.json) và [benchmark](docs/opening-benchmark.json). Mục tiêu Lighthouse >95 là mục tiêu phát hành, không đảm bảo thiết bị hoặc lab khác nhau.

## v2.1 — Maison de Lumière (tính năng kế thừa)

The default installation is now a bright rose-champagne, daylight-lit stationery collection. Existing published settings remain intact (including theme, cover, guests, uploaded media and presets).

- **Signature identity:** joined TU serif initials, champagne foil, paper grain, coordinated cards, rose/ivory palette, configurable Signature / Heritage / Minimal mark.
- **31 palettes:** Maison de Lumière, Rosewater Silk, Apricot Pearl and Lavender Daylight added to the previous 27. All can be changed throughout the layout.
- **Physical opening:** seven lightweight CSS 3D invitations; shared pointer-capture and frame-coalesced directional scrubbing, velocity-aware release. Envelope, Gatefold and Heirloom retain optional Three.js meshes. This is simulated paper/material lighting, not a photographed moving object.
- **Stationery suite:** ceremony paper cards and separate RSVP reply slip; proportional Vietnamese typography, cohesive chapters, responsive album. Album lightbox loads its full image only when opened.
- **Director:** configurable loop, outgoing-shot transition timing, decoded first frame before secondary preloading, existing editable storyboard and per-shot camera.
- **Quick Settings:** immediate preview of design, visual mark/color sample, undo/redo, scroll to chapters, save and replay. Only Local exposes Quick Settings.
- **Studio:** explicit persistent draft, restore, publish, discard, bounded 20-step undo/redo; published settings are unchanged until Publish. Drafts live in the editing browser in both modes; not a collaborative cloud draft system. Stale base check protects against ordinary tab conflicts, but is not an atomic multi-owner locking protocol.
- **Audio:** existing eight instrumental originals retained, configurable native HTML audio fade, explicit pause/play, source-change race protection; no opening sound. Upload licensed music via Studio/Quick Settings.
- **Adaptive runtime:** reduced motion, connection type, save-data, core/memory budget, idle frame sampler, hidden-page petals pause. GPU remains on demand. Saved preferences are never overwritten by runtime quality changes.
- **Security:** bounded request payloads, malformed JSON handling, session expiry validation, URL dot-segment rejection, stale-publish check, permissions policy. Local remains deliberately open; Production fail-closed checks included.

### Try the new edition

1. Open `/`, click the **settings icon**. Select the Maison de Lumière design recipe or choose a specific cover/theme.
2. Change the design and click **Lưu** to apply it to future visits on this browser. Use **Xem lại màn hình mở thiệp** to replay.
3. In `/studio`, change design, click **Lưu nháp**, reload Studio to restore the draft, and click **Xuất bản** only after review. The previous published design stays visible to guests until publication.
4. To use your old v2.0 configuration, deploy v2.2 on the same origin or import a saved Wedding Theme JSON. Existing Local key `qu-studio-v12` and IndexedDB name are unchanged.

### Repeatable quality gates

```bash
npm run typecheck
npm run lint
npm test
npm run test:db
npm run build
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e
npm run test:cross
npm run test:visual
# On a separate terminal, npm run start -- --port 3003
npm run benchmark:opening
```

For the failure-closed guard suite, start a separate server on port 3004 with `WEDDING_MODE=production`, a temporary test password (16+ chars), a temporary test session secret (32+ chars), and no Supabase credentials. Run `npm run test:guards`; this must never replace a real staging DB test.

Visual golden screenshots are captured with Firefox on Linux, reduced motion and fixed viewport. On another OS/browser, font rendering may differ; review diffs before intentionally updating with `npm run test:visual -- --update-snapshots`. Benchmark reports elapsed handoff and frame interval for all 11 entry experiences at two viewports (10 animated CSS entries, direct measured through readiness); this is a lab measurement, not a real-phone guarantee.

See [Architecture and upgrade notes](docs/MAISON-DE-LUMIERE.md), [test report](docs/TEST-REPORT.md), [opening benchmark](docs/opening-benchmark.json), and [production checklist](docs/DEPLOYMENT-CHECKLIST.md).

## v2.0 — Haute Joaillerie
- **Physical invitation engine:** Wax Envelope, Rose Gatefold and Heirloom Box have separate lit Three.js geometry; gate hinges, actual rigid box rim/lid and rising card. The remaining invitations keep their lightweight CSS 3D renderers. Select explicit WebGL and Premium to compare; Auto preserves CSS-first Gatefold/Box and considers device capabilities for Envelope. Eco always uses CSS; drag uses CSS for direct interaction.
- Four simulated materials (cotton, satin, velvet, vellum). CSS surfaces reuse compressed paper grain; Three.js uses physically based roughness, sheen, bump and foil. No new runtime dependency or image download.
- **Studio → Haute Joaillerie**: editable timing boundaries, duration, native CSS frame scrub/play, material and quality, per-shot camera/focus/duration/dissolve and reorderable storyboard, A/B snapshots with synchronized scrub, portable versioned JSON. Choose content/media in existing tabs; compare one design, switch to another, return to capture B and apply the chosen presentation.
- **Quick Settings**: material and Auto/Premium/Eco quality, standard/slow timeline shortcuts, new Rose Joaillerie recipe and real-time preview. Studio for advanced timeline and storyboard.
- **Runtime quality**: Auto caps particles and zoom on constrained devices, Premium respects configured settings, Eco caps effects and forces CSS. Existing GPU renderer reduces resolution and disables shadows under sustained frame delays. Reduced motion remains authoritative.
- Theme package v2 imports legacy unwrapped design JSON and excludes wedding content/media/guest records. Storyboard travels by source position (not image files).
- All 11 entries, 27 themes, eight demo instrumental tracks and previous workflows retained; no SQL migration needed.
- [Haute Joaillerie architecture and testing](docs/HAUTE-JOAILLERIE.md) · [test report](docs/TEST-REPORT.md).

## v1.9 — Maison Étoile
- 11 entry modes in total. New Heirloom Box uses a layered tray, velvet, hinged lid and rising card; Accordion uses two articulated wings with separately folding leaves. Wax Envelope retains its adaptive Three.js/CSS renderer; the other paper covers use lightweight CSS 3D.
- Drag on any of the seven physical invitations (when Gesture is enabled) or tap to open. Small drags reset. No added opening audio.
- Four coordinated design recipes: Maison Étoile, Jardin Étoile, Pearl Atelier and Riviera Première. Apply from Quick Settings or Studio; ceremony content, guest data and media are not replaced.
- Stage Lighting (Daylight, Atelier, Soft), Hero focal position (top, center, bottom), optional previous/next shot controls, failed-shot skipping, reorderable cinematic shots and explicit mobile/desktop Studio preview. Hero preview is opt-in.
- All v1.8 features, 27 palettes and eight original instrumental tracks retained; local saved settings automatically acquire new fields. No database migration.
- [Maison Étoile design and architecture](docs/MAISON-ETOILE.md) · [test report](docs/TEST-REPORT.md).

## v1.8 — Sunlit Couture

- Eight joyful, refined palettes: Sunlit Rosé (default), Peach Champagne, Buttercream Garden, Peony Bloom, Pearlescent Lilac, Riviera Sky, Fresh Matcha and Coral Éclat. Prior 19 palettes are retained.
- Fresh themes coordinate page, ceremony, stationery, accent and petals. New photo-real Sunlit Silk backdrop: separate 12 KB mobile and 36 KB desktop WebP.
- New finish (champagne / rose / pearl), physical-cover camera (dolly / orbit / static), staged gate hinges and ribbon loop release; brighter theatre drapes, monogram and portrait frames. WebGL envelope retains its dedicated camera and lighting options.
- Glide and Reveal cinema directions, Silk / Classic / Soft cut dissolve, decoded image handoff, reduced default zoom and vignette. All animated covers remain compositor-based except explicitly selected WebGL. 
- Quick Settings gains named four-color swatches and shared theme application, finish and camera controls. Existing saved local/live designs are preserved; click Mặc định for fresh defaults or choose Sunlit Rosé. No SQL migration.
- Eight playable instrumental demo tracks (six retained and two new original Vietnamese-inspired 42-second tracks: Ngày nắng bên nhau and Vườn xuân có đôi) plus a catalogue of 12 Vietnamese wedding song names (metadata only). Choose a song suggestion in Quick Settings then upload your licensed MP3/M4A; the file receives the selected title and artist on the invitation. In Studio choose uploaded file and edit its metadata. The commercial recordings are not included. Opening is silent.
- See [Sunlit Couture design notes](docs/SUNLIT-COUTURE.md) and [test report](docs/TEST-REPORT.md).

## v1.7 — Haute Couture
- No default-theme flash: the initial page is a neutral, non-themed TU bootstrap. Runtime /api/settings confirms demo/live mode, local settings are schema-validated only in demo, and the selected background/paper is decoded with a bounded 450ms wait. Then the configured cover is mounted once. Production failure shows retry rather than a wrong/default invitation.
- 9 options: Rose Gatefold, Silk Ribbon, Vellum Reveal, Couture Folio, Wax Envelope 3D; full-screen Grand Theatre, Monogram Lumière, opt-in Portrait Première (uses configured hero image), and Direct Editorial (skips the intro and never autoplays music).
- Choose Satin Couture, Linen Atelier or Studio Gradient, plus motion profile Refined / Balanced / Minimal. Auto envelope prefers CSS on touch/constrained devices; explicitly choose Three.js if wanted. Reduced motion always wins.
- Body mounts only after opening animation, while cover holds until hero decode or a bounded fallback. Slideshow uses two slots and tracks the actual decoded image per slot.
- See [Haute Couture architecture](docs/HAUTE-COUTURE.md). Existing settings and theme names preserved; new settings fields get defaults automatically.

## Quick Settings — local development

Click the settings gear on the closed cover (top right) or opened website (bottom left). This makes changes immediately visible without switching pages. Select any cover, palette, layout, typography, ceremony layout, background music or motion effects. Save persists the settings on the current browser and shares them with /studio. Close without saving to continue previewing, reload to return to the saved version, or use Undo. Replay returns to the opening screen without reloading. On mobile the sheet can be closed to view the full design.

The gear is enabled by the validated **demo** mode of /api/settings, not NODE_ENV. With WEDDING_MODE=production, no quick editor is shown and settings are managed only via authenticated /studio. A fresh browser defaults to Rose Couture and Rose Gatefold. Existing browser/DB themes and envelope designs are preserved; choose Rose Couture or use Mặc định in the quick editor to switch. 

See [Rose Couture usage and architecture](docs/ROSE-COUTURE.md).

## Design studio

1. Open /studio → Thiết kế. Choose from 19 palettes, including Rosewood Couture, Peony Silk, Dusty Rose Époque, Burgundy Velvet, Lavender Pearl and Mocha Satin. Theme applies to the whole website. Select Auto layout (theme default), Editorial, Classic or Modern. Customize primary/background, accent, heading/body font, type scale, body size, spacing and portrait shape.
2. Choose one of nine opening styles in **Kiểu màn hình mở** and choose Stationery Suite or Classic Cards for the ceremony. Adjust seal, monogram, accent, typography, paper; preview the envelope with **Thử mở thiệp**, and the themed event cards below.
3. Choose Atelier 3D, Classic or Instant; opening duration, Auto/WebGL/CSS engine, adaptive/low/high quality, dolly/orbit/overhead, warm/neutral/dramatic light, physical shadows, 30/60 FPS target, tilt, cinematic / static / video, shot duration and crossfade, motion direction and intensity, grading, vignette, letterbox, hero entrance, scroll, petals and music. Reduced motion overrides animations.
4. Save up to 20 named design presets. Export or import validated JSON design files (theme, layout, type and effects; not guest data or media). Apply a saved preset, then **Xuất bản** to persist theme and effect settings. Restore loads the most recently published settings, not a history of all releases.
5. Content → Góc quay Cinematic: choose up to eight extra shots. If empty, hero uses gallery order. The supplied shots are simulated pan/zoom framings of still images, not filmed camera angles. Film mode uses a separate video (without concurrent animated slideshow). 
6. Clicking the actual seal or main button opens the invitation. Dragging upward on the interactive seal scrubs the actual layered CSS scene, then completes after threshold release; short drag resets. Both pointer types and keyboard button work. Configure gesture mode, 0.7–15 seconds opening duration, 0.1–1.5 seconds handoff. Opening Foley has been removed, including for migrated settings. The four physical CSS covers remain composited; only Wax Envelope supports WebGL. Grand Theatre, Monogram Lumière, Portrait Première and Direct Editorial provide non-stationery entry. Before opening in a stationery/monogram/theatre mode, no couple image or video is rendered (Portrait Première opts into the hero photo); the photographic textures are the original AI-generated linen backdrop and rose petal sprite. The closed stationery cover stays lightweight CSS 3D. For Wax Envelope, Atelier defaults to real Three.js WebGL meshes with thickness, materials, engraved wax texture, shadow and camera motion. Classic/CSS, unsupported/failed WebGL, Instant and reduced motion have safe fallback paths. The 3D scene is procedural, not a ray-traced physical simulation.
7. No loading popup. The closed cover remains until GPU renders; the opened scene holds until body mounts; theme-coordinated opacity fade replaces the scene. Eight demo tracks, including two new 42-second Vietnamese-inspired instrumental originals and the earlier 45-second ballad can be selected and previewed in Content; upload licensed real songs via Media. Demo QR encodes only a non-payment text and only displays when demo=true + demoQR=true, never as actual bank details.
8. Default uses native scrolling and decode-gated two-slot crossfade/pan/zoom, no per-scroll hero transforms. Hero movement and video pause offscreen or on request. Three.js is imported on explicit opening; WeddingBody may warm on desktop hover but mounts only at handoff, GPU resources disposed after scene ends. No guaranteed FPS on every device. See docs/WEBGL-ARCHITECTURE.md and docs/SIGNATURE-DESIGN-SYSTEM.md.

## Storage

Local: Settings, presets, guest records, wish, RSVP, table/check-in, moderation and analytics use existing browser localStorage keys for compatibility. New binary media use IndexedDB (`tu-wedding-media`), references use `local-media:<id>`, resolved to disposable Blob URLs. Max file 100 MB for owner media, 10 MB for guest photos; actual browser storage quotas vary. Existing v1.2 base64 references remain readable. Clearing site data deletes local changes; use the same origin and browser. Local data is never automatically sent to a Supabase project. Re-import guest CSV and re-upload media in production. 
Local mode is intentionally public and has no authentication; do not enter private guest data into a shared browser. Anyone can configure their own browser copy; their changes are not visible to other devices. Use production for shared management.

## Production on Vercel + Supabase

1. Create Supabase project. Run `supabase/schema.sql`, `migration-v1.1.sql`, `migration-v1.2.sql`, `migration-v1.3.sql` in order on a fresh DB. Existing v1.2 DB only needs v1.3; existing v1.3 needs no SQL migration for v1.4–v2.0 (settings JSON defaults). Migration creates private `tu-wedding-media` bucket if storage schema exists, and extends media metadata. Verify bucket privacy and project upload limits (plan/global limit may be below 100 MB).
2. Copy .env.example to .env.local for local staging or set the variables in Vercel Environment Variables:

```dotenv
WEDDING_MODE=production
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=SERVER_ONLY_SECRET
SITE_URL=https://YOUR_DOMAIN
ADMIN_PASSWORD=LONG_UNIQUE_PASSWORD
ADMIN_SESSION_SECRET=AT_LEAST_32_RANDOM_CHARACTERS
STAFF_PASSWORD=OPTIONAL_LONG_UNIQUE_PASSWORD
REQUIRE_INVITE=true
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

Only the explicit production flag activates Supabase; with flag but missing credentials API fails closed. Never prefix service role key with NEXT_PUBLIC_. Production admin requires owner session, check-in owner/staff. Local does not require password. Use different DB/keys for Preview and Production. Do not use public local admin on real production data.

3. Push source to repository. Import Next.js project on Vercel. Node 22+, npm ci, npm run build (defaults), deploy. HTTPS required for camera and secure cookies. Run staging acceptance checks before sharing.
4. Studio owner media goes directly to Supabase using signed upload URLs (prepare → PUT to storage → finalize against actual metadata). Only approved finalized rows are exposed. No giant file passes through Vercel Functions. For guest photos up to 10 MB, client compresses to <=1.9 MB, API Sharp validates/re-encodes and uploads to private bucket. Existing v1.2 PostgreSQL base64 rows remain readable; new files store object path rather than base64. Private downloads redirect to short-lived signed storage URLs; revocation takes effect on subsequent URL issuance, existing valid links may survive until expiry. Large uploads must respect Supabase-specific plan limits. If upload fails between prepare/finalize, pending rows are hidden; periodically inspect and purge abandoned pending rows and matching objects via trusted Supabase dashboard/service script, not public routes.
5. Replace all fictional sample photos, example date and place, demo video/music and verify bank transfer QR. Media music is original generated demo; replace with an appropriately licensed track. Default robots noindex is intentional for wedding privacy; noindex is not authentication. OpenGraph metadata in src/app/page.tsx is generated from settings at build time for static pages; redeploy after changing production branding/OG if needed.
6. Test online invite, QR, RSVP, guestbook, photo moderation, large media upload/playback, owner/staff authorization, rate limit and optional Turnstile. A browser camera needs permission; QR image and manual token are fallbacks.

For production credentials and real devices, see docs/DEPLOYMENT-CHECKLIST.md. No live Vercel or Supabase project was connected during development.

## Test

```bash
npm run typecheck
npm run lint
npm test
npm run test:db
npm run build
npx playwright install chromium
npm run test:e2e
```

Optional CHROMIUM_PATH for installed Chrome-compatible executable. DB tests use real PostgreSQL WASM (PGlite) with migration replay; they cannot verify hosted Storage REST. Playwright desktop/mobile emulation includes legacy features and v2.0 quick settings, covers, interactive drag, whole-page theme, QR demo and WebGL render/fallback, motion, presets, storage. See docs/TEST-REPORT.md. Historical technical reference in docs/README-v1.2-archive.md is **not** current setup instructions.

## Source map

- src/config/wedding.ts: sample default wedding content.
- src/lib/studio.ts: settings schemas, themes, presets, migration defaults.
- src/components/InvitationScene.tsx: CSS cover and particles; WebGLInvitation.tsx / OpeningPlayer.tsx: lazy GPU scene and fallback.
- src/components/WeddingExperience.tsx / WeddingBody.tsx: interaction-chunked shell and guest content.
- src/components/CinematicHero.tsx: cinematic/slideshow/static/video modes.
- src/components/Studio.tsx: design/content and management.
- src/lib/local-media.ts + useMediaSource.ts: IndexedDB / Blob URL handling.
- src/lib/object-storage.ts + upload-client.ts + api/media/upload: hosted object storage flow.
- supabase/: schema and incremental migrations.
- public/textures/: original linen background and procedural paper texture.

## Security / practical limits

Never use unknown third-party media, public bank QR or real personal details in sample mode. Production explicit auth required; RLS + server credentials. Rate limiting is basic; set WAF, CAPTCHA as suitable. LocalStorage and IndexedDB are not a durable shared backend or multi-device sync. Physical Safari/iPhone/Zalo camera permission and playback need device testing. PWA has offline fallback page, not offline background writes. 

## Reproduce the cover performance audit

After `npm run build` and `npm run start`, in another shell run Lighthouse with installed Chrome:
```bash
npx --yes lighthouse@13.9.1 http://localhost:3000 --output=json --output-path=./lighthouse-cover.json --chrome-flags="--headless"
```
The default mobile synthetic profile measures the first closed cover only. WebGL deliberately loads after click, so opening FPS and field metrics need separate real-device evaluation. See docs/LIGHTHOUSE-SUMMARY.json and docs/TEST-REPORT.md.

### Lighthouse release gate (v2.2)
After measuring with Lighthouse, run `npm run performance:gate -- ./lighthouse-cover.json`. Default requires **96/100** (strictly above 95); set `LIGHTHOUSE_MIN_PERFORMANCE` for other environments. The script returns exit code 1 if a valid measured report misses the threshold; no score is fabricated or substituted. Keep warm/cold conditions and hardware comparable; use three clean runs on the same browser before production.
