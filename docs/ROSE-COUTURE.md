# TU v1.6 — Rose Couture
## Direction
Quiet luxury: rose milk base #FCF3F2, deep plum primary #733C50, ink #452D35, restrained rose-gold #A57580. Editorial Cormorant Garamond headings and Be Vietnam Pro body type. Emphasis uses italic serif. The monogram, linework and physical paper texture lead visual hierarchy, not decorative labels over content.
## Compare covers immediately
| Cover | Opening | Render path |
|---|---|---|
| Rose Gatefold | Symmetric hinged panels, medallion separates | CSS 3D |
| Silk Ribbon | Satin band and bow release | CSS 3D |
| Vellum Reveal | Semi-transparent sleeve slides away | CSS 3D |
| Couture Folio | Hinged hardcover booklet | CSS 3D |
| Wax Envelope 3D | Hinged flap, seal, extract paper; tap/drag | CSS or Three.js; existing renderer |
The CSS covers are procedural stationery, not photographs or a cloth simulation. Each has its own timeline, using transforms/opacity. Set duration 0.7–15 s or Instant; reduced motion takes precedence. Three.js is loaded only for the envelope interaction. No opening Foley.
## Local workflow
1. npm ci; npm run dev. Open / and press the gear.
2. Select covers and palette. Preview direct changes. Click replay if the invitation was opened.
3. Adjust music, font, size, petals, hero, duration, ceremony layout. Preview music explicitly; MP3/M4A upload uses IndexedDB. Original sample tracks are available. On narrow screens close the editor to inspect the whole cover.
4. Save writes the same validated settings as Studio to qu-studio-v12. Undo restores the baseline at panel open (or last save), not a global revision history. Mặc định resets design/effects only, not names/date/content. 
5. Use full /studio for content, presets/import/export, detailed effects/WebGL, media, guest management, seating, moderation and publishing.
## Production workflow
Set WEDDING_MODE=production and configure Supabase + owner session per README. Guest app relies on the runtime API mode, ignores local edits in production and never shows the quick editor. No new SQL migration. Existing settings retain their palettes and envelope opening type; previous openingSound fields are ignored and normalized off on upgrade.
## Media
- rose-petal.webp: original AI-generated rose petal with transparency, compressed to 128px max, shared texture. CSS transform animation and mobile displayed cap; respects reduced motion and pause.
- rose-couture.mp3: original AI-generated 45s instrumental Vietnamese-style romantic ballad (felt piano, đàn tranh, acoustic guitar and strings), no commercial recording or copied melody intended. Normalized for background use; default volume .32. Audio preload none; play/pause via the circular jewel or configured open interaction. Real Vietnamese songs need a licensed file supplied by the owner.
- Existing couple images, date, venue and QR are samples. Demo QR is NOT for payment. Replace before sending.
## Performance
Initial guest cover hydrates without loading Three.js, body/gallery, full Studio or audio; editor and body import on interaction. Native scroll, limited particle count, low-size WebP, decode-gated hero crossfade and reduced-motion fallback. Lighthouse scores are synthetic and are not a guarantee for every browser/device/network.
