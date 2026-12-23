# TU v1.4 WebGL architecture

## First paint and loading strategy

The App Router page prerenders the CSS closed card and receives validated default settings as server props. A lightweight client fetch resolves local/production settings. Only edited browser-local settings load Zod dynamically; no Three.js or opened WeddingBody module is loaded before opening. Images, music and film remain unloaded before user intent. Browser-local analytics use the same v1.2 keys. A click starts the optional scene and imports the WeddingBody. CSS 3D remains for unsupported WebGL and the selected CSS/classic mode. Reduced motion or Instant bypass all opening animation. This design deliberately does not run a 3D render loop on the landing screen.

## Renderer lifecycle

OpeningPlayer dynamically imports WebGLInvitation only after interaction, with a 4.5-second import deadline. WebGLInvitation creates a real WebGL2 renderer with alpha and the current theme palette, a PerspectiveCamera, extruded beveled paper pockets/flap with a hinge group, thickness-based BoxGeometry, paper grain texture, wax geometry and monogram texture, card print, shadow-receiving plane, key + fill lights. Timeline uses normalized progress based on elapsed time, independent of frame count. GPU frame rate is capped at configured 30/60 fps target and resolution adapts to device and quality. No requestAnimationFrame loop survives completion; dispose all textures/geometries/materials, cancel rAF, disconnect ResizeObserver, dispose renderer and release context. Context failure or loss falls back to CSS, with a separate shell watchdog and accessible Skip button. These are artistic procedural meshes, not raytraced/physically simulated paper or real cloth. FPS depends on device.

## Studio

Design → Hiệu ứng mở thiệp: Auto/WebGL/CSS engine, Atelier/Classic/Instant opening, duration, quality, dolly/orbit/overhead camera, warm/neutral/dramatic lighting, shadows, target FPS, hover. Classic is CSS even if WebGL selected; Instant/reduced motion always win. Preview uses the identical renderer or CSS fallback. Existing theme, monogram, seal, paper and accent apply to 3D. Settings/presets saved via existing local/production persistence. No new SQL migration.

Hero: still/cinematic/film, decoded two-slot image buffers, shot duration, crossfade, varied/push/pull/pan/static frame motion, zoom intensity, vignette, color grade, optional letterbox, text entrance, scroll reveal, smooth scroll, petal effects and audio controls. CSS compositor animation only; film separate and pauses off-screen. Shots are images with cinematic framing, not real footage. Controls persist via Publish.

## Production checks

Use Node 22+, `npm ci`, `npm run build`, `npm run start`. Lighthouse is a synthetic initial-cover test, not GPU FPS or field Core Web Vitals. Test WebGL on physical devices, thermal conditions, memory constrained browsers, iOS Safari and Zalo. Use CSS or Instant mode if necessary. Previous Supabase migrations remain required for live deployment; no v1.4 DB migration. Hosted config and live Storage not verified without project credentials.

## v1.5 override
See SIGNATURE-DESIGN-SYSTEM.md for current state machine. Pointer drag scrubs CSS geometry without forcing a GPU scene swap, tap retains Three.js. v1.5 removes the preparation banner, retains the final WebGL frame through the body handoff, aligns the initial camera to the physical CSS envelope, deforms the card slightly during extraction, and uses adaptive resolution/shadow shedding. CSS reveal replaces per-element GSAP loading. Opening time max 15s; watchdog is duration + 7.5s. The preview artwork remains procedural rather than photorealistic physics.
