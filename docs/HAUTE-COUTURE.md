# TU v1.7 — Haute Couture
## Configuration first, not default first
1. Static HTML only renders a small neutral TU bootstrap; no default wedding-root, envelope, portraits or audio.
2. Runtime GET /api/settings validates server settings and confirms mode. Local browser snapshot is read and migrated through the Zod schema only in demo. Live mode never uses local snapshots. Invalid local settings fall back to the server demo settings; failed server response shows a retry UI.
3. Decode selected satin/linen texture and paper grain when relevant, bounded by 450 ms. Render the final configuration together, avoiding a default theme or layout flash. Browser/network delays can still show the neutral bootstrap briefly. A missing image never prevents entry.
4. The same validated data is shared by local Quick Settings and Studio; no new SQL migrations. Existing palette selections, content and specific opening style are preserved. New stage/motion fields default to silk/refined.

## Nine entries
| Entry | Visual | Renderer |
|---|---|---|
| Rose Gatefold | Foil double-leaf panels, medallion lifts, separate inner surfaces | CSS 3D |
| Silk Ribbon | Layered satin highlights, bow release | CSS 3D |
| Vellum Reveal | Frosted paper cover and gold seal, paper slides out | CSS 3D |
| Couture Folio | Hardcover and page thickness, opening hinge | CSS 3D |
| Wax Envelope 3D | Colored paper pockets, flap, wax stamp, pointer drag | CSS 3D / Three.js |
| Grand Theatre | Full-viewport dark satin curtains withdraw | CSS transform |
| Monogram Lumière | Rings and metallic monogram reveal | CSS transform |
| Portrait Première | Opt-in configured hero photo in arch, dolly reveal | CSS transform |
| Direct Editorial | No invitation gate; straight to full wedding body | Instant with loading fallback |

Physical surfaces are designed using depth, foil gradients, grain and lighting, not real cloth physics or ray tracing. New satin backdrop is an original AI-generated photo-style texture, compressed to WebP desktop/mobile. Default does not display couple photos before entry. Only Portrait Première is intentionally photo-led. Direct does not attempt autoplay (browser user activation required).
## Motion budget
- Refined: subdued hero camera amplitude; Balanced: configured intensity; Minimal: no slideshow, limited petals, CSS path for envelope, no hover tilt.
- Auto envelope checks coarse pointer, screen width, hardwareConcurrency, deviceMemory and saveData; selects CSS on constrained/touch hardware. Explicit WebGL remains available unless reduced-motion/minimal overrides. Drag remains CSS. Low WebGL quality disables dynamic shadows, limits resolution/AA and reduces normal regeneration. 
- CSS cover animations use transform and opacity; stationary material backgrounds are never animated; portrait has one transform dolly. No opening audio. Skip available for CSS and WebGL.
- Pointer hover may warm only the body module on desktop, not images. On open begin import; render body after cover motion. Handoff waits for initial hero decode or 1.6s bounded fallback. Body uses inert until handoff.
- Cinematic reel has two actual decode-tracked slots. Outgoing slot retained throughout crossfade; failed successors skipped, no replacing active image mid-fade. Pause when out of viewport/hidden or guest requests reduced motion. 
- Native scroll remains default. Exact physical FPS depends on device, browser, other work and media. This is not a guarantee of 60 FPS.
## Quick Settings
Grouped physical and welcome entries; stage surface, motion profile, paper, font/body font, density, hero camera motion/intensity, handoff and existing full palette/effects/music. Save uses local schema and same key as Studio. Direct Editorial choice auto-enters on reload; replay permits inspecting the selected entry. In production the gear is hidden, authenticated Studio edits settings.

## Critical-path optimization
The document preloads the runtime settings response and breakpoint-specific default satin material before hydration. The API sends Cache-Control: no-store; the guest fetch reuses the in-document preload, not a stale persisted response. Only the validated settings may mount a wedding root. A non-default surface can incur a small unused default texture download; this is an intentional initial-load tradeoff. Verified one settings request on a clean Chromium visit; actual network and browser behavior may vary.
