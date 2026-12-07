---
trigger: model_decision
description: Áp dụng khi chỉnh sửa giao diện, màu sắc, font chữ, bố cục hoặc ảnh của thiệp cưới.
---
# Quy chuẩn thiết kế (Design System)

- **Bảng màu thiệp cứng**:
  - Nền giấy kem: `#FBF7EC` (`--cream`) + hạt giấy SVG `feTurbulence` opacity `4%`.
  - Chữ chính nâu ấm: `#7A5230` (`--ink`).
  - Màu nhấn đỏ cam: `#D9482B` (`--acc`) — **chỉ dùng** cho khung viền kép `1px` (viền ngoài `8px`, viền trong `14px`), thanh tiến trình `1px` mép phải, trái tim đánh dấu ngày cưới và nút thả tim.
- **Typography (bắt buộc `subset=vietnamese`)**:
  - Display: `Cormorant Garamond` weight `300`, chữ hoa, `letter-spacing` rộng.
  - Script: `Pinyon Script` — **chỉ dùng** cho dòng `"the wedding day"`.
  - Body/phụ: `Be Vietnam Pro` weight `300/400`.
  - Chênh lệch cỡ chữ mạnh giữa tên chính và thông tin phụ; ngày xếp dọc `01 / 01 / 27`; ngăn cách bằng đường kẻ mảnh và đường chấm chấm (`dotted`).
- **Ảnh**: Khung kiểu ảnh in viền trắng (`.print`), nghiêng `1–2°`, tỉ lệ cắt đa dạng, phủ `filter: sepia(.12) saturate(.9)`.
- **CẤM TUYỆT ĐỐI**:
  - Gradient tím/hồng, glassmorphism (`backdrop-filter: blur`), bóng đổ mờ (`box-shadow` nặng).
  - Emoji làm icon — mọi icon phải là SVG nét mảnh tự vẽ.
  - Card bo tròn xếp lưới đều kiểu template.
  - Lặp lại cùng một kiểu `fade-in` giống nhau ở mọi cảnh.
