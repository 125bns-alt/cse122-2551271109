# EX23 – Thư viện ảnh với hiệu ứng Hover Zoom

## 1. Giới thiệu
Bài thực hành xây dựng thư viện 6 hình ảnh danh thắng Việt Nam. Khi sử dụng chuột rê lên ảnh, ảnh được phóng to nhẹ và chú thích địa danh hiển thị trên lớp phủ ở cạnh dưới.

## 2. Cấu trúc thư mục
```text
ex23/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-song-cuu-long.jpg
    └── 6-phong-nha.jpg
```

## 3. Công nghệ và kỹ thuật
- **HTML5:** sử dụng `header`, `main`, `ul`, `li`, `figure`, `figcaption` và `footer` để tạo cấu trúc ngữ nghĩa.
- **CSS Grid:** bố trí thư viện 3 cột trên màn hình lớn, 2 cột trên máy tính bảng và 1 cột trên điện thoại.
- **CSS Transform & Transition:** tạo hiệu ứng phóng to ảnh mượt khi rê chuột.
- **Overlay:** dùng gradient tối ở đáy ảnh để chú thích dễ đọc.
- **CSS Variables:** quản lý màu sắc, kích thước ảnh, khoảng cách và bo góc.
- **Dark Mode:** tự đổi màu theo thiết lập giao diện của hệ điều hành.
- **Reduced Motion:** tắt chuyển động phóng to khi người dùng yêu cầu giảm hiệu ứng động.
- **Tối ưu hình ảnh:** ảnh đầu tiên được tải ưu tiên; các ảnh còn lại tải trễ và giải mã bất đồng bộ.

## 4. Cách chạy bài

### Cách 1: Mở trực tiếp
1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex23`.
3. Mở `index.html` bằng trình duyệt.

### Cách 2: Dùng Visual Studio Code và Live Server
1. Mở thư mục `ex23` trong Visual Studio Code.
2. Nhấp chuột phải vào `index.html`.
3. Chọn **Open with Live Server**.

### Cách 3: Dùng Python
Mở Terminal tại thư mục `ex23` và chạy:

```bash
python -m http.server 8000
```

Truy cập `http://localhost:8000`. Nhấn `Ctrl + C` để dừng máy chủ.

## 5. Ghi chú
- Giữ nguyên tên file và vị trí 6 ảnh trong thư mục `images/`; tên file có phân biệt chữ hoa và chữ thường.
- Ảnh đầu tiên dùng `loading="eager"` và `fetchpriority="high"` vì nằm ở phần nội dung đầu trang.
- 5 ảnh còn lại dùng `loading="lazy"` để tránh tải sớm các ảnh chưa cần hiển thị.
- Hiệu ứng hover chỉ áp dụng trên thiết bị có con trỏ chính xác và hỗ trợ hover; trên màn hình cảm ứng, chú thích vẫn hiển thị.
- Không cần JavaScript, `package.json` hoặc lệnh build.

## 6. Checklist trước khi nộp
- [v ] Hiển thị đủ 6 ảnh và 6 chú thích đúng địa danh.
- [v ] Ảnh phóng to mượt khi rê chuột trên máy tính.
- [v ] Ảnh không bị méo, khung ảnh được bo góc và cắt phần tràn.
- [v ] Bố cục hiển thị 3 cột, 2 cột và 1 cột theo kích thước màn hình.
- [v] Giao diện đọc rõ ở Light Mode và Dark Mode.
- [v ] Thử thiết lập Reduce Motion của hệ điều hành.
- [ v] Kiểm tra lại đường dẫn ảnh sau khi tải repository về máy.

## 7. Thông tin sinh viên
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122 – Lập trình Web

## 8. Demo giao diện
![Demo](preview.png)
