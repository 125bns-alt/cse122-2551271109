# EX25 – CSE.TLU Travel: Khám phá Việt Nam

## 1. Giới thiệu
Bài thực hành xây dựng trang giới thiệu các điểm đến du lịch nổi bật của Việt Nam bằng Bootstrap 6.0.0-alpha.2. Trang gồm thanh điều hướng có menu drawer, khối Hero Banner, lưới 3 thẻ địa danh và chân trang thông tin tác giả.

## 2. Cấu trúc thư mục
```text
ex25/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## 3. Công nghệ sử dụng
- **HTML5:** cấu trúc ngữ nghĩa với `header`, `nav`, `main`, `section`, `article`, `footer`.
- **Bootstrap 6.0.0-alpha.2:** Navbar, Drawer, Container, Grid, Card, spacing và utility classes.
- **CSS3:** tùy chỉnh màu Hero, kích thước ảnh, hiệu ứng thẻ và responsive.
- **Accessibility:** nhãn điều hướng, mô tả ảnh, trạng thái focus nhìn thấy được.
- **Responsive:** bố cục thẻ theo lưới Bootstrap; điều chỉnh thêm ở màn hình nhỏ.
- **Reduced Motion:** giảm chuyển động khi người dùng bật tùy chọn tương ứng trên hệ điều hành.

## 4. Các thành phần chính
1. **Navbar:** thanh điều hướng; ở màn hình nhỏ, nút hamburger mở menu Drawer.
2. **Hero Banner:** giới thiệu chủ đề “Khám phá Việt Nam”.
3. **Danh sách điểm đến:** ba thẻ Vịnh Hạ Long, Thác Bản Giốc và Đỉnh Fansipan.
4. **Footer:** thông tin môn học và tác giả.

## 5. Cách chạy bài
1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex25` trong Visual Studio Code.
3. Mở `index.html` bằng Live Server hoặc trình duyệt hiện đại.
4. Cần kết nối Internet để tải Bootstrap CSS và JavaScript từ jsDelivr CDN.

Có thể chạy bằng Python tại thư mục `ex25`:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Nhấn `Ctrl + C` để dừng máy chủ.

## 6. Ghi chú kỹ thuật
- Giữ nguyên tên và vị trí các ảnh trong `images/`; tên tệp có phân biệt chữ hoa và chữ thường.
- Ảnh đầu tiên được ưu tiên tải; hai ảnh còn lại tải trễ.
- Bootstrap đang dùng đúng phiên bản alpha được khai báo trong đề/bài hiện tại, không tự ý thay bằng Bootstrap 5.
- Các liên kết trên Navbar cuộn đến đúng khu vực Trang chủ, Điểm đến và Liên hệ; khi chọn mục trong Drawer, menu được yêu cầu đóng lại. Ba nút “Xem thêm” giữ đúng vai trò nút minh họa trong giao diện mẫu, không tạo thêm các khung nội dung bên dưới.
- Không cần JavaScript viết riêng; hành vi menu được cung cấp bởi Bootstrap bundle dạng module.

## 7. Checklist trước khi nộp
- [ ] Bootstrap CSS và JavaScript tải thành công khi có Internet.
- [ ] Menu hamburger mở và đóng Drawer được.
- [ ] Ba thẻ địa danh hiển thị đủ ảnh, tiêu đề và mô tả; không xuất hiện nội dung thừa ngoài giao diện mẫu.
- [ ] Bố cục hiển thị tốt trên desktop, tablet và điện thoại.
- [ ] Các liên kết menu cuộn đến đúng khu vực và Drawer đóng sau khi chọn mục.
- [ ] Có thể dùng phím Tab để nhận biết focus.
- [ ] Thử bật Reduce Motion trong cài đặt hệ điều hành.

## 8. Thông tin tác giả
- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Bài thực hành:** EX25
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)

## 9. Demo giao diện
![Demo](preview.png)
