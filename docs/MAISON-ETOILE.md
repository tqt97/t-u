# Maison Étoile — v1.9

## Design
Sunlit Rosé remains the default to avoid changing existing designs. Open Quick Settings or Studio and apply Maison Étoile to preview a champagne foil presentation box. Jardin Étoile is a bright floral folding invitation, Pearl Atelier uses vellum, Riviera Première is a photo-led editorial arrival. Recipes are starting points, not immutable templates. They intentionally replace the theme and selected presentation parameters; typography/content/media/guest records remain configurable.

## Opening
- Heirloom: tray depth, velvet insert, separate walls, a double-sided hinged lid and a raised invitation with layered contact shadows.
- Accordion: paired wings plus smaller leaf hinges, progressively revealing the card.
- Existing Wax Envelope, Gatefold, Ribbon, Vellum, Folio, Grand Theatre, Monogram, Portrait, Direct remain.
- CSS cover gesture uses a pointer capture, a single negative animation-delay custom property and paused keyframes for scrubbing. Release after sufficient movement resumes the animation; small gestures cancel. Tap is available. Opening obeys motion preference and minimal profile.
- Only Wax Envelope uses WebGL; new covers are CSS 3D simulations, not scanned physical objects. Their appearance depends on browser rendering.

## Hero
Two slots retain the outgoing image until the selected image has loaded/decoded and the crossfade finishes. Manual controls select the preceding or following healthy image; traversal is bounded, including missing-image scenarios. A cut or silk dissolve is selectable. Focal position changes object-position rather than generating new photo crops. Reduced motion uses a static Hero. Studio shot list can be rearranged; duplicate URLs are de-duplicated on playback.

## Settings
| Setting | Values |
| --- | --- |
| effects.coverStyle | heirloom, accordion plus existing 9 |
| effects.stageLighting | daylight, atelier, soft |
| effects.heroFocus | center, top, bottom |
| effects.heroControls | boolean |
| effects.openingGesture | existing tap/drag/both |

Local mode saves settings in the existing browser storage. Presets and live JSON settings pass through the same validation/default upgrade. Production hides public Quick Settings as before; authenticate to Studio with configured production credentials. No database SQL migration for this release.

## Performance
No additional library, image download or music pack. New materials reuse the existing paper grain. Only transform-based layers animate during opening; static shadows and gradients represent light. The Hero remains opt-in in Studio and deferred behind the guest invitation. Actual device performance varies, especially WebGL and low-end phones. See TEST-REPORT for measured results.
