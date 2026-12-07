# Hướng dẫn cấu hình (`CONFIG` trong `thiep/app.js`)

Mọi dữ liệu hiển thị nằm trong object `CONFIG` ở đầu file `thiep/app.js`.

| Khóa | Kiểu dữ liệu | Ý nghĩa | Ví dụ |
| :--- | :--- | :--- | :--- |
| `theme` | `string` | Bộ màu (`paper-vermilion`, `ivory-olive`, `linen-burgundy`, `warm-champagne`); có thể thử nhanh qua `?theme=` | `'paper-vermilion'` |
| `canvasFx` | `boolean` | Bật/tắt lớp `<canvas>` hạt giấy & cánh hoa trôi nhẹ (tự tắt khi `prefers-reduced-motion`) | `true` |
| `groom` / `bride` | `Object` | Thông tin chú rể / cô dâu (`short`, `first`, `last`, `rank`, `bank`) | `{ short: 'HOÀI NAM', first: 'NGUYỄN', last: 'HOÀI NAM', rank: 'Út Nam', bank: {...} }` |
| `*.bank` | `Object` | Thông tin mừng cưới (`name`, `no`, `holder`, `qr`) | `{ name: 'Vietcombank', no: '0123456789', holder: 'NGUYEN HOAI NAM', qr: 'assets/photos/qr-groom.webp' }` |
| `ymd` | `[number, number, number]` | Năm, tháng, ngày dương lịch (dùng dựng lịch tháng & `.ics`) | `[2027, 1, 1]` |
| `date` | `string` (ISO 8601) | Mốc thời gian đếm ngược | `'2027-01-01T00:00:00+07:00'` |
| `dateText` | `string` | Chuỗi ngày hiển thị trên thiệp | `'01.01.2027'` |
| `weekday` | `string` | Thứ trong tuần | `'Thứ Sáu'` |
| `lunar` | `string` | Ngày âm lịch | `'(Nhằm ngày 24 tháng 11 năm Bính Ngọ)'` |
| `quote` | `string` | Câu châm ngôn tình yêu dưới Hero Cover | `'Giữa muôn vàn chặng đường...'` |
| `families.gai` / `.trai` | `Object` | Hai họ (`label`, `title`, `father`, `mother`, `addr`) | `{ label: 'Nhà Gái', title: 'LỄ VU QUY', father: 'TRẦN MINH HÙNG', ... }` |
| `events.gai` / `.trai` | `Object` | 2 mốc `ceremony` & `party`, mỗi mốc gồm `time`, `venue`, `addr`, `map` | `{ time: '17:00', venue: 'NHÀ HÀNG...', addr: '...', map: MAP('...') }` |
| `photos` | `Object` | Đường dẫn ảnh (`hero`, `bride`, `groom`, `album: string[]`) | `album: ['assets/photos/album-01.webp', ...]` |
| `music` | `Array<{src, title}>` | Danh sách phát (5 bài MP3; thiếu file tự chạy piano WebAudio) | `[{ src: 'assets/music/01.mp3', title: 'Bài 1' }]` |
| `wishes` | `Array<{name, text}>` | Lời chúc mẫu cho sổ lưu bút & bong bóng trôi | `[{ name: 'Gia đình bác Minh', text: 'Chúc hai cháu...' }]` |
| `rsvpUrl` | `string` | URL Google Apps Script Web App nhận `POST` JSON; để `''` = lưu tạm local | `'https://script.google.com/macros/s/.../exec'` |

## Quy ước ảnh & nhạc khi thay thật

- **Ảnh**: lưu định dạng `.webp` vào `thiep/assets/photos/`. Riêng `og.jpg` (`1200×630`) đặt tại `thiep/assets/photos/og.jpg` và cập nhật URL tuyệt đối trong `thiep/index.html`.
- **Nhạc**: lưu `.mp3` vào `thiep/assets/music/01.mp3` … `05.mp3` và sửa `title` trong `CONFIG.music`.
- **Google Maps**: thay hàm `MAP(...)` bằng link chia sẻ chính xác từ Google Maps (dạng `https://maps.app.goo.gl/...`).
