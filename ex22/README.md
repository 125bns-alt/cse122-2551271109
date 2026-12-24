# EX22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JavaScript

## 1. Giới thiệu

Bài thực hành minh họa cách xây dựng giao diện có hai chế độ Sáng (Light) và Tối (Dark) bằng CSS Custom Properties và JavaScript. Người dùng có thể chuyển đổi bằng nút gạt ở đầu trang.

## 2. Cấu trúc thư mục

```text
ex22/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 3. Yêu cầu kỹ thuật đã triển khai

- Khai báo bảng màu sáng trong `:root`: `--nen`, `--chu`, `--the`, `--vien`, `--nhan`.
- Ghi đè các biến màu trong `body.toi` để tạo chế độ tối.
- Tạo thanh đầu trang `.thanh-dau` gồm tiêu đề và nút gạt `.cong-gat` kích thước 64 × 32 px.
- Dùng `.cham-tron` và CSS transform để tạo chuyển động trượt.
- Dùng JavaScript thêm/bỏ class `.toi` trên `body` khi người dùng bấm nút.
- Dùng `transition` để chuyển màu nền, chữ và đường viền mượt mà.

## 4. Chức năng bổ sung

- Ghi nhớ lựa chọn Sáng/Tối bằng `localStorage`.
- Nếu người dùng chưa chọn, giao diện tự nhận chế độ màu của hệ điều hành qua `prefers-color-scheme`.
- Cập nhật trạng thái nút gạt bằng `aria-checked` và thông báo chế độ bằng vùng `aria-live`.
- Có kiểu hiển thị focus cho thao tác bàn phím.
- Tôn trọng thiết lập `prefers-reduced-motion`.
- Có điều chỉnh bố cục ở màn hình 768px và 480px.
- Tệp JavaScript ngoài được nạp bằng `defer` để trình duyệt phân tích HTML trước khi thực thi script.
- Có nhánh tương thích cho sự kiện thay đổi chế độ màu trên trình duyệt cũ.

## 5. Cách chạy

1. Mở thư mục `ex22` bằng Visual Studio Code.
2. Mở `index.html` bằng trình duyệt hoặc chạy Live Server.
3. Bấm nút gạt ở góc phải thanh tiêu đề để đổi giữa Sáng và Tối.
4. Tải lại trang để kiểm tra lựa chọn đã được ghi nhớ.

### Cách chạy bằng Python
Mở Terminal tại thư mục `ex22` và chạy:

```bash
python -m http.server 8000
```

Truy cập `http://localhost:8000` trên trình duyệt. Nhấn `Ctrl + C` để dừng máy chủ.

## 6. Checklist tự kiểm tra

- [ ] Chế độ Sáng có đúng bảng màu đề bài.
- [ ] Chế độ Tối có đúng bảng màu đề bài.
- [ ] Nút gạt có kích thước 64 × 32 px.
- [ ] Chấm tròn trượt đúng vị trí khi đổi chế độ.
- [ ] Màu sắc chuyển đổi mượt.
- [ ] Lựa chọn được giữ sau khi tải lại trang.
- [ ] Giao diện sử dụng được trên điện thoại.
- [ ] Thử thay đổi chế độ màu của hệ điều hành khi chưa lưu lựa chọn thủ công.
- [ ] Thử bật tùy chọn giảm chuyển động của hệ điều hành.

## 7. Công nghệ sử dụng

HTML5, CSS3 (Custom Properties, Transition, Media Queries) và JavaScript (DOM, classList, localStorage, matchMedia).

## 8. Demo
![Demo](preview1.png)
![Demo](preview2.png)

## 9. Tác giả
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE 122
