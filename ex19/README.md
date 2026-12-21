# EX19 – Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## 1. Giới thiệu
Bài thực hành xây dựng trang giới thiệu địa danh Mũi Né – Phan Thiết bằng HTML5 và CSS3. Giao diện gồm ảnh đồi cát ở cột trái và tiêu đề cùng phần giới thiệu ở cột phải.

## 2. Yêu cầu và nội dung chính
- Bố cục hai cột: ảnh bên trái rộng 300px, nội dung bên phải chiếm phần không gian còn lại.
- Tiêu đề “Mũi Né – Huyền bí và quyến rũ” màu vàng đồng `#C9A227`, cỡ chữ 28px, có hiệu ứng `text-shadow`.
- Khung bài viết có viền nét đứt 2px màu cam `#E07B00`, bo góc 8px.
- Nội dung gồm hai đoạn văn giới thiệu Phan Thiết, đồi cát Mũi Né và bờ biển Hòn Rơm.
- Các từ khóa địa danh được nhấn mạnh bằng màu sắc và kiểu chữ đậm.
- Ảnh `images/muine.jpg` có bo góc 8px và hiệu ứng đổ bóng.

## 3. Cấu trúc thư mục

```text
ex19/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## 4. Công nghệ và kỹ thuật sử dụng
- **HTML5:** sử dụng các phần tử ngữ nghĩa `main`, `article`, `figure`, `header` và `footer`.
- **CSS Grid:** `display: grid` kết hợp `grid-template-columns: 300px 1fr` để chia cột ảnh và nội dung.
- **Text Shadow:** tạo hiệu ứng bóng đổ kép cho tiêu đề.
- **Border:** tạo khung nội dung bằng viền nét đứt `2px dashed #E07B00`.
- **Border Radius và Box Shadow:** bo góc ảnh, khung nội dung và tạo chiều sâu cho ảnh.
- **CSS Variables:** khai báo biến màu sắc, bo góc và bóng đổ để dễ bảo trì.
- **Responsive Design:** chuyển bố cục thành một cột trên màn hình nhỏ.
- **Dark Mode:** điều chỉnh màu nền, chữ và bóng đổ theo thiết lập giao diện của hệ điều hành.
- **Accessibility:** ảnh có thuộc tính `alt`, bài viết có nhãn liên kết qua `aria-labelledby`, trang có mô tả meta.

## 5. Tài nguyên
- `images/muine.jpg`: ảnh đồi cát Mũi Né.

## 6. Cách chạy

### Cách 1: Mở trực tiếp bằng trình duyệt
1. Clone hoặc tải repository về máy.
2. Mở thư mục `ex19`.
3. Mở tệp `index.html` bằng Chrome, Edge, Firefox hoặc trình duyệt hiện đại khác.

### Cách 2: Dùng Visual Studio Code và Live Server
1. Mở thư mục `ex19` trong Visual Studio Code.
2. Cài tiện ích **Live Server** nếu máy chưa có.
3. Nhấp chuột phải vào `index.html`, chọn **Open with Live Server**.

### Cách 3: Chạy máy chủ local bằng Python
Mở Terminal tại thư mục `ex19` và chạy:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000` trên trình duyệt. Nhấn `Ctrl + C` trong Terminal để dừng máy chủ.

Bài thực hành là trang tĩnh HTML/CSS, không cần cài package hoặc chạy lệnh build. Giữ nguyên cấu trúc thư mục và tên ảnh `images/muine.jpg` để ảnh hiển thị đúng.

## 7. Ghi chú kỹ thuật
- Ảnh chính có khai báo sẵn `width` và `height` trong HTML để trình duyệt giữ chỗ hiển thị, hạn chế layout shift khi tải ảnh.
- Ảnh được đặt `decoding="async"`; thuộc tính `fetchpriority="high"` ưu tiên tải ảnh chính nằm ở phần đầu trang.
- CSS sử dụng `min-width: 0` cho cột nội dung để hạn chế tràn ngang trong bố cục Grid.
- Các giá trị màu sắc, kích thước khung và khoảng cách chính được quản lý bằng CSS Variables.
- Dark mode tự động theo thiết lập giao diện của hệ điều hành thông qua `prefers-color-scheme`.
- Trang không có JavaScript nên không cần tệp `script.js`, thuộc tính `defer` hoặc `package.json`.

## 8. Checklist kiểm tra trước khi nộp
- [ ] Ảnh đồi cát hiển thị, không có biểu tượng ảnh bị lỗi.
- [ ] Ảnh nằm ở cột trái rộng 300px, bo góc 8px và có bóng đổ.
- [ ] Tiêu đề nằm ở cột phải, màu `#C9A227`, cỡ 28px và có bóng đổ.
- [ ] Khung nội dung có viền nét đứt 2px màu `#E07B00` và bo góc 8px.
- [ ] Có đủ hai đoạn văn theo nội dung đề bài.
- [ ] Các từ khóa địa danh được làm nổi bật.
- [ ] Khi thu nhỏ màn hình, ảnh và nội dung xếp thành một cột, không tràn ngang.

## 9. Thông tin sinh viên
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122

## 10. Preview
![Demo](preview.png)
