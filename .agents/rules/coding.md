---
trigger: model_decision
description: Áp dụng khi viết hoặc chỉnh sửa HTML, CSS, JavaScript trong thiep/.
---
# Quy chuẩn lập trình (Coding)

- **Stack**: Vanilla HTML5/CSS3/ES6+, zero build step, zero framework nặng.
- **Responsive**: Mobile-first chuẩn `375px`, `viewport-fit=cover`, dùng `safe-area-inset-*` và `100dvh`. Desktop căn khung dọc giữa `max-width: 480px`, nền hai bên là ảnh mờ tông kem. Không bao giờ để cuộn ngang.
- **Chuyển cảnh & Hiệu năng**:
  - Duy nhất 1 bộ điều phối cảnh (`director()` dùng `IntersectionObserver` + scroll RAF).
  - Chỉ animate `transform` và `opacity` (60fps), easing `cubic-bezier(.2,.7,.2,1)`.
  - Tôn trọng `@media (prefers-reduced-motion: reduce)` cả trong CSS lẫn JS (`RM`).
  - Mọi ảnh dùng `loading="lazy"`, có đủ `width`/`height` và fallback SVG placeholder khi thiếu file.
  - Nhạc chỉ khởi tạo `AudioContext` sau cử chỉ chạm đầu tiên, tắt khi tab ẩn, lưu trạng thái bằng `localStorage` trong `try/catch`.
- **Thao tác sửa code**:
  - Sửa nhỏ tại chỗ bằng `edit_file`, không viết lại toàn bộ file khi chỉ đổi vài dòng.
  - Không đọc lại file vừa mới tạo/ghi.
  - Trả lời người dùng ngắn gọn 1–2 câu sau khi hoàn tất thao tác nhỏ.
