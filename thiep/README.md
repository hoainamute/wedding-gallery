# Thiệp cưới Hoài Nam & Lệ Hằng

Chạy: `npx.cmd serve thiep` rồi mở `http://localhost:3000`. Không cần build.

1. **Dữ liệu**: sửa object `CONFIG` ở đầu `app.js` (tên, ngày, địa điểm, ảnh, nhạc, QR, RSVP).
2. **Ảnh**: bỏ file WebP vào `assets/photos/`: `hero`, `bride`, `groom`, `album-01…08`. Thiếu file sẽ hiện placeholder. Ảnh chia sẻ Zalo: `assets/photos/og.jpg` (1200×630), sau khi deploy đổi `og:image` trong `index.html` thành URL tuyệt đối.
3. **Nhạc**: `assets/music/01.mp3…05.mp3`, đổi `title` trong `CONFIG.music`. Thiếu file mp3 thì tự phát bản piano demo tổng hợp bằng WebAudio (5 giai điệu, ~40s/vòng). Chỉ dùng nhạc được cấp phép; nguồn miễn phí: YouTube Audio Library, Pixabay Music, Free Music Archive (CC), Incompetech. Piano/guitar nhẹ, 60–90 BPM.
4. **QR mừng cưới**: đặt `qr-groom.webp`, `qr-bride.webp` vào `assets/photos/`, sửa số tài khoản trong `CONFIG.groom.bank` / `CONFIG.bride.bank`.
5. **Link bản đồ**: sửa `map` trong `CONFIG.events` (dán link Google Maps chia sẻ của nơi thật).
6. **RSVP**: tạo Google Apps Script Web app (`doPost` đọc `JSON.parse(e.postData.contents)` rồi `appendRow` vào Sheet), dán URL vào `CONFIG.rsvpUrl`.
7. **Link riêng**: `?to=Tên khách&w=trai|gai`, ví dụ `index.html?to=Anh%20Minh&w=trai`. Bỏ `w` để hiện cả hai tab Nhà Gái / Nhà Trai.
8. **Deploy**: đặt Root Directory là `thiep` (Vercel/Cloudflare Pages), không cần build command.
