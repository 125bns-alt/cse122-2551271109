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

- Tạo lưới ba cột bằng CSS Grid: `grid-template-columns: repeat(3, 1fr)`, khoảng cách giữa các thẻ 20px.
- Dùng `article.plan` cho từng gói dịch vụ.
- Dùng Flexbox theo chiều dọc trong mỗi thẻ; danh sách quyền lợi có `flex: 1` để đẩy các nút xuống cùng hàng.
- Làm nổi bật gói Pro bằng `.plan.hot`: viền `2px solid #4f46e5`, `transform: translateY(-10px)` và bóng đổ `rgba(79, 70, 229, 0.22)`.
- Dùng nhãn gói dạng viên thuốc, mức giá lớn và nút hành động riêng cho từng gói.
- Ở màn hình rộng tối đa 768px, chuyển lưới thành một cột và bỏ hiệu ứng nâng Pro.
- Không sử dụng hình ảnh bên ngoài hoặc framework CSS; giao diện được tạo bằng HTML và CSS thuần.

## 4. Nội dung ba gói

| Gói | Giá | Quyền lợi |
|---|---:|---|
| Starter | 0 đ | 12 bài HTML/CSS, video hướng dẫn, hỗ trợ email |
| Pro | 499 k/tháng | 30 bài HTML/CSS/JS, Bootstrap 6, chấm bài và phản hồi, hỗ trợ 1-1 |
| Team | 1.2 tr/tháng | Quyền lợi Pro, dự án nhóm, mentor riêng |

## 5. Cách chạy

1. Mở thư mục `ex24` bằng Visual Studio Code.
2. Mở `index.html` trực tiếp bằng trình duyệt hoặc sử dụng Live Server.
3. Thay đổi kích thước cửa sổ trình duyệt để kiểm tra bố cục Responsive.
4. Rê chuột lên các thẻ trên thiết bị có chuột để xem hiệu ứng hover.

## 6. Checklist tự kiểm tra

- [ ] Hiển thị đủ ba thẻ Starter, Pro và Team.
- [ ] Lưới desktop có ba cột bằng nhau và gap 20px.
- [ ] Ba thẻ có chiều cao bằng nhau.
- [ ] Ba nút nằm thẳng hàng ở đáy thẻ.
- [ ] Gói Pro có viền tím 2px, được nâng 10px và có bóng đổ đúng màu.
- [ ] Nút Pro có nền tím `#4f46e5`, chữ trắng.
- [ ] Ở màn hình tối đa 768px, các thẻ chuyển thành một cột và Pro không còn bị nâng.
- [ ] Không có ảnh ngoài hoặc thư viện CSS được nạp thêm.

## 7. Công nghệ sử dụng

HTML5, CSS3 (Grid, Flexbox, Custom Properties, Transform, Box Shadow, Media Queries và Transition).
