# Hướng mở rộng (Scaling Guide)

| Hạng mục | Đã chuẩn bị sẵn | Cần làm thêm khi mở rộng |
| :--- | :--- | :--- |
| **1. Nhiều đám cưới / nhiều theme** | Toàn bộ nội dung nằm trong `CONFIG`; màu & font quản lý bằng biến CSS `:root`. | Tách `CONFIG` ra `thiep/config/<ten-cap>.js`, nạp động theo `?c=<slug>`; thêm biến `[data-theme="..."]` vào `style.css` cho từng bộ màu. |
| **2. Thêm cảnh mới** | `director()` tự quan sát mọi `.scene`; có sẵn 9 lớp hiệu ứng vào cảnh và đơn vị `var(--u)`. | Thêm `<section class="scene s-...">` vào `stage.innerHTML` (`app.js`), viết CSS `.s-...` (`style.css`), tùy chọn thêm nút nhảy ở `#dock`. |
| **3. Thêm ảnh & bài nhạc** | `CONFIG.photos.album` và `CONFIG.music` là mảng động; lightbox & player tự đọc `.length`. | Chỉ cần chép thêm file vào `assets/photos/` hoặc `assets/music/` và thêm phần tử vào mảng trong `CONFIG` (cập nhật nhãn `01 — NN` ở `.hint`). |
| **4. Đa ngôn ngữ (`vi` / `en`)** | Font `Cormorant Garamond` & `Be Vietnam Pro` hỗ trợ tốt cả tiếng Việt và tiếng Anh. | Tách các chuỗi nhãn cố định (`Trân trọng báo tin`, `Chỉ đường`, `Họ và tên`…) sang object `I18N[lang]` và đọc từ `?lang=en`. |
| **5. Trang quản lý RSVP** | Form đã gửi JSON (`name`, `n`, `side`, `wish`, `guest`, `at`) tới `CONFIG.rsvpUrl`. | Tạo Google Apps Script Web App ghi vào Google Sheet (dùng chính Sheet để lọc/duyệt) hoặc bổ sung `GET` endpoint trả danh sách lời chúc thật cho `#wlist` và `#barrage`. |
