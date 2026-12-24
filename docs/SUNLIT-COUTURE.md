# TU v1.8 — Sunlit Couture
## Design intent
Bright, joyful wedding editorial without sacrificing legibility. Pastel is a surface color, not text color; saturated deep rose/blue/green accents communicate action. Champagne highlights are decorative. Fresh palettes share the same semantic tokens across arrival, body, invitations and Studio preview. Use system body type or Be Vietnam Pro and Cormorant Garamond for headings.
| Theme | Paper | Primary | Stage | Layout |
|---|---|---|---|---|
| Sunlit Rosé | #FFF7F4 | #9B365A | #FBE3E4 | Editorial |
| Peach Champagne | #FFF7EE | #9D553B | #FFE1CA | Editorial |
| Buttercream Garden | #FFFAE9 | #75601F | #FFF0B9 | Classic |
| Peony Bloom | #FFF5F7 | #A03866 | #FFDCE8 | Classic |
| Pearlescent Lilac | #FAF5FF | #764897 | #ECDCFD | Editorial |
| Riviera Sky | #F3FAFF | #32648A | #D9EFFF | Modern |
| Fresh Matcha | #F5FAEE | #51733B | #E5F4D0 | Editorial |
| Coral Éclat | #FFF5ED | #A34036 | #FFDACB | Modern |

### Palette inspiration (not copied designs)
- Paperlust, [2026 wedding color palettes](https://paperlust.co/blog/2026-wedding-color-palettes/): butter yellow / blush / sage, lavender / pale gold; coral with soft metallics.
- Paper Meadows, [Wedding colour palettes 2026](https://papermeadows.co.uk/blog/wedding-colour-palettes-2026): blush, ivory and gold; cream / sage.
- Made & True, [Wedding color palettes](https://madeandtrue.com/blogs/news/wedding-color-palettes): airy spring sky blue and yellow, coral and pink summer palettes.
- Vietnamese song suggestions are metadata only; inspiration [Tierra's wedding song selection](https://www.tierra.vn/tin-tuc/hon-10-bai-hat-dam-cuoi-quoc-dan-hay-va-y-nghia). No commercial media copied.

## Architecture
- `src/lib/design-tokens.ts`: 27 semantic palette definitions, freshThemes, applyTheme helper, finish/camera/dissolve options. ApplyTheme preserves content and changes only design.
- `src/lib/studio.ts`: compatible Zod defaults for new fields. Existing saved theme, surface and hero choices intentionally preserved. New installations use Sunlit Rosé; reset design in Quick Settings to adopt defaults.
- `public/textures/sunlit-stage*.webp`: original generated photographic backdrop, static raster, mobile 12,202 bytes, desktop 36,070 bytes. No new runtime package.
- `haute-couture.css`: static material layers and corner detail; sunlight stage; transform-only staged hinge, ribbon and orbit; no perpetual expensive blur. CSS covers are visual simulations, not ray-traced materials.
- `CinematicHero.tsx`: 2 decoded slots, correct transition timing for soft cut, visibility/reduced-motion handling. Glide and Reveal are still-photo virtual camera motions.
- `music-catalog.ts`: 12 titles only, not playback sources. Quick Settings selection labels the uploaded file; six existing demo recordings remain alongside two new AI-generated original Vietnamese-inspired instrumentals. User must provide licensed audio for real tracks.
- In old presets, absent material/camera/dissolve fields gain safe defaults. Supabase JSON storage requires no schema migration.

## Recommended design settings
Sunlit Rosé + Sunlit Silk + Champagne + Gatefold + opening Camera Dolly + Refined + 2.4 s opening + Glide + Silk dissolve + 5% intensity + 28% vignette. Choose Peony Bloom for pink-forward stationery; Buttercream Garden for warm brunch; Riviera for blue coastal. Experiment locally before publishing. 

Vellum and folio choreography each use a staged lift/hinge arc; paper backs, spine and leaves remain separate layers. Landscape scales the wax monogram to its seal. The local Studio can be accessed publicly by design; use authenticated Studio in production and never store live private guest data in demo mode.

## Music assets
- Ngày nắng bên nhau: original generated 42 s instrumental, piano, acoustic guitar, đàn tranh-inspired accents. New default.
- Vườn xuân có đôi: original generated 42 s instrumental, nylon guitar, piano, đàn bầu-inspired accents.
- Both encoded 112 kbps MP3, approx. 575 KiB each, short fades for gentle loop handoff; decode and duration verified. No commercial song recordings included. Audio stays preload=none until requested.
