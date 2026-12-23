# TU Signature v1.5 — Thiết kế, tương tác và vận hành

## Design tokens
`src/lib/design-tokens.ts` là nguồn theme duy nhất cho palette, tên theme, default layout, cánh hoa và nhạc demo. Theme 15 bộ: 9 bộ cũ và Rosewood Couture, Peony Silk, Dusty Rose Époque, Burgundy Velvet, Lavender Pearl, Mocha Satin. `designClasses` + `designStyle` được dùng trên trang thiệp, Studio preview và trang cảm ơn; CSS variables kiểm soát nền, màu chủ đạo, accent, chữ, đường viền, bề mặt, vật liệu phong bì, dấu sáp và ánh sáng. CSS section, nút, lịch, form, album, footer, gift, Hero shading đồng bộ. Màu custom trang và primary tùy chỉnh bổ sung; khách hàng cần kiểm tra tương phản khi chọn màu riêng.

- Editorial: ảnh chân dung vòm, bố cục story hai cột.
- Classic: story ảnh ngang + nội dung giữa, album grid đều, card bo góc.
- Modern: bố cục chữ canh trái trên desktop, đảo vị trí ảnh story, gallery đều, card vuông.
- Auto dùng layout của palette; Studio cho phép override, chọn khung portrait và mật độ section độc lập.
- Cormorant Garamond (bao gồm font italic thật và Vietnamese glyphs), Georgia, Be Vietnam Pro; font nhấn, font body, tỉ lệ heading, 13–18 px body. Cỡ input tối thiểu 16px để hạn chế zoom iOS, line-height 1.75.
- Preset JSON roundtrip validate bằng Zod, tối đa 100KB file import. Preset lưu theme, layout, typography, hiệu ứng, giấy và monogram. Không gồm dữ liệu khách, media hoặc thông tin thanh toán.

## Opening state machine

Closed → pointer scrub (optional) → CSS animation or WebGL lazy load → Hold final frame → Body ready → opacity-handoff → Opened.

- PointerEvent capture: kéo lên hoặc kéo ngang, progress 0–0.8. Trước ngưỡng 0.28, reset về closed; sau ngưỡng, animation CSS tiếp tục bằng negative delay từ vị trí hiện tại. Không re-render React mỗi lần pointer move. Drag ưu tiên CSS để bám sát tay người dùng, không chuyển đột ngột sang canvas; tap/nút mở dùng Three.js theo engine lựa chọn.
- Three.js: phong bì dày, nắp bản lề, wax mesh, giấy cong nhẹ trong lúc rút, material PBR + clearcoat, key/rim light. Camera khởi điểm theo kích thước cover; adaptive chất lượng hạ pixel ratio và tắt bóng nếu nhiều frame chậm. Đây là mô hình procedural, không phải mô phỏng vật lý giấy chính xác hoặc ảnh chụp bàn tay.
- Không hiện modal hay hộp chuẩn bị WebGL. Chỉ khi render frame đầu mới fade vào canvas. Background matching, no final-frame dissolve; Body import ngay từ click để chuẩn bị Hero trước khi bỏ cover. Giải phóng renderer, context, texture và geometry sau handoff. Lỗi GPU/import có fallback CSS, timeout dựa trên duration; có nút skip ở WebGL. Reduced motion / Instant không chạy scene.
- Mở 0.7–15s; handoff 0.1–1.5s. Studio preview thử CSS/WebGL; thao tác kéo thật trên trang public.
- Native CSS reveal + IntersectionObserver; GSAP không còn tải chỉ để reveal mỗi section; Lenis vẫn tùy chọn desktop. Hero hai lớp ảnh decode trước khi đổi, pause khi không nhìn thấy hoặc người dùng yêu cầu.

## Âm thanh và QR
`public/music/`: Our Forever và 4 demo instrumental nguyên gốc: Mãi bên nhau, Thương một đời, Ngày mình chung đôi, Bình yên có nhau. Đây là tên của bản demo sáng tác bằng tổng hợp âm, không phải các bản thu ca khúc thương mại hay bản cover. Script reproducible `scripts/generate-demo-audio.py` cần Python+NumPy và FFmpeg, không cần cho runtime. Ba foley giấy/lụa/sáp tổng hợp, chỉ phát sau gesture, tùy chỉnh volume/disable. Không đảm bảo audio auto-play ngoài user gesture trên iOS.
Gợi ý nếu có quyền sử dụng bản ghi: Chỉ cần có nhau, Một nhà, Nơi này có anh, Hơn cả yêu; tự tải file được cấp phép qua Studio. Không kèm các bản thu này.
QR demo có text TU WEDDING DEMO - KHONG THANH TOAN. Không chứa URL, tài khoản hoặc thông tin chuyển khoản. Chỉ hiện trong demo; thông tin thật cần bật từng mục và cung cấp QR đã xác minh.

## Tương thích
Các trường JSON mới có default, dữ liệu local v1.4 đọc được, không cần SQL migration. Local browser isolated, admin public theo yêu cầu; Production Mode phải bật explicit và thiết lập auth/Supabase. Giữ migrations 1.1–1.3.
