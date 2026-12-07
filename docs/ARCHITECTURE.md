# Kiến trúc hệ thống (Architecture)

## 1. Sơ đồ file

```text
thiep/
├── index.html          # Khung trang, Open Graph, Google Fonts, container tĩnh (#bg, #frame, #stage, #intro, #lb)
├── style.css           # Design tokens (:root), layout mobile-first (375–480px), animation từng cảnh, reduced-motion
├── app.js              # CONFIG (đầu file) + dựng DOM + nhạc WebAudio/MP3 + lịch tháng + album/lightbox + RSVP + đạo diễn cảnh
├── README.md           # Hướng dẫn sử dụng nhanh 10 dòng
└── assets/
    ├── photos/         # hero.webp, bride.webp, groom.webp, album-01..08.webp, qr-groom.webp, qr-bride.webp, og.jpg
    └── music/          # 01.mp3 .. 05.mp3 (tùy chọn; thiếu sẽ dùng WebAudio piano)
```

## 2. Luồng khởi động (Lifecycle)

```text
Tải index.html → nạp style.css + Google Fonts → defer app.js
  1. Đọc URL params (?to=, ?w=) và localStorage (trạng thái nhạc, draft RSVP, wishes).
  2. Dựng HTML cho #intro (phong bì), #stage (9 cảnh), #player (trình phát nhạc), #barrage, #dock.
  3. hydrate(stage): nạp ảnh lazy, gắn fallback SVG placeholder khi thiếu file ảnh/QR.
  4. Chờ người dùng chạm phong bì (#env → openCard()):
     - Mở nắp 3D (900ms) → trượt thiệp lên → phóng to mở khóa cuộn (.opened).
     - Khởi tạo AudioContext (trong user gesture) và phát nhạc (MP3 hoặc fallback WebAudio piano).
     - Kích hoạt director() (IntersectionObserver threshold 0.18 + scroll RAF cho thanh tiến trình & parallax).
     - Bắt đầu startBarrage() (bong bóng lời chúc trôi góc dưới trái).
```

## 3. Cách nạp `CONFIG`

- Toàn bộ dữ liệu nằm trong hằng số `CONFIG` (dòng 4–49 của `thiep/app.js`).
- Các hàm dựng template (`fam`, `row`, `panel`, `gift`, `buildCalendar`, `frames`) đọc trực tiếp từ `CONFIG` rồi ghi vào `#intro` và `#stage` trước khi chạy `hydrate()`.

## 4. Cách đăng ký thêm 1 cảnh mới

1. Thêm thẻ `<section class="scene s-<ten>" id="sec-<ten>" data-s="<ten>">` vào chuỗi `stage.innerHTML` trong `thiep/app.js`.
2. Gắn các lớp hiệu ứng vào phần tử con (`a-wipe`, `a-clip-l`, `a-clip-r`, `a-pop`, `a-track`, `a-slide`, `a-draw`, `a-fade`) và độ trễ `--d:150ms`.
3. Thêm CSS tương ứng cho `.s-<ten>` trong `thiep/style.css` (dùng đơn vị `var(--u)` để co giãn theo khung `375–480px`).
4. `director()` tự động quan sát mọi `.scene`, không cần đăng ký JS thủ công. Nếu muốn lối tắt ở thanh đáy, thêm `<a href="#sec-<ten>">` vào `dock.innerHTML`.

## 5. Điểm mở rộng chính

- **Tách dữ liệu đa cặp đôi**: chuyển `CONFIG` ra file ngoài `config/<slug>.js` và nạp động trước `app.js`.
- **Backend lời chúc realtime**: thay lưu tạm `localStorage` bằng `fetch` GET/POST tới Google Apps Script hoặc Supabase.
- **Đa ngôn ngữ**: tách chuỗi nhãn giao diện ra object `I18N[lang]` theo tham số `?lang=vi|en`.
