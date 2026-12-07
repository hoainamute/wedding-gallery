# Hệ thống thiết kế (Design System)

Thiết kế bám sát thiệp cứng giấy kem, chữ nâu ấm, khung viền kép đỏ cam kết hợp cuộn kể chuyện kiểu CineLove.

## 1. Token màu (`thiep/style.css` `:root`)

| Token | Giá trị | Vai trò |
| :--- | :--- | :--- |
| `--cream` | `#FBF7EC` | Nền giấy kem ấm + hạt giấy SVG `feTurbulence` (`opacity: 0.04`) |
| `--ink` | `#7A5230` | Toàn bộ chữ chính, chữ phụ, icon nét mảnh, đường kẻ & chấm chấm |
| `--acc` | `#D9482B` | **Chỉ dùng** cho khung viền kép `1px` (`inset: 8px` & `14px`), thanh tiến trình `1px` mép phải, trái tim ngày cưới và nút thả tim |

### Bộ theme mở rộng (`CONFIG.theme` hoặc `?theme=`)
- `paper-vermilion` *(mặc định)*: `#FBF7EC` / `#7A5230` / `#D9482B` (thiệp cứng giấy kem viền đỏ cam).
- `ivory-olive`: `#F7F5EE` / `#3F4A3C` / `#8C6D46` (ngà voi – xanh rêu – đồng).
- `linen-burgundy`: `#FAF5F0` / `#5C3A31` / `#8E2430` (vải lanh – nâu trầm – đỏ đô).
- `warm-champagne`: `#FAF6EE` / `#4A3F35` / `#B08948` (champagne – nâu ấm – vàng cổ điển).

## 2. Typography (bắt buộc `subset=vietnamese`)

| Token | Font | Weight | Quy tắc dùng |
| :--- | :--- | :---: | :--- |
| `--disp` | `Cormorant Garamond` | `300`, `400`, italic `300` | Tên cô dâu chú rể, tiêu đề cảnh, ngày xếp dọc, số đồng hồ (chữ hoa, `letter-spacing: 0.04–0.12em`) |
| `--script` | `Pinyon Script` | `400` | **Chỉ dùng** cho dòng `"the wedding day"` |
| `--body` | `Be Vietnam Pro` | `300`, `400` | Địa chỉ, mô tả, nhãn `.xs` (`letter-spacing: 0.34em`), form RSVP, nút |

## 3. Khung & Đơn vị tỉ lệ

- **Khung chuẩn**: Mobile-first `375px`, Desktop căn giữa `max-width: 480px`, chiều cao `100dvh`, hỗ trợ `viewport-fit=cover` và `safe-area-inset-*`.
- **Đơn vị co giãn**: `--u: calc(min(100vw, 480px) / 100)` giúp mọi cỡ chữ và khoảng cách tỷ lệ đồng nhất từ `375px` đến `480px`.
- **Ngăn cách**: đường kẻ dọc `1px` và đường chấm chấm (`1px dotted rgba(122,82,48,.55)`).

## 4. Motion & Chuyển cảnh

- **Easing chuẩn**: `--e: cubic-bezier(.2, .7, .2, 1)`.
- **Thời lượng**: `600ms–1100ms` (riêng mở nắp phong bì 3D `rotateX(180deg)` là `900ms`, crossfade nhạc `1500ms`).
- **Hiệu năng**: Chỉ animate `transform`, `opacity` và `clip-path`. Tôn trọng `@media (prefers-reduced-motion: reduce)`.
- **Kiểu vào riêng**: `.ch` (từng ký tự), `.a-grow` (ngày dọc), `.a-wipe` (clip-path dọc), `.a-clip-l`/`.a-clip-r` (clip ngang), `.a-l`/`.a-r` (bay ngược chiều), `.a-pop`, `.a-track`, `.a-slide`, `.a-draw`.

## 5. Quy tắc ảnh & Danh sách CẤM

- **Ảnh in (`.print`)**: viền trắng `padding: 1.6u`, viền nâu mảnh `rgba(122,82,48,.22)`, nghiêng `±0.8°..1.9°`, bộ lọc màu `sepia(.12) saturate(.9)`.
- **CẤM**: gradient tím/hồng, glassmorphism, bóng đổ mờ, emoji làm icon, card bo tròn xếp lưới đều, lặp lại 1 kiểu `fade-in` cho mọi cảnh.
