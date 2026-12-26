# EX26 – Form đăng ký CLB Lập trình Web với Bootstrap 6

## 1. Giới thiệu

Bài thực hành xây dựng biểu mẫu đăng ký Câu lạc bộ Lập trình Web. Giao diện sử dụng Bootstrap 6.0.0-alpha.2, bố cục hai cột trên màn hình từ breakpoint `md` và tự chuyển thành một cột trên màn hình nhỏ.

## 2. Cấu trúc thư mục

```text
ex26/
├── README.md
├── index.html
├── preview.png
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 3. Công nghệ sử dụng

- **HTML5:** xây dựng biểu mẫu có nhãn liên kết đúng với từng điều khiển.
- **Bootstrap 6.0.0-alpha.2:** nạp CSS và JavaScript bundle từ jsDelivr CDN; sử dụng Card, Grid, Form Controls, Alert, spacing và utility classes theo đề.
- **CSS3:** điều chỉnh chiều rộng thẻ biểu mẫu, khả năng co giãn trên điện thoại và vùng nhập nội dung.
- **JavaScript:** chặn tải lại trang, kiểm tra dữ liệu, hiển thị thông báo thành công và xử lý nút nhập lại.
- **Accessibility:** dùng `label` liên kết qua `for/id`, nhóm radio có nhãn, hộp kết quả có `role="alert"`.

## 4. Các thành phần biểu mẫu

| Thành phần | Nội dung |
|---|---|
| Họ và tên | Ô nhập bắt buộc, placeholder “Nguyễn Văn A” |
| Mã sinh viên | Ô nhập bắt buộc, placeholder “2251172001” |
| Email | Ô nhập kiểu email, bắt buộc |
| Lớp | Danh sách gồm 64KTPM1, 64KTPM2, 64CNTT1 và 64HTTT1 |
| Kỹ năng yêu thích | Ba lựa chọn radio: HTML5 / CSS3, JavaScript, Bootstrap 6 |
| Mục tiêu tham gia | Textarea 3 hàng |
| Cam kết | Checkbox bắt buộc, mặc định được chọn |
| Thao tác | Nút “Nhập lại” và “Đăng ký ngay” |

## 5. Xử lý JavaScript

- Ngăn hành vi gửi form mặc định bằng `preventDefault()`.
- Kiểm tra các trường bắt buộc bằng `checkValidity()` và hiển thị hướng dẫn bằng `reportValidity()`.
- Kiểm tra riêng họ tên và mã sinh viên để không chấp nhận nội dung chỉ gồm dấu cách.
- Khi hợp lệ, hiển thị họ tên, mã sinh viên, lớp và kỹ năng đã chọn trong hộp `#ketQua`.
- Dùng `textContent` để đưa dữ liệu vào thông báo, không chèn chuỗi người dùng nhập dưới dạng HTML.
- Ẩn thông báo cũ khi người dùng chỉnh sửa biểu mẫu hoặc bấm “Nhập lại”.

## 6. Cách chạy bài

1. Mở thư mục `ex26` trong Visual Studio Code.
2. Mở `index.html` bằng Live Server hoặc trình duyệt hiện đại.
3. Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ jsDelivr CDN.

Có thể chạy máy chủ tĩnh bằng Python tại thư mục `ex26`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Nhấn `Ctrl + C` để dừng máy chủ.

## 7. Checklist đối chiếu đề bài

- [x] Dùng đúng Bootstrap 6.0.0-alpha.2 qua CDN.
- [x] Có Card với header màu xanh lá.
- [x] Form sử dụng `row g-5`; hai hàng đầu chia hai cột bằng `md:col-6`.
- [x] Có đủ Họ và tên, Mã sinh viên, Email và Lớp.
- [x] Có ba radio nằm ngang; HTML5 / CSS3 được chọn mặc định.
- [x] Có textarea 3 hàng và checkbox cam kết mặc định được chọn, bắt buộc.
- [x] Có hai nút “Nhập lại” và “Đăng ký ngay”.
- [x] Hộp kết quả `#ketQua` ẩn ban đầu và hiện thông báo khi dữ liệu hợp lệ.
- [x] Nút nhập lại đưa form về mặc định và ẩn hộp kết quả.
- [x] Bố cục tự co về một cột trên màn hình nhỏ.

## 8. Ghi chú kiểm thử

Đã rà soát cấu trúc HTML, đường dẫn CSS/JavaScript, các ID được JavaScript sử dụng và luồng kiểm tra biểu mẫu. Khi kiểm thử thủ công, hãy thử gửi form trống, nhập họ tên chỉ có dấu cách, nhập email sai định dạng, gửi form hợp lệ, sửa dữ liệu sau khi thành công và bấm “Nhập lại”.

## 9. Thông tin tác giả

- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Bài thực hành:** EX26
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)

## 10. Demo giao diện

![Demo EX26](preview.png)
