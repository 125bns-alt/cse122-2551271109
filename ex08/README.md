# Ex08 – Ai? Cái gì? Ở đâu? ...

## 1. Giới thiệu
Bài thực hành xây dựng một trang thông tin được chia thành nhiều chuyên mục.
Giao diện gồm phần tiêu đề, menu điều hướng bên trái và vùng nội dung chính.

## 2. Các chuyên mục
- Tình yêu và gia đình: giới thiệu trầu cau và bữa cơm gia đình.
- Sức khỏe: giới thiệu dinh dưỡng và nội dung bỏ thuốc lá.
- Ẩm thực: giới thiệu các món ăn dân dã.
- Âm nhạc: giới thiệu nhạc thiếu nhi và dân ca.

## 3. Cấu trúc thư mục
```text
ex08/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── traucau.jpg
    ├── comtrua.jpg
    ├── Suc_khoe_03.jpg
    ├── nosmoke.jpg
    ├── Am_thuc.jpg
    ├── nhac_thieu_nhi.jpg
    └── Nhac_dan_ca.jpg
```

## 4. Công nghệ sử dụng
- HTML5: xây dựng nội dung và cấu trúc trang.
- CSS3: định dạng màu sắc, kiểu chữ, khoảng cách và bố cục.
- CSS Grid: chia menu điều hướng và vùng nội dung thành hai cột.
- CSS Variables: quản lý màu sắc và hiệu ứng trong `:root`.
- Semantic HTML: sử dụng `header`, `nav`, `main`, `section`, `article` và `footer`.
- Responsive Design: điều chỉnh bố cục bằng media query.
- Dark Mode: hỗ trợ giao diện tối theo cài đặt của thiết bị.

## 5. Khả năng truy cập
- Menu điều hướng có nhãn `aria-label`.
- Các mục nội dung có tiêu đề và mã định danh riêng.
- Hình ảnh đều có mô tả `alt`.
- Hình ảnh khai báo `width` và `height` để hạn chế xê dịch bố cục khi tải.
- Có trạng thái hover và focus cho các liên kết menu.
- Hỗ trợ thiết lập giảm chuyển động của người dùng.

## 6. Cách chạy bài
1. Mở repository bằng GitHub hoặc tải mã nguồn về máy.
2. Mở thư mục `ex08` trong Visual Studio Code.
3. Mở tệp `index.html`.
4. Chọn Open with Live Server hoặc mở trực tiếp bằng trình duyệt.
5. Giữ nguyên thư mục `css` và `images` để các đường dẫn tương đối hoạt động.

## 7. Ghi chú
- Tệp HTML chính: `index.html`.
- Tệp CSS chính: `css/style.css`.
- Hình ảnh được lưu trong thư mục `images/`.
- Menu chỉ liên kết đến các chuyên mục đang có nội dung trong trang.

## 8. Thông tin môn học
- Môn học: CSE122.
- Bài thực hành: Ex08.
- Repository: https://github.com/125bns-alt/cse122-2551271109
