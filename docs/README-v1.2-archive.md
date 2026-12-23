# QU — The Wedding Experience v1.2.0

Website thiệp cưới Quốc Tuấn & Kiều Uyên, phong cách Quiet Luxury × Cinematic Romance. Next.js App Router, TypeScript, Tailwind CSS v4, GSAP/ScrollTrigger, Motion, Lenis, Lucide, Zod.

## Quick start

Yêu cầu Node.js 22+ (khuyến nghị LTS) và npm.

```bash
npm ci
npm run dev
```

Mở http://localhost:3000. Thiệp cá nhân hóa thử nghiệm: http://localhost:3000/?guest=Anh%20Minh. Đây chỉ là tên hiển thị, không phải cơ chế xác thực; không đưa dữ liệu nhạy cảm vào URL.

## 9 chapter

1. Phong bì 3D, mở dấu sáp, thiệp trượt lên; nhạc phát sau hành động bấm.
2. Hero điện ảnh, tên cặp đôi, điều hướng.
3. Chân dung cô dâu, chú rể.
4. Timeline câu chuyện.
5. Đếm ngược theo ngày ISO có múi giờ, lịch tháng, Google Calendar.
6. Thông tin hôn lễ và tiệc, chỉ đường khi đã cấu hình.
7. Album, lightbox, nút trước/sau và phím mũi tên/Escape.
8. RSVP và sổ lưu bút.
9. Lời cảm ơn.

Âm thanh có toggle, loop, trạng thái đĩa xoay, ghi nhớ khi tắt. Trình duyệt có thể từ chối play: bấm lại để thử. GSAP ScrollTrigger dùng reveal/parallax; Lenis cuộn mượt; Motion cho tương tác lưu bút và nút nhạc. Reduced motion được hỗ trợ. Tailwind v4 và CSS variables tạo design system, font tự host.

## Cấu hình nội dung

Chỉnh `src/config/wedding.ts`. Dữ liệu ngày 12.12.2027, câu chuyện, địa điểm và ảnh là **mẫu**, không phải thông tin thật. Đổi ngày ISO cùng múi giờ Asia/Ho_Chi_Minh, dateLabel, time/dateLabel sự kiện và start/end; điền venue, address, mapQuery (địa chỉ chính xác). Điền mapQuery sẽ kích hoạt nút Google Maps. Đổi tên/ảnh/nhạc theo nhu cầu. Chỉ chuyển `demo:false` sau khi toàn bộ thông tin thật đã được xác nhận. Thay ảnh OG trong hero hoặc cấu hình metadata riêng.

Ảnh demo: được tạo bằng AI, nhân vật hư cấu, không phải ảnh thật Quốc Tuấn/Kiều Uyên. Thay 4 file WEBP trong public/images bằng ảnh cưới của bạn (khuyến nghị ảnh hero chiều rộng 1920px, ảnh dọc riêng). Nhạc demo `public/music/our-forever.mp3` là bản instrumental tổng hợp nguyên gốc bằng script `scripts/generate-music.py`, không dùng sample/bản ghi bên thứ ba. Có thể thay bằng nhạc được bạn cấp phép, sửa đường dẫn trong config. Font tự host theo giấy phép OFL của các gói Fontsource.

## RSVP và guestbook: hai chế độ

- Không có env DB: API xác thực đầu vào, client lưu RSVP, lời chúc và khách mời trên localStorage. Không đồng bộ giữa thiết bị. V1.1 lưu danh sách khách mời, phản hồi, lời chúc và token demo trên localStorage; dữ liệu v1.0 cũ được nhập một lần khi khởi tạo dữ liệu. Giao diện nói rõ đây là demo.
- Có env DB: API Next.js ghi vào Supabase PostgreSQL; lời chúc mặc định chưa duyệt, chỉ lời chúc approved mới được public. RSVP không public. RLS bật và service role giữ riêng ở server. Trang /admin cho quản lý thiệp riêng, RSVP và lời chúc.

1. Tạo Supabase project.
2. Chạy `supabase/schema.sql`, `supabase/migration-v1.1.sql` và `supabase/migration-v1.2.sql` theo thứ tự trong SQL Editor (chỉ chạy migration chưa áp dụng nếu nâng cấp).
3. Copy `.env.example` thành `.env.local`. Điền SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_PASSWORD, ADMIN_SESSION_SECRET và SITE_URL. Không bao giờ thêm NEXT_PUBLIC_ vào service key.
4. Restart Next.js.
5. Test gửi RSVP/wish và duyệt wish qua Table Editor (approved=true).
6. Trước phát hành công khai: bật REQUIRE_INVITE=true nếu chỉ nhận RSVP riêng, thêm WAF/CAPTCHA nếu cần, chính sách quyền riêng tư, thời hạn xóa dữ liệu. V1.1 có giới hạn tốc độ theo phút trong PostgreSQL, không thay thế WAF; chỉ tin header proxy khi chạy sau Vercel hoặc proxy tin cậy. Không công khai service key, danh sách RSVP hay dữ liệu không cần thiết.

## Deploy Vercel

1. Push repository lên GitHub/GitLab/Bitbucket (không commit .env.local).
2. Import project trong Vercel, chọn Next.js; install `npm ci`, build `npm run build`, output để mặc định.
3. Đặt SITE_URL thành URL HTTPS production để Open Graph dùng URL thật. Nếu cần nhận phản hồi chung, đặt biến môi trường Supabase cho Production/Preview theo đúng database.
4. Deploy, test tên khách URL, opens/music, RSVP/guestbook, lịch và maps. Thêm domain riêng nếu muốn.
5. Preview trước, thay ảnh thật và xác minh ngày/địa điểm; đổi demo:false để cho phép indexing. Nếu muốn thiệp private, giữ noindex và bổ sung xác thực/token (noindex không phải access control).

## Kiểm thử

```bash
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Có thể dùng Chromium hệ thống: `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e`. E2E mặc định chạy chế độ demo (không có biến Supabase); test trong cả desktop và mobile emulation. Test live DB cần tạo dự án và env thật. Test thủ công trên iOS Safari & Zalo trước phát hành.

## Kiến trúc

```
src/app/           App Router, metadata, CSS, routes API
src/components/    WeddingExperience, GuestForms
src/config/        nội dung tập trung
src/lib/           validation, countdown, calendar, server-only DB access
public/            ảnh WEBP, soundtrack MP3
supabase/          SQL schema, RLS
tests/             unit + browser E2E
scripts/           tạo soundtrack demo
```

Không có secret thật trong source. Đã có admin, token invite, moderation và rate limit DB; có Turnstile CAPTCHA tùy chọn trong v1.2, chưa kiểm thử cloud Supabase thật hay Vercel live deployment. Đây là source code đầy đủ cho trải nghiệm thiệp cưới và integration Supabase, cần thiết lập thông tin cá nhân trước khi dùng thực tế.

## V1.1 — Upgrade guide

### Trải nghiệm website
- Texture giấy bằng CSS, dấu sáp nổi, ánh sáng phản chiếu, mở thiệp GSAP.
- Video hero MP4 10 giây được dựng từ ảnh demo (không phải footage pre-wedding thực tế). File 671KB, chỉ khởi tạo khi hero vào viewport và không bật ở reduced motion; poster fallback. Nút dừng video và cánh hoa riêng với nhạc.
- Album có swipe, thumbnails, previous/next, phím mũi tên và Escape.
- Hộp mừng cưới: chỉnh `gifts` trong config. Đặt ảnh QR do ngân hàng cung cấp trong public, nhập đúng ngân hàng/số tài khoản/chủ tài khoản và `enabled:true`. Mặc định không có mã QR thanh toán giả, không thực hiện giao dịch qua website.
- Trang `/thank-you` luôn xem được để kiểm tra. `thankYou.enabled=true` chuyển sang chế độ đóng RSVP; `autoAfterWedding=true` tự đóng sau giờ kết thúc tiệc và hiển thị link cảm ơn. Sửa cấu hình rồi redeploy nếu đổi ngày.

### Quản lý khách mời (admin)
1. Mở `/admin`. Demo không đăng nhập, dữ liệu chỉ trong trình duyệt đó.
2. Tạo thiệp: tên, số người tối đa (1–6). Hệ thống hiển thị link và QR PNG có thể tải.
3. Với production, token 256 bit tạo bằng crypto server và chỉ lưu SHA-256 trong DB; link private là bearer token (ai có link có thể trả lời). Lưu link trong kênh riêng. Nếu mất link, "Tạo link mới" thay token cũ và kích hoạt lại thiệp; "Thu hồi" làm token cũ vô hiệu.
4. Khách mở `/?invite=<token>` để cá nhân hóa và giới hạn RSVP. RPC PostgreSQL xác thực token, khóa row và upsert theo invitation_id; gửi lại cập nhật thay vì thêm bản ghi. Tên trên link token lấy từ DB.
5. Dashboard thống kê, tìm kiếm, xuất CSV RSVP, duyệt/ẩn/xóa lời chúc. Live data giới hạn 1000 dòng mỗi danh sách để phù hợp quy mô cưới nhỏ; chưa phân trang server. Demo lời chúc hiển thị ngay để dễ thử; dashboard có thể ẩn.
6. Login live bằng mật khẩu riêng (>=16 ký tự) và session secret ngẫu nhiên (>=32 ký tự); tạo bằng `openssl rand -hex 32`. Cookie HttpOnly, SameSite Strict, thời hạn 8 giờ, Secure trên HTTPS. Không cấu hình khóa thì live admin từ chối truy cập. Không đặt ADMIN_PASSWORD hoặc service role key dưới NEXT_PUBLIC.
7. Set REQUIRE_INVITE=true nếu chỉ khách có token mới được RSVP; `?guest=` cũ chỉ dùng hiển thị, không phải xác thực.
8. Admin login limit 5 lần/phút/IP, token lookup 60/phút/IP, RSVP và guestbook 12/phút/IP (SQL bucket). Dọn bucket cũ định kỳ; IP và bucket là biện pháp giảm spam cơ bản, không phải giải pháp chống bot toàn diện. URL token không được dùng cho tracking.

### Kiểm tra migration thật bằng PostgreSQL WASM
```bash
npm run test:db
```
PGlite thực thi schema/migration trên engine PostgreSQL cục bộ, kiểm tra token, cap, upsert, revoke, rate limit và quyền anon. Không giả định đã chạy trên cloud Supabase; sau khi cấu hình thật, kiểm thử staging gồm login/logout, link/QR mở ở thiết bị khác, token hết hiệu lực sau rotate/revoke, RSVP upsert, duyệt lời chúc, và export CSV. 

# v1.2 Wedding Website Studio

## Màn hình đầu
Không hiển thị ảnh cô dâu/chú rể, toàn bộ viewport là thiệp giấy và phong bì. Chỉ sau khi bấm mở mới khởi tạo ảnh hero/album và video/nhạc. Có responsive cho mobile nhỏ, tablet, landscape, desktop. Bản demo vẫn dùng tên/ngày/ảnh minh họa cũ.

## Studio
Mở /studio từ /admin. Tab Nội dung: tên, ngày ISO có offset, địa điểm (hai sự kiện), ảnh, nhạc, phim, story, album sắp xếp, gift đã xác minh, chế độ cảm ơn và Photo Wall. Tab Thiết kế: Ivory Luxury, Royal Emerald, Modern Black, monogram, dấu sáp, text, texture, typography, accent, preview. Bấm Xuất bản để lưu và tải lại thiệp; Khôi phục bản đã lưu bỏ các thay đổi chưa xuất bản. 
Tab Media nhận JPEG/PNG/WebP/MP4/MP3 hoặc MP4 audio tối đa 2 MB/file; live images được chuyển WebP và resize, loại file thực thi không hỗ trợ. Gallery chọn media đã upload và đổi thứ tự/xóa ảnh. Với video thực tế lớn hơn, đặt file trong public/video và sửa config khi deploy hoặc thiết kế tích hợp object storage/CDN riêng. V1.2 dùng bảng PostgreSQL lưu base64 cho phạm vi thiệp nhỏ; không thay thế CDN media. Demo localStorage có quota, lỗi dung lượng được hiển thị; không lưu dữ liệu khách thật trong demo.
Tab Khách & Import đọc CSV hoặc .xlsx (sheet đầu, header name,max_guests,segment), tối đa 250 dòng, xuất CSV link private ngay lúc tạo. Token chỉ lưu hash khi live. Cột segment: Chưa phân nhóm, Nhà trai, Nhà gái, Bạn bè, Đồng nghiệp. Import live atomic qua RPC.
Tab Bàn tiệc tạo/xóa bàn, phân chỗ theo số người tối đa của thiệp (dự trữ cả thiệp đã thu hồi để tránh overbooking khi kích hoạt lại). Xóa bàn giải phóng phân chỗ. 
/check-in cho owner hoặc staff: quét camera (HTTPS hoặc localhost, quyền camera), upload ảnh QR hoặc dán link/token, xác nhận số người một lần. Token đã check-in không thể check-in lại, không ghi nhận từng thành viên riêng. 
Photo Wall khách gửi ảnh và chú thích; live yêu cầu token hợp lệ, ảnh chờ duyệt. Chỉ ảnh approved công khai; quản trị xóa/ẩn/duyệt. Không gửi ảnh nhạy cảm, xin phép người trong ảnh.
Analytics ghi lượt xem/mở và Web Vitals (LCP, CLS, INP, FCP, TTFB) không gửi tên/token. Dashboard tính p75 trên tối đa 1000 mẫu gần nhất không phải báo cáo field-data quy mô lớn. Tắt trong CMS. Audit Log ghi các hành động chính, không lưu mật khẩu hay token. 

## Cài đặt database nâng cấp
- Mới: chạy schema.sql, migration-v1.1.sql, migration-v1.2.sql theo thứ tự.
- Đã chạy v1.1: backup rồi chạy migration-v1.2.sql.
- Điền STAFF_PASSWORD (>=16 ký tự, khác admin) để nhân viên chỉ truy cập check-in; owner vẫn quản lý đầy đủ. Session cũ v1.1 hết hiệu lực vì định dạng cookie thay đổi.
- CAPTCHA tùy chọn: cấu hình NEXT_PUBLIC_TURNSTILE_SITE_KEY và TURNSTILE_SECRET_KEY (Cloudflare Turnstile) cùng nhau; server xác minh RSVP, guestbook và Photo Wall trong live. Không có secret thì chỉ rate limit. Demo không gửi CAPTCHA thật.
- PWA: manifest, icon, service worker fallback ngoại tuyến chỉ cache offline.html. Không cache HTML/API riêng hay token. Không hỗ trợ RSVP offline; cần Internet. Cài đặt tùy khả năng trình duyệt.
- Trước phát hành: thay media/dữ liệu, xác minh gift QR, kiểm thử cloud thật trên staging, kiểm tra iOS/Zalo, xem analytics thực tế, thêm chính sách lưu/xóa dữ liệu. Lưu dữ liệu lớn vào storage/CDN khi cần. 

Ảnh/media do chủ tiệc tải lên được cấp URL công khai ngẫu nhiên để có thể dùng trong CMS. Không tải nội dung riêng tư chưa được phép chia sẻ. Ảnh khách gửi thì bị ẩn cho đến khi duyệt; khi thu hồi/xóa ảnh đã từng công khai, người đã tải xuống vẫn có thể giữ bản sao. V1.2 không có quản lý lịch sử phiên bản CMS hoặc xóa hình ảnh trên thiết bị khách.

Kết quả bản release: `docs/TEST-REPORT.md` và `docs/LIGHTHOUSE-SUMMARY.json`. Các ảnh chụp v1.0 không còn trong archive v1.2 để tránh nhầm thiết kế cũ. Xem giao diện bằng npm run dev.
