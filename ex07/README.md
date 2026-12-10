# Ex07 – Công nghệ dầu gội dưỡng tóc mới Double Rich

## 1. Giới thiệu
Bài thực hành xây dựng trang web giới thiệu chương trình khuyến mãi của sản phẩm dầu gội Double Rich.

Trang gồm tiêu đề, khẩu hiệu chương trình, hình ảnh sản phẩm và các thông tin về thể lệ khuyến mãi.

## 2. Nội dung chính
- Tiêu đề: Công nghệ dầu gội dưỡng tóc mới.
- Khẩu hiệu: Tỏa sáng cùng Double Rich.
- Hình ảnh minh họa sản phẩm dầu gội.
- Thông tin sản phẩm khuyến mãi.
- Đối tượng được tham gia chương trình.
- Cách thức nhận giải khuyến khích và các giải chính.

## 3. Cấu trúc thư mục
```text
ex07/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── double-rich.jpg
```

## 4. Công nghệ sử dụng
- HTML5: xây dựng cấu trúc và nội dung trang web.
- CSS3: định dạng màu sắc, kiểu chữ, khoảng cách và bố cục.
- CSS Grid: chia nội dung thành hai cột trên màn hình lớn.
- CSS Variables: quản lý màu sắc và hiệu ứng tập trung trong `:root`.
- Semantic HTML: sử dụng `header`, `main`, `section`, `figure` và `footer`.
- Responsive Design: sử dụng media query để tối ưu trên màn hình nhỏ.
- Dark Mode: sử dụng `prefers-color-scheme: dark` theo cài đặt thiết bị.

## 5. Khả năng truy cập
- Ảnh có mô tả `alt` phù hợp.
- Ảnh khai báo `width` và `height` để hạn chế dịch chuyển bố cục khi tải.
- Các phần nội dung được chia bằng tiêu đề và vùng HTML ngữ nghĩa.
- Đường kẻ trang trí được ẩn khỏi công nghệ hỗ trợ bằng `aria-hidden`.

## 6. Cách chạy bài
1. Mở thư mục `ex07` trong VS Code.
2. Mở tệp `index.html`.
3. Chọn Open with Live Server hoặc mở trực tiếp bằng trình duyệt.
4. Giữ nguyên thư mục `css` và `images` để các đường dẫn tương đối hoạt động.

## 7. Ghi chú
- Tệp CSS chính: `css/style.css`.
- Hình ảnh sản phẩm: `images/double-rich.jpg`.
- Giao diện tự chuyển sang bố cục một cột khi màn hình có chiều rộng tối đa 640px.
- Chế độ sáng/tối phụ thuộc vào thiết lập giao diện của thiết bị.

## 8. Thông tin môn học
- Môn học: CSE122.
- Bài thực hành: Ex07.
- Repository: https://github.com/125bns-alt/cse122-2551271109
