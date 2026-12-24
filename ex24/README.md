# EX24 – Bảng giá dịch vụ 3 gói (Pricing Table)

## 1. Giới thiệu

Bài thực hành xây dựng bảng giá khóa học gồm ba gói Starter, Pro và Team. Gói Pro nằm ở giữa và được nhấn mạnh bằng viền tím, hiệu ứng nâng thẻ và bóng đổ.

## 2. Cấu trúc thư mục

```text
ex24/
├── README.md
├── index.html
└── css/
    └── style.css
```

## 3. Nội dung và yêu cầu kỹ thuật

- Tạo lưới ba cột bằng CSS Grid với `repeat(3, minmax(0, 1fr))` và khoảng cách 20px.
- Dùng `article` cho từng gói dịch vụ, mỗi thẻ có tiêu đề và danh sách quyền lợi riêng.
- Dùng Flexbox theo chiều dọc trong mỗi thẻ; danh sách quyền lợi có `flex: 1` để đẩy các nút xuống cùng hàng.
- Làm nổi bật gói Pro bằng viền tím 2px, hiệu ứng nâng thẻ và bóng đổ.
- Dùng CSS Variables để quản lý màu sắc, kích thước khung, khoảng cách và màu nút.
- Có trạng thái `:hover` cho thiết bị hỗ trợ chuột và `:focus-visible` để người dùng bàn phím nhận biết vị trí đang chọn.
- Responsive: ở màn hình tối đa 768px, chuyển các thẻ thành một cột; điều chỉnh padding và cỡ chữ ở màn hình tối đa 480px.
- Dark Mode tự động theo thiết lập giao diện của hệ điều hành.
- Hỗ trợ `prefers-reduced-motion`: tắt chuyển động và hiệu ứng dịch chuyển thẻ khi người dùng yêu cầu giảm chuyển động.
- Không sử dụng hình ảnh bên ngoài, JavaScript hoặc framework CSS.

## 4. Nội dung ba gói

| Gói | Giá | Quyền lợi |
|---|---:|---|
| Starter | 0 đ | 12 bài HTML/CSS, video hướng dẫn, hỗ trợ email |
| Pro | 499 k/tháng | 30 bài HTML/CSS/JS, Bootstrap 6, chấm bài và phản hồi, hỗ trợ 1-1 |
| Team | 1.2 tr/tháng | Quyền lợi Pro, dự án nhóm, mentor riêng |

## 5. Cách chạy

### Cách 1: Mở trực tiếp
1. Mở thư mục `ex24` bằng Visual Studio Code hoặc File Explorer.
2. Mở tệp `index.html` bằng trình duyệt hiện đại.

### Cách 2: Dùng Visual Studio Code và Live Server
1. Mở thư mục `ex24` trong Visual Studio Code.
2. Nhấp chuột phải vào `index.html`.
3. Chọn **Open with Live Server**.

### Cách 3: Dùng Python
Mở Terminal tại thư mục `ex24` và chạy:

```bash
python -m http.server 8000
```

Truy cập `http://localhost:8000`. Nhấn `Ctrl + C` để dừng máy chủ.

## 6. Checklist tự kiểm tra

- [v ] Hiển thị đủ ba thẻ Starter, Pro và Team.
- [v] Màn hình rộng có ba cột; các nút nằm thẳng hàng ở đáy thẻ.
- [v ] Gói Pro có viền tím, được làm nổi bật và có bóng đổ.
- [v] Nút có trạng thái hover và focus nhìn thấy rõ.
- [v ] Ở màn hình tối đa 768px, các thẻ chuyển thành một cột.
- [v ] Kiểm tra giao diện ở Light Mode và Dark Mode.
- [v ] Thử bật Reduce Motion trong cài đặt hệ điều hành.
- [v ] Không có lỗi đường dẫn CSS khi mở trang.

## 7. Công nghệ sử dụng

HTML5, CSS3 (Grid, Flexbox, Custom Properties, Transform, Box Shadow, Media Queries, Transition và các tính năng hỗ trợ accessibility).

## 8. Thông tin tác giả

- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)

## 9.Demo giao diện
![Demo](preview.png)
