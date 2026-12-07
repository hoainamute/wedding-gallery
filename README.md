# Thiệp Cưới Online — Hoài Nam & Lệ Hằng

Thiệp cưới điện tử một trang viết bằng **Vanilla HTML/CSS/JS** (không build step), thiết kế theo thiệp cứng giấy kem viền kép đỏ cam kết hợp trải nghiệm kể chuyện cuộn liền mạch kiểu CineLove.

## Cấu trúc nhanh

```text
├── thiep/                 # Lõi thiệp cưới (index.html, style.css, app.js, assets/)
├── docs/                  # Tài liệu kiến trúc, cấu hình, nội dung, trạng thái
├── .agents/rules/         # Quy tắc làm việc cho AI agent
└── .gitignore
```

## Cách chạy local

```powershell
npx.cmd serve thiep -l 3000
```
Mở trình duyệt tại `http://localhost:3000`.

## Link riêng cho từng nhà & từng khách

| Mục đích | Đường dẫn |
| :--- | :--- |
| **Thiệp Nhà Gái (Cô Dâu — Lệ Hằng)** | `/le-hang` hoặc `/le-hang?to=Chị%20Lan` |
| **Thiệp Nhà Trai (Chú Rể — Hoài Nam)** | `/hoai-nam` hoặc `/hoai-nam?to=Anh%20Minh` |
| **Xem cả 2 nhà (dạng tab)** | `/` hoặc `/thiep/` |

## Cách deploy

- **Vercel / Cloudflare Pages**: kết nối repo GitHub, đặt **Root Directory** là `thiep`, để trống **Build Command** và **Output Directory**.
- **GitHub Pages**: đẩy nội dung `thiep/` hoặc trỏ trang chủ tới `thiep/index.html`.
- Sau khi có domain thật, cập nhật thẻ `<meta property="og:image">` trong `thiep/index.html` thành URL tuyệt đối để ảnh hiển thị đẹp trên Zalo/Messenger.

Xem chi tiết cấu hình tại [docs/CONFIG_GUIDE.md](docs/CONFIG_GUIDE.md) và trạng thái hiện tại tại [docs/STATUS.md](docs/STATUS.md).
