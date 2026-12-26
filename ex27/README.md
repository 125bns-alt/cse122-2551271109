# EX27 – Danh lam thắng cảnh Việt Nam

## 1. Giới thiệu

Xây dựng trang giới thiệu ba danh lam thắng cảnh Việt Nam bằng Bootstrap 6.0.0-alpha.2. Bài thực hành tập trung vào Card, Dialog và Accordion kết hợp HTML `<details>` / `<summary>`.

## 2. Cấu trúc thư mục

```text
ex27/
├── README.md
├── index.html
├── preview.png
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## 3. Nội dung giao diện

1. **Hang Sơn Đoòng:** ảnh, mô tả và thông tin lịch trình tham khảo.
2. **Đồng bằng sông Cửu Long:** ảnh, mô tả về chợ nổi, miệt vườn và thông tin tham khảo.
3. **Động Phong Nha:** ảnh, mô tả và thông tin tham quan.
4. **Câu hỏi thường gặp:** gồm mục Kinh nghiệm du lịch và Chi phí dự kiến.

## 4. Công nghệ và kỹ thuật

- **HTML5:** cấu trúc ngữ nghĩa với `main`, `header`, `section`, `article`, `footer` và `dialog`.
- **Bootstrap 6.0.0-alpha.2:** nạp CSS qua CDN và JavaScript bundle dưới dạng module.
- **Bootstrap Grid:** dùng `row g-7`, `sm:col-6`, `lg:col-4` để bố trí 1 cột trên màn hình nhỏ, 2 cột từ breakpoint `sm` và 3 cột từ breakpoint `lg`.
- **Card:** ba thẻ có ảnh cao 175px, tiêu đề, mô tả và nút Chi tiết; dùng Flexbox theo chiều dọc để các nút nằm thẳng hàng ở đáy thẻ.
- **Dialog:** ba nút Chi tiết mở cùng một hộp thoại; JavaScript cập nhật tiêu đề và nội dung theo địa danh được chọn.
- **Accordion:** dùng `<details>` và `<summary>` với `name="ac"` để chỉ mở một mục tại một thời điểm.
- **Responsive và Accessibility:** ảnh có mô tả `alt`, điều khiển có nhãn phù hợp, focus bàn phím dễ nhận biết và hỗ trợ `prefers-reduced-motion`.

## 5. Tương tác JavaScript

- Khi nhấn từng nút **Chi tiết**, hộp thoại hiển thị đúng tên và thông tin của địa danh tương ứng.
- Nút đóng X, nút Đóng và phím Esc dùng để đóng Dialog.
- Mục **Kinh nghiệm du lịch** được mở mặc định.
- Mục **Chi phí dự kiến** đóng mặc định; khi mở mục này, mục còn lại tự đóng nhờ thuộc tính `name="ac"`.

## 6. Cách chạy bài

1. Mở thư mục `ex27` trong Visual Studio Code.
2. Mở `index.html` bằng Live Server.
3. Cần kết nối Internet để tải Bootstrap 6.0.0-alpha.2 từ jsDelivr CDN.
4. Giữ nguyên thư mục `images` và tên tệp ảnh để các đường dẫn tương đối hoạt động chính xác.

Có thể chạy máy chủ tĩnh bằng Python tại thư mục `ex27`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Nhấn `Ctrl + C` để dừng máy chủ.

## 7. Checklist đối chiếu yêu cầu

- [x] Có đủ `index.html`, `css/style.css`, `images/` và `preview.png`.
- [x] Nạp đúng Bootstrap 6.0.0-alpha.2 qua CDN.
- [x] JavaScript Bootstrap được nạp bằng `type="module"`.
- [x] Trang dùng nền `bg-1` và tiêu đề `h2` căn giữa, màu đỏ.
- [x] Có đủ ba Card: Hang Sơn Đoòng, Đồng bằng sông Cửu Long và Động Phong Nha.
- [x] Ba ảnh được gọi đúng đường dẫn trong `images/`, có chiều cao 175px và mô tả `alt`.
- [x] Lưới dùng `row g-7`, `sm:col-6`, `lg:col-4`.
- [x] Các Card có chiều cao đồng đều; nút Chi tiết được căn thẳng hàng ở đáy thẻ.
- [x] Cả ba nút Chi tiết cập nhật đúng nội dung của Dialog.
- [x] Dialog có nút X, nút Đóng và hỗ trợ đóng bằng phím Esc.
- [x] Accordion dùng `details`, `summary`, `name="ac"`; mục đầu mở sẵn và mục thứ hai đóng sẵn.
- [x] Có CSS responsive, focus-visible và hỗ trợ giảm chuyển động.
- [x] README có ảnh demo và thông tin tác giả.

*Các dấu tích trên xác nhận những thành phần và cấu hình đã được đối chiếu trong mã nguồn; bạn vẫn nên mở Live Server để thử trực tiếp các thao tác trước khi nộp.*

## 8. Thông tin tác giả

- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Bài thực hành:** EX27
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)

## 9. Ảnh demo giao diện

![Ảnh demo giao diện EX27](preview.png)

[**Xem ảnh demo kích thước đầy đủ**](preview.png)
