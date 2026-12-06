# APEX — Landing page mô tô thể thao

Landing page giới thiệu mô tô thể thao (Sport Motorcycle) được xây dựng bằng React + Vite, phong cách dark/cinematic với điểm nhấn đỏ. Dự án gồm trang chủ giới thiệu sản phẩm và trang chi tiết từng mẫu xe.

## Công nghệ

- React 18
- Vite
- React Router DOM
- CSS thuần (không dùng UI framework)

## Chức năng chính

- **Trang chủ**: hero, thông số nổi bật, danh sách mẫu xe, phần hiệu năng, trải nghiệm, gallery, form đặt lịch lái thử.
- **Trang chi tiết mẫu xe** (`/mau-xe/:slug`): thông số kỹ thuật, chọn màu xe, gallery riêng từng xe, điểm nổi bật, mẫu xe liên quan.
- **Form đặt lịch lái thử**: kiểm tra dữ liệu cơ bản phía client, hiển thị xác nhận trên giao diện và hỗ trợ tạo email `mailto` (demo, chưa có backend).
- **Giao diện responsive** cho desktop/tablet/mobile.
- **Tiếng Việt** cho toàn bộ nội dung hiển thị.

## Cấu trúc thư mục

```text
.
├─ index.html
├─ package.json
├─ vite.config.js
├─ reference/                 # Ảnh tham chiếu thiết kế
└─ src/
   ├─ main.jsx                # Entry point
   ├─ App.jsx                 # Cấu hình route
   ├─ index.css               # Style nền/global
   ├─ App.css                 # Style component/section
   ├─ data/
   │  └─ bikes.js             # Dữ liệu mẫu xe, màu sắc, gallery
   ├─ components/
   │  └─ BookingForm.jsx      # Form đặt lịch lái thử
   └─ pages/
      ├─ Home.jsx             # Trang chủ
      └─ BikeDetail.jsx       # Trang chi tiết mẫu xe
```

## Cài đặt và chạy dự án

Yêu cầu: Node.js (khuyến nghị bản LTS mới).

```bash
npm install
npm run dev
```

Mặc định Vite chạy tại: `http://localhost:5173`.

### Lưu ý trên Windows PowerShell

Nếu PowerShell chặn `npm.ps1` (Execution Policy), dùng lệnh sau:

```powershell
cmd /c "npm.cmd install"
cmd /c "npm.cmd run dev"
```

## Build production

```bash
npm run build
npm run preview
```

Hoặc trên PowerShell bị chặn script:

```powershell
cmd /c "npm.cmd run build"
cmd /c "npm.cmd run preview"
```

## Ghi chú

- Form đặt lịch hiện là **demo frontend**: chưa kết nối API/backend, chưa lưu dữ liệu.
- Ảnh mô tô sử dụng từ Unsplash (URL public).
- Thư mục `reference/` chứa ảnh tham chiếu dùng trong quá trình dựng giao diện.
