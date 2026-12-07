# Kế hoạch dọn dẹp dự án (PHA 1 — Kiểm kê)

- **Ngày kiểm kê**: 2026-11-18
- **Lõi thiệp cưới hiện tại (`thiep/`)**:
  - `thiep/index.html` nạp trực tiếp `thiep/style.css` (`<link rel="stylesheet" href="style.css">`), `thiep/app.js` (`<script defer src="app.js">`), ảnh OpenGraph `thiep/assets/photos/og.jpg` và Google Fonts (`Cormorant Garamond`, `Pinyon Script`, `Be Vietnam Pro`).
  - `CONFIG` ở đầu `thiep/app.js` tham chiếu `thiep/assets/photos/` (`hero.webp`, `bride.webp`, `groom.webp`, `album-01..08.webp`, `qr-groom.webp`, `qr-bride.webp`) và `thiep/assets/music/` (`01.mp3..05.mp3`).

## Bảng phân loại toàn bộ file trong workspace

| Đường dẫn | Phân loại | Bằng chứng (grep `import`/`src`/`href`/`url`) | Dung lượng (Bytes) |
| :--- | :---: | :--- | ---: |
| `thiep/index.html` | **KEEP** | Entry point lõi thiệp cưới (Hoài Nam & Lệ Hằng, 01.01.2027) | 1,742 |
| `thiep/style.css` | **KEEP** | Được nạp trực tiếp tại `thiep/index.html:17` (`href="style.css"`) | 18,052 |
| `thiep/app.js` | **KEEP** | Được nạp trực tiếp tại `thiep/index.html:31` (`src="app.js"`), chứa `CONFIG` | 32,805 |
| `thiep/assets/photos/.gitkeep` | **KEEP** | Thư mục chứa ảnh được tham chiếu bởi `CONFIG.photos`, `bank.qr` và `og:image` | 0 |
| `thiep/assets/music/.gitkeep` | **KEEP** | Thư mục chứa nhạc `01.mp3..05.mp3` được tham chiếu bởi `CONFIG.music` | 0 |
| `thiep/README.md` | **KEEP** | Tài liệu hướng dẫn của lõi thiệp | 1,572 |
| `README.md` | **KEEP** | File cấu hình/tài liệu gốc của repo (sẽ cập nhật ở Pha 4) | 1,730 |
| `.nojekyll` | **KEEP** | Cấu hình tĩnh của repo cho GitHub Pages | 0 |
| `invitation.html` | **DELETE** | Bản thử thiệp cưới đầu tiên (untracked); không được `thiep/index.html` tham chiếu | 6,083 |
| `invitation.css` | **DELETE** | CSS của bản thử `invitation.html:21`; không được lõi `thiep/` tham chiếu | 8,780 |
| `invitation.js` | **DELETE** | JS của bản thử `invitation.html:147`; không được lõi `thiep/` tham chiếu | 9,086 |
| `wedding-config.js` | **DELETE** | Config demo cũ (Đà Lạt / Trống Đồng Palace) của `invitation.html:145`; không dùng trong `thiep/` | 3,904 |
| `.agents/skills/wedding-invitation/templates/index.html` | **DELETE** | Bản copy trùng 100% (6,083 B) của bản thử cũ `invitation.html` | 6,083 |
| `.agents/skills/wedding-invitation/templates/styles.css` | **DELETE** | Bản copy trùng 100% (8,780 B) của bản thử cũ `invitation.css` | 8,780 |
| `.agents/skills/wedding-invitation/templates/app.js` | **DELETE** | Bản copy trùng 100% (9,086 B) của bản thử cũ `invitation.js` | 9,086 |
| `.agents/skills/wedding-invitation/templates/wedding-config.template.js` | **DELETE** | Bản copy trùng 100% (3,904 B) của bản thử cũ `wedding-config.js` | 3,904 |
| `.agents/skills/wedding-invitation/SKILL.md` | **ASK** | Skill tạo ở đầu phiên mô tả cấu trúc bản thử cũ (`wedding-config.js`); giữ hay xóa? | 7,571 |
| `index.html` | **ASK** | Trang chủ dự án "Wedding Gallery" cũ ở root (nạp `./styles.css`, `./app.js`, `./wishes.*`, `./r2-gallery.js`); không liên quan lõi `thiep/` | 4,354 |
| `nam-hang.html` | **ASK** | Trang gallery mẫu cũ (Đà Lạt 14.02.2026), chỉ được trỏ từ `invitation.html` cũ | 3,341 |
| `nam-hang-wishes.html` | **ASK** | Bản sao trùng dung lượng (4,354 B) của `index.html` gallery cũ; không có file nào trỏ tới | 4,354 |
| `styles.css` | **ASK** | CSS của gallery cũ (`index.html:8`, `nam-hang.html:11`); không dùng trong `thiep/` | 5,966 |
| `app.js` | **ASK** | JS của gallery cũ (`index.html:22`, `nam-hang.html:21`); không dùng trong `thiep/` | 2,431 |
| `wishes.css` | **ASK** | CSS lời chúc của gallery cũ (`index.html:9`); không dùng trong `thiep/` | 2,082 |
| `wishes.js` | **ASK** | JS lời chúc Supabase của gallery cũ (`index.html:25`); không dùng trong `thiep/` | 3,260 |
| `r2-gallery.js` | **ASK** | JS nạp ảnh R2 của gallery cũ (`index.html:26`); không dùng trong `thiep/` | 1,164 |
| `admin.html` | **ASK** | Trang quản trị duyệt ảnh gallery cũ (nạp `./cloudflare-config.js`, `./admin.js`) | 1,483 |
| `admin.js` | **ASK** | JS quản trị của `admin.html:1`; không dùng trong `thiep/` | 1,807 |
| `supabase-config.js` | **ASK** | Config Supabase của `index.html:24`; không dùng trong `thiep/` | 297 |
| `supabase-config.example.js` | **ASK** | File mẫu config Supabase của gallery cũ; không có file nào nạp | 321 |
| `cloudflare-config.example.js` | **ASK** | File mẫu config Cloudflare của gallery cũ; không có file nào nạp | 173 |
| `cloudflare/README.md` | **ASK** | Tài liệu Worker R2/D1 của dự án gallery cũ | 984 |
| `cloudflare/schema.sql` | **ASK** | Schema D1 của dự án gallery cũ | 400 |
| `cloudflare/wrangler.toml` | **ASK** | Cấu hình Wrangler của Worker gallery cũ | 387 |
| `cloudflare/src/index.js` | **ASK** | Source Worker R2/D1 của dự án gallery cũ | 5,629 |
| `supabase/schema.sql` | **ASK** | Schema Postgres của dự án gallery cũ | 1,083 |
| `supabase/wishes.sql` | **ASK** | Schema bảng lời chúc Supabase của dự án gallery cũ | 973 |

## Tổng hợp dung lượng

- **KEEP**: 8 file — `55,901 Bytes` (~54.6 KB)
- **DELETE** (bản thử thiệp đầu tiên & bản sao template trùng lặp): 8 file — `55,706 Bytes` (~54.4 KB)
- **ASK** (dự án Wedding Gallery + Supabase/Cloudflare cũ ở root & `SKILL.md` cũ): 20 file — `48,059 Bytes` (~46.9 KB)
