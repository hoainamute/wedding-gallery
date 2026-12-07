---
name: wedding-invitation
description: Bộ skill thiết kế và tạo thiệp cưới online (e-invitation) chuẩn mực: tối ưu token 95% nhờ Data-Driven Architecture, code clean Vanilla Web Standards, hỗ trợ multi-couple scale cao trên Cloudflare/Vercel/GitHub Pages.
---

# Wedding Invitation Skill (Bộ Skill Tạo Thiệp Cưới Online)

Bộ skill này hướng dẫn và chuẩn hóa quy trình tạo thiệp cưới mời online chất lượng cao, sang trọng, tương thích hoàn hảo trên điện thoại (Zalo/Messenger/iMessage), với 3 mục tiêu cốt lõi:
1. **Tiết kiệm token tối đa**: Tách bạch 100% Dữ liệu (Config) và Giao diện (Template). Khi tạo thiệp cho cặp đôi mới, Agent chỉ sinh file config ngắn gọn (< 400 tokens), không sinh lại hàng nghìn dòng code.
2. **Code Clean & Chuẩn mực**: Sử dụng Vanilla HTML5 Semantic, CSS Variables (Design Tokens), ES6+ Clean Architecture, zero heavy dependencies (không kéo React/Vue/Node modules cồng kềnh).
3. **Khả năng Scale cao**: Hỗ trợ kiến trúc Multi-Couple (1 website phục vụ hàng trăm đám cưới qua query param `?c=slug` hoặc static paths), CDN static hosting chi phí $0, tích hợp VietQR động, RSVP Supabase/Google Sheets.

---

## 1. Nguyên Tắc Thiết Kế Cốt Lõi (Architecture Principles)

### 1.1. Data-Driven Architecture (Tiết kiệm Token)
* **Không Hardcode HTML**: Tất cả thông tin (Tên cô dâu chú rể, ngày giờ, địa điểm, sự kiện, tài khoản mừng cưới, lời ngỏ) được lưu trữ tại file config `wedding-config.js` hoặc file JSON.
* **Quy tắc Agent Output**:
  - Khi người dùng yêu cầu: *"Tạo thiệp cưới cho cặp đôi Nam & Trang ngày 20/12/2026..."*
  - **AGENT TUYỆT ĐỐI KHÔNG VIẾT LẠI TOÀN BỘ HTML/CSS**.
  - Agent **chỉ xuất file cấu hình `wedding-config.js`** hoặc JSON data. Template dùng chung sẽ tự động render toàn bộ giao diện!
  - Kết quả: Tiết kiệm **~95% token**, tốc độ phản hồi tính bằng giây.

### 1.2. Clean Code Standards (Vanilla Web Platform)
* **HTML5 Semantic**: Dùng `<header>`, `<main>`, `<section>`, `<time>`, `<figure>`, `<address>`.
* **CSS Design Tokens**: Quản lý toàn bộ style qua `:root` variables:
  ```css
  :root {
    --primary: #c98a7d;
    --primary-dark: #a26559;
    --bg-main: #fcf9f6;
    --bg-card: #ffffff;
    --text-main: #2b2b2b;
    --font-heading: 'Playfair Display', serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
  }
  ```
* **JS Modular Architecture**: Tổ chức logic thành các module độc lập:
  - `DataBinder`: Đổ dữ liệu từ config ra DOM.
  - `CountdownTimer`: Đếm ngược đến ngày hôn lễ.
  - `MusicPlayer`: Xử lý tự động/bật/tắt nhạc nền có animation đĩa quay, tôn trọng Web Audio autoplay policy.
  - `VietQRGenerator`: Tự tạo mã QR ngân hàng chuẩn Napas 24/7 theo định dạng API `https://img.vietqr.io/image/<BANK>-<ACC>-compact2.png?amount=&addInfo=`.
  - `CalendarLink`: Tạo link Google Calendar & tải file `.ics` chỉ bằng 1 click.
  - `RSVPHandler`: Xử lý gửi lời chúc và xác nhận tham dự.

### 1.3. Khả Năng Scale (Scalability)
* **Multi-Tenant / Multi-Couple**:
  ```javascript
  // app.js tự động nhận biết cặp đôi qua URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const coupleSlug = urlParams.get('c') || 'default';
  // Load data tương ứng: /data/{coupleSlug}.json
  ```
* **Zero-Cost High-Traffic Hosting**:
  - Deploy tĩnh trên **Cloudflare Pages**, **Vercel**, hoặc **GitHub Pages**.
  - Chịu tải hàng chục nghìn lượt khách truy cập đồng thời mà không tốn chi phí server.
* **Tích hợp linh hoạt (Headless APIs)**:
  - Mừng cưới: VietQR (Không cần backend).
  - Lời chúc & RSVP: Supabase Table hoặc Google Sheet Webhook.
  - Bản đồ: Google Maps Direct Link & Embed iframe.

---

## 2. Quy Trình Làm Việc Của Agent (Step-by-Step Workflow)

### Bước 1: Thu thập thông tin cặp đôi
Thu thập các thông tin cơ bản:
1. Tên Chú Rể (Groom) & Cô Dâu (Bride).
2. Tên bố mẹ hai bên (Nhà trai, Nhà gái - nếu có).
3. Thời gian: Ngày dương lịch, Ngày âm lịch, Giờ đón khách, Giờ cử hành.
4. Địa điểm: Tên tư gia hoặc Trung tâm tiệc cưới, Địa chỉ chi tiết, Link Google Maps.
5. Ngân hàng mừng cưới: Tên ngân hàng, Số tài khoản, Chủ tài khoản.
6. Theme mong muốn: (1) Romantic Rose, (2) Elegant Emerald, (3) Traditional Crimson, (4) Minimalist Luxury.

### Bước 2: Sinh file Config (Token-Efficient Action)
Agent chỉ sinh nội dung file cấu hình theo mẫu chuẩn `wedding-config.js`. Không sinh lại file giao diện nếu đã có template.

### Bước 3: Tùy biến Theme (Nếu khách yêu cầu)
Chỉ ghi đè các biến CSS `:root` tương ứng mà không viết lại toàn bộ stylesheet.

---

## 3. Các Theme Màu Sẵn Có (Pre-configured Themes)

1. **Romantic Rose (Mặc định - Ngọt ngào, hiện đại)**:
   - `--primary: #b76e79`, `--primary-light: #f7e7e8`, `--bg-main: #fcf8f8`
2. **Elegant Emerald (Sang trọng, tươi mới)**:
   - `--primary: #2d5a43`, `--primary-light: #e8f0eb`, `--bg-main: #f7faf8`
3. **Traditional Crimson (Đỏ truyền thống Việt Nam)**:
   - `--primary: #a72328`, `--primary-light: #fae8e9`, `--bg-main: #fff9f9`
4. **Minimalist Luxury (Vàng champagne & Đen trầm)**:
   - `--primary: #b38b4d`, `--primary-light: #f9f5ed`, `--bg-main: #faf8f5`

---

## 4. Danh Sách Tính Năng Bắt Buộc Của 1 Thiệp Cưới Online Chuẩn

- [x] **Hero Banner**: Tên cặp đôi, Lời mời trân trọng, Ngày cưới, Save the Date.
- [x] **Countdown Timer**: Ngày - Giờ - Phút - Giây cập nhật realtime.
- [x] **Thông Tin Hai Nhà**: Đại diện Nhà Trai (Bố Mẹ) & Nhà Gái (Bố Mẹ).
- [x] **Chương Trình Hôn Lễ (Events)**:
  - Lễ Vu Quy (Nhà gái) / Lễ Thành Hôn (Nhà trai) / Tiệc Cưới Mừng.
  - Tích hợp nút **"Chỉ đường"** (Google Maps) và **"Lưu vào lịch"** (Google Calendar).
- [x] **Album Ảnh Mini**: Grid ảnh cưới đẹp mắt, chạm mở ảnh to (Lightbox).
- [x] **Hộp Mừng Cưới (VietQR)**:
  - Hiển thị tài khoản Chú Rể / Cô Dâu.
  - Nút **Sao chép STK** nhanh.
  - Mã VietQR tự động sinh nội dung chuyển khoản: `Mung cuoi [Ten khach]`.
- [x] **Sổ Lưu Bút & RSVP**: Gửi lời chúc, chọn trạng thái tham dự.
- [x] **Nhạc Nền Tự Động (Background Music)**: Nút đĩa nhạc xoay góc màn hình, tự động bật/tắt mượt mà.
- [x] **SEO & Social Share Preview**: OpenGraph tags chuẩn để khi gửi qua Zalo/Messenger hiển thị ảnh thumbnail và tiêu đề đẹp mắt.

---

## 5. Ví Dụ Mẫu Lệnh Gọi Nhanh (Quick Prompts / Triggers)

* **Tạo thiệp mới nhanh nhất (Tiết kiệm token)**:
  > *"Tạo cấu hình thiệp cưới cho cặp đôi Tuấn & Linh, cưới ngày 18/01/2027 tại Khách sạn Daewoo Hà Nội, Chú rể VCB: 0123456789, Cô dâu Techcombank: 9876543210, Theme Emerald"*
  -> Agent chỉ xuất block JS cấu hình `wedding-config.js` (~50 dòng).

* **Đổi phong cách (Theme switch)**:
  > *"Đổi thiệp sang theme Traditional Crimson"*
  -> Agent chỉ đổi thuộc tính `theme: "crimson"` trong config.

