# Trạng thái dự án (Status)

- **Cập nhật lần cuối**: 2026-12-07
- **Lõi hoạt động**: `thiep/` (`index.html`, `style.css`, `app.js`)
- **Nhánh backup trước khi dọn**: `backup/pre-cleanup` (`bcb497d`)

## Đã xong
- [x] Xây dựng thiệp cưới online một trang cho Hoài Nam & Lệ Hằng (`01.01.2027`) theo phong cách thiệp cứng + nhịp kể chuyện CineLove.
- [x] Tích hợp intro phong bì 3D, lịch tháng trái tim, đếm ngược, tab sự kiện Nhà Gái/Nhà Trai (`?w=trai|gai`), tải `.ics`, album collage + filmstrip + lightbox, QR mừng cưới + copy STK, RSVP + sổ lưu bút + bong bóng lời chúc, thanh dock + thả tim.
- [x] Nhạc nền playlist 5 bài có crossfade 1.5s và fallback piano tổng hợp WebAudio khi thiếu `.mp3`.
- [x] Kiểm tra hiển thị ở `375×667`, `375×812`, `1440×900` (không lỗi JS, không cuộn ngang).
- [x] Dọn sạch 28 file không liên quan (`101.3 KB`), tạo `.gitignore`, bộ `.agents/rules/` và tài liệu `docs/`.
- [x] Bổ sung lớp `<canvas id="fx">` hạt giấy/cánh hoa trôi nhẹ 60fps, hệ thống 4 theme (`CONFIG.theme` + `?theme=`), `index.html` chuyển hướng giữ nguyên query params ở root và `vercel.json` để deploy không bị 404.
- [x] Thiết kế lại toàn bộ giao diện theo phong cách editorial Vowry (`vowry.me`): Hero full-bleed có khung viền kép & monogram, chân dung khung vòm Arch, họa tiết SVG, nút đĩa nhạc tròn gọn góc phải, VietQR tự động, ảnh cưới demo độ phân giải cao và 4 theme (`paper-vermilion`, `ivory-olive`, `magnolia-blush`, `crimson-royal`).
- [x] Redesign toàn bộ từ đầu theo mẫu `vowry.me/ngocnam-tuyetmai` (`template-5` — bảng màu Vàng Cổ Điển `#966905` / `#c8a95c` / kem sáng `#fffbf5`), đã tối ưu 19 ảnh cưới thật từ `image/` (1.81 MB tổng) vào `thiep/assets/photos/` và loại `image/` khỏi `.gitignore`.
- [x] Thiết kế bản mặc định mới theo mẫu **Hoa Rum Trắng** (`thieponline.app/vi/mau-thiep/hoa-rum-trang/demo`): bảng màu màu nước `#fbfaf6` / `#5c5f3e` / `#6c7e54` / `#e3e6d4` / `#a78555`, minh họa SVG Hoa Rum Trắng góc & khung vòm Arch, kết hợp toàn bộ 19 ảnh cưới thật.
- [x] Tái tạo trọn bộ từ A–Z theo đúng bố cục gốc **Hoa Rum Trắng** (`Beau Rivage` + `Lora` + `Libre Baskerville`): Intro thẻ nổi + dấu sáp trái tim vỡ + cánh hoa rơi, Header màu nước tên so le, Thông tin lễ cưới + ngày cỡ lớn, Album 3D Coverflow Carousel, Thông tin tiệc + đếm ngược 1 dòng + lịch tháng trái tim + bản đồ Google Maps nhúng, Dress Code, Lịch trình dọc, Sổ lưu bút, Hộp quà mừng 2 phong bì nghiêng + Modal VietQR và nút nhạc tròn góc dưới phải.
- [x] Chuyển sang full-screen desktop responsive, mặc định Nhà Gái đặt tên Cô Dâu trước (**Lệ Hằng & Hoài Nam**, tự đảo khi `?w=trai`), nén & mã hóa 10 ảnh sang `p01.enc`..`p10.enc` (`544.3 KB` tổng) giải mã vẽ lên `<canvas>` chống tải trực tiếp.
- [x] Gắn tọa độ & link Google Maps chính xác cho **Thiện Nga** (`12.7986633,109.35498`) và **Công Quang** (`12.8368363,109.3649711`); bổ sung tự động cuộn mượt sau khi mở thiệp và dừng ngay khi người dùng chạm/bấm/lăn chuột.
- [x] Gắn file nhạc MP3 thật `thiep/assets/music/Gặp Gỡ, Yêu Đương Và Được Bên Em.mp3` (`3.75 MB`), tự phát êm (fade-in 1.2s) ngay khi bấm Mở thiệp, lặp tự động và tắt khi ẩn tab.

## Đang làm
- Chưa có tác vụ dở dang.

## Việc tiếp theo (Checklist)
- [ ] Thay ảnh cưới thật (`.webp`) và ảnh OpenGraph `og.jpg` (`1200×630`) vào `thiep/assets/photos/`.
- [ ] Chép file nhạc `mot-doi.mp3` (*Một Đời — Bùi Trường Linh*) vào `thiep/assets/music/` và đổi `CONFIG.music[0].src` (hiện đang chạy tạm file thật `wedding-demo.mp3` — *Gymnopédie No. 1*, CC-BY Incompetech).
- [x] Gắn đủ STK & VietQR thật cho cả hai bên (Chú Rể `VCB 0181003610597`, Cô Dâu `VCB 1017042089`) và cập nhật giờ tiệc Nhà Trai (đón khách `11:00`, khai tiệc `11:30`).
- [x] Tạo 2 đường dẫn riêng dễ phân biệt: `/le-hang` (Nhà Gái — Lệ Hằng & Hoài Nam) và `/hoai-nam` (Nhà Trai — Hoài Nam & Lệ Hằng), hỗ trợ kèm `?to=Tên%20Khách`.
- [x] Đã gỡ hoàn toàn mục Hộp quà mừng, mã QR ngân hàng và Dress Code theo yêu cầu (giữ lời cảm ơn & footer Hoa Rum Trắng tinh tế).
- [ ] Tạo Google Apps Script Web App nối Google Sheet và dán URL vào `CONFIG.rsvpUrl`.
- [x] Deploy thành công trên Vercel (`https://lehang-hoainam-wedding-letter.vercel.app`) và cập nhật toàn bộ thẻ `og:image` / `og:url` sang URL tuyệt đối cho Zalo/Messenger.

## Lỗi đã biết
- Khi chưa có file ảnh và nhạc thật trong `thiep/assets/`, DevTools sẽ báo 404 các file đó (giao diện vẫn chạy bình thường nhờ SVG placeholder và WebAudio piano).
- `CONFIG.rsvpUrl` đang để rỗng nên form RSVP chỉ lưu tạm trên `localStorage` của máy khách.

## Quyết định đang chờ người dùng
- Có muốn đưa 3 file trong `thiep/` ra thẳng thư mục gốc để không cần cấu hình Root Directory = `thiep` khi deploy hay giữ nguyên thư mục `thiep/`?
- Có cần gắn Google Apps Script `doGet` để tải lời chúc thật từ Google Sheet lên bong bóng lời chúc (`#barrage`) không?
