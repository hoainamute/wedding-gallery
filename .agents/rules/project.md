---
trigger: always_on
---
# Quy tắc dự án — Thiệp Cưới Online

- **Mục tiêu**: Thiệp cưới online một trang (vanilla HTML/CSS/JS, không build step) cho Hoài Nam & Lệ Hằng (01.01.2027), bám sát thiệp cứng giấy kem viền kép đỏ cam và nhịp kể chuyện kiểu CineLove.
- **Cấu trúc thư mục**:
  - `thiep/index.html`, `thiep/style.css`, `thiep/app.js`: lõi thiệp cưới.
  - `thiep/assets/photos/`, `thiep/assets/music/`: ảnh WebP và nhạc MP3.
  - `docs/`: tài liệu kiến trúc, cấu hình, nội dung, trạng thái.
  - `.agents/rules/`: quy chuẩn làm việc của agent.
- **Quy trình phiên làm việc**:
  - Đầu phiên: đọc `docs/STATUS.md` trước khi sửa code.
  - Cuối phiên: cập nhật `docs/STATUS.md` (đã xong, lỗi đã biết, việc tiếp theo).
- **Dữ liệu nguồn duy nhất**: Mọi nội dung (tên, hai họ, ngày cưới, địa điểm, link map, ảnh, nhạc, QR, lời chúc, RSVP URL) chỉ đặt trong `CONFIG` ở đầu `thiep/app.js`. Không hardcode nội dung rải rác trong HTML/CSS.
- **Kiểm tra nguồn sự thật**: Đối chiếu nội dung chữ/ngày/địa điểm với `docs/CONTENT.md` trước khi sửa.
