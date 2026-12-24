# Haute Joaillerie — design and engineering v2.0

## Start
Run npm ci, npm run dev, open /studio and select **Haute Joaillerie**. All examples use the existing sample wedding content and are safe to replace. No new SQL migration. The local storage key is retained intentionally so existing settings migrate with Zod defaults.

## Physical opening
| Cover | CSS 3D | Three.js |
| --- | --- | --- |
| Wax Envelope | yes (tap/drag) | yes (tap) |
| Gatefold | yes (tap/drag) | yes (explicit WebGL or eligible Premium Auto) |
| Heirloom Box | yes (tap/drag) | yes (explicit WebGL or eligible Premium Auto) |
| Ribbon, Vellum, Folio, Accordion | yes (tap/drag) | no |
| Theatre, Monogram, Portrait | yes (tap) | no |
| Direct | no opening | no |

- Meshes: gatefold has two pivot groups and metallic borders. Heirloom has a rigid rim, lined tray, hinged lid and rising invitation. The seal/tapered flap stay on Wax Envelope.
- Materials: physically based roughness, bump, sheen and clearcoat, simulated rather than measured textile scans; Cotton, Satin, Velvet, Vellum on CSS use static texture overlays and edge shadows. No high-resolution texture download on entry. Render on demand after explicit guest opening and dispose at finish; context failure triggers CSS. First frame matches camera scale approximately but CSS and WebGL are different renderers. Drag always uses the CSS surface (no GPU initialization mid-gesture).
- Default stays Gatefold, Sunlit Rosé, Cotton and Auto. Choose Rose Joaillerie recipe for a bright rose satin box with a slower custom timeline, or use Heirloom + Satin/Velvet + WebGL + Premium to compare. For consistent mobile smoothness, Auto/Eco are recommended. Opening sound remains silent.

## Timeline
Config: effects.timeline = {release:24,unfold:56,present:82}. Values are percentages of openingDuration, ascending with minimum 8% separation. Stages correspond to choreography reference boundaries rather than independent animation clips (actual motion overlaps naturally). For example 35/65/89 maps 35% real time onto 24% reference pose, 65% onto 56%, 89% onto 82%. Identical defaults preserve v1.9 timing.
- CSS opening: native animations run with segment-specific playback rates changed at three boundaries. No continuous React render or per-frame JavaScript for custom CSS playback. Pointer scrubbing updates negative delay mapped from progress; on release, native time mapping continues.
- WebGL uses the same reference pose mapping in its existing renderer loop.
- Timeline editor preview scrub uses the same actual CSS artwork. The main Studio preview uses the selected renderer. Reduced motion skips animation.

## Storyboard
The source reel is [Hero, manually selected cinema shots (or gallery), closing photo], deduplicated and limited to 9. Each storyboard row specifies sourceIndex (position in that source list), duration (hold), transition, focus, motion and dissolve. Reorder rows, preview in Design → Cinematic Hero. The first planned shot is the first guest Hero; control arrows navigate the plan. The current shot's hold duration and incoming shot's transition apply. Unspecified source positions append using global Hero settings. Stale indices are ignored. After replacing/reordering actual media, check the storyboard because indices may now map to different photos.
- When no storyboard exists, all legacy global Hero settings apply.
- Images still use two decoded slots, no preloading entire album. Failed sources are skipped.

## Compare A/B
Capture A in Haute Joaillerie; change theme or recipe in Design; return and capture B. The synchronized range scrubs both closed/open poses. Select Apply A/B to copy presentation values only. Snapshots are session/draft state, not persisted until applying and publishing or exporting. Photo artwork, ceremony dates, guest lists and music are not transferred.

## Portable theme
Envelope {format:"tu-wedding-theme",version:2,design:{name,monogram,theme,invitation,effects}}.
- Strict validation, 100 KB import limit and no arbitrary resource URL. Existing unwrapped version 1 designs import; unknown package versions rejected.
- Includes material, adaptive quality, timeline, storyboard by source position, and prior presentation fields. No actual photo/audio/guest records. Existing media remains in the destination website. Opening sound is forced off when applying.
- Local/public quick settings remain local only; production Studio requires configured access.

## Performance
Auto: coarse/low-resource devices favor CSS for Envelope, and Gatefold/Box remain CSS-first unless Premium selected. On low CPU/memory or Save-Data auto caps petals at 4, heroIntensity at 3, GPU quality low. Premium uses requested preferences, Eco enforces CSS and caps. Explicit WebGL remains selectable under Auto even on mobile with low-quality caps; Eco overrides it. WebGL runtime can reduce render scale and shadows when timing degrades. These are heuristic budgets, not a device FPS guarantee. Reduced-motion preference is respected. Measure Lighthouse and opening smoothness on actual hardware before distributing.
