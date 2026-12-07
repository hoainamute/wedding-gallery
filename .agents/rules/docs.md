---
trigger: model_decision
description: Áp dụng khi thay đổi cấu trúc thư mục, khóa CONFIG, cảnh hiển thị hoặc giao diện.
---
# Quy chuẩn tài liệu (Docs Sync)

- Khi đổi cấu trúc file, luồng khởi động hoặc thêm/bớt cảnh: cập nhật `docs/ARCHITECTURE.md` trong cùng lượt.
- Khi thêm/đổi khóa trong `CONFIG` (`thiep/app.js`): cập nhật `docs/CONFIG_GUIDE.md` trong cùng lượt.
- Khi sửa tên, ngày cưới, địa điểm, hai họ: đồng bộ `docs/CONTENT.md` và `CONFIG`.
- Khi đổi màu, font, token, easing: cập nhật `docs/DESIGN_SYSTEM.md`.
- Mọi thay đổi đáng kể (xóa file, thêm tính năng, sửa lỗi lớn): ghi 1 dòng vào `docs/CHANGELOG.md` và cập nhật `docs/STATUS.md`.
- Không để tài liệu lệch code; ưu tiên bảng và gạch đầu dòng ngắn gọn.
