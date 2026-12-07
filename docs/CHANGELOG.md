# Lịch sử thay đổi (Changelog)

## 2026-12-07 — Dọn dẹp dự án & Chuẩn hóa Rules/Docs
- **Backup**: tạo nhánh `backup/pre-cleanup` (commit `bcb497d`) lưu nguyên trạng trước khi xóa.
- **Đã xóa (28 file, 103,766 bytes ≈ 101.3 KB)**:
  - Nhóm bản thử thiệp cũ (8 file): `invitation.html`, `invitation.css`, `invitation.js`, `wedding-config.js` và 4 bản sao trùng trong `.agents/skills/wedding-invitation/templates/`.
  - Nhóm dự án Wedding Gallery & backend cũ không liên quan (20 file): `index.html`, `nam-hang.html`, `nam-hang-wishes.html`, `styles.css`, `app.js`, `wishes.css`, `wishes.js`, `r2-gallery.js`, `admin.html`, `admin.js`, `supabase-config*.js`, `cloudflare-config.example.js`, toàn bộ thư mục `cloudflare/`, `supabase/`, và `.agents/skills/wedding-invitation/SKILL.md`.
- **Lý do**: giữ repo gọn sạch, chỉ còn duy nhất lõi thiệp cưới tại `thiep/`, tránh nhầm lẫn khi deploy và tiết kiệm ngữ cảnh cho các phiên làm việc sau.
- **Thêm mới**: `.gitignore`, bộ quy chuẩn `.agents/rules/` (`project.md`, `design.md`, `coding.md`, `docs.md`), và tài liệu trong `docs/` (`ARCHITECTURE.md`, `CONFIG_GUIDE.md`, `CONTENT.md`, `DESIGN_SYSTEM.md`, `SCALING.md`, `STATUS.md`, `CHANGELOG.md`).

## 2026-11-18 — Xây dựng lõi thiệp cưới (`thiep/`)
- Dựng thiệp cưới một trang cho Hoài Nam & Lệ Hằng (01.01.2027) với phong bì 3D, 9 cảnh, nhạc WebAudio fallback, lịch tháng đánh dấu trái tim, album collage + filmstrip + lightbox, bong bóng lời chúc và thanh dock nổi kiểu CineLove.
- Kiểm tra trình duyệt ở `375×667`, `375×812`, `1440×900` và sửa lỗi cắt chữ cảnh cô dâu chú rể + màu link "Chỉ đường".
