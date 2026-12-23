# Production release checklist
- [ ] Replace fictional photos, demo film and optional music with licensed personal assets.
- [ ] Confirm wedding date/time/timezone and map query; confirm post-wedding behavior.
- [ ] Confirm gift beneficiary/bank/account/QR using a trusted source; never publish example payment data.
- [ ] Apply schema and migration in Supabase staging; backup v1.0 first.
- [ ] Set SITE_URL (HTTPS), ADMIN_PASSWORD, ADMIN_SESSION_SECRET, DB service role keys only on server in Vercel.
- [ ] Keep demo mode clear until real deployment; noindex is not access control.
- [ ] Create private invitation, scan QR from second device, test cap/decline/resubmit/rotate/revoke.
- [ ] Verify guestbook approval, CSV output, password and logout. Add WAF/CAPTCHA and privacy policy if public.
- [ ] Run npm ci, npm run typecheck, npm run lint, npm test, npm run test:db, npm run build, npm run test:e2e.
- [ ] Check Lighthouse, iOS Safari, Zalo WebView and slow mobile before sharing.

## v1.2
- [ ] Chạy migration-v1.2.sql, xác minh Studio publish và staff session.
- [ ] Cấu hình Turnstile site key/secret đồng thời nếu muốn CAPTCHA.
- [ ] Kiểm tra upload ảnh/photo wall, duyệt và ẩn ảnh từ hai thiết bị.
- [ ] Import CSV/XLSX có mẫu, lưu link riêng, phân bàn, scan QR camera/ảnh, check-in lặp.
- [ ] Kiểm tra quyền staff không truy cập Studio/admin; lưu và xóa nhật ký theo chính sách.
- [ ] Kiểm tra manifest và offline fallback qua HTTPS, không cache thông tin riêng.
- [ ] Đo Lighthouse trên bản Vercel thật và xem Core Web Vitals sau khi đủ mẫu.

## v1.3 override / acceptance
- [ ] Set WEDDING_MODE=production explicitly; omit only for isolated browser-local demo.
- [ ] Apply migration-v1.3 and verify private tu-wedding-media bucket and project limits.
- [ ] Verify pending object not publicly readable, successful direct upload and finalize, signed video Range/playback, delete, hidden photo, expired signed URL.
- [ ] Inspect and periodically clean abandoned pending media and matching objects.
- [ ] Test with real iOS Safari, Android Chrome, Zalo webview, tablet orientation; confirm camera QR permission and audio activation.
- [ ] Test real staging Vercel and Supabase auth/Turnstile, no credentials exposed.
- [ ] Confirm photos, music license, time, address, gifts and privacy before distributing invites; verify local/demo copy is not used for real RSVPs.

## v1.4 WebGL release acceptance
- [ ] No SQL migration required on v1.3; existing JSON settings migrate via schema defaults.
- [ ] Test Atelier WebGL, CSS, classic, instant, reduced motion, unavailable WebGL2, context loss, Skip, portrait/landscape and GPU cleanup.
- [ ] Test decoded cinematic transitions, still/film modes, grading, vignette, pitch/zoom/letterbox and offscreen pause.
- [ ] Test actual iPhone Safari, Android, Zalo and low-memory devices; budget target FPS and switch to CSS/Instant if needed.
- [ ] Re-run Lighthouse on deployed domain using same test profile; initial page score is not an opened-scene animation benchmark.

## v1.5 Signature release acceptance
- [ ] Review auto/explicit layout, all palette overrides and accessible contrast on real content.
- [ ] Test drag threshold, cancel, touch capture, keyboard, tap, WebGL fallback and reduced motion.
- [ ] Verify screen stays covered while scene/body loads, no popup and visual handoff, sound volume and 15s opening.
- [ ] Verify original demo sound/track playback, actual licensed music only in production.
- [ ] Disable demo flag and remove toy QR from live invitations; verify all real banking details separately.
- [ ] Export/import design JSON, local compatibility and actual hosted settings save.

## v1.6 Rose Couture release acceptance
- [ ] In a clean browser confirm Rose Couture + Rose Gatefold; prior user settings remain intact on upgrade.
- [ ] In local mode, change all five cover types in quick settings and replay each; verify saved selection in Studio and reload; test theme, font and music changes on mobile.
- [ ] In production mode, confirm no quick settings gear and no browser-local overrides; use authenticated Studio.
- [ ] Verify no opening Foley; review music volume, icon-only accessible play/pause and rights-cleared recording.
- [ ] Read both ceremony cards at 320px and landscape; verify date, time, address and live direction link.
- [ ] Verify rose petal texture, pause/reduced motion, mobile animation and no layout overflow.

## v1.7 Haute Couture release acceptance
- [ ] Slow /api/settings and inspect that saved theme/style is the first visible wedding root; live mode ignores local edits.
- [ ] Verify all 9 arrivals, 3 stage options, selected custom colors, motion modes, direct entry without autoplay.
- [ ] Test CSS skip, explicit WebGL, adaptive touch CSS, unsupported context and reduced motion; test genuine low-end Android/Safari/Zalo.
- [ ] Test portrait with actual licensed hero image, image load failure and cinematic decode gate.
- [ ] Re-run Lighthouse on staging; confirm mobile texture chosen, no default asset flash, no real guest data shared in local mode.
