# EX20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## 1. Giới thiệu
Bài thực hành xây dựng trang thử nghiệm 13 hiệu ứng hình ảnh bằng CSS3 Filter, Transform và SVG Filter. Người dùng chọn nút hiệu ứng để thay đổi hình ảnh hoa hồng ngay trên trang.

## 2. Cấu trúc thư mục

```text
ex20/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── hoahong.gif
```

## 3. Yêu cầu và chức năng chính
- Khung trưng bày ảnh nền tối `#1c2226`, bo góc 12px.
- Hiển thị ảnh `images/hoahong.gif`.
- Dòng chữ nghệ thuật “Special For You” in nghiêng, dùng gradient vàng ánh kim và `background-clip: text`.
- Có 13 nút: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask và Alpha.
- Nút Gray được chọn mặc định, áp dụng `grayscale(1)`.
- Nút đang chọn có nền xanh `#0d6efd`; khi chọn nút khác, hiệu ứng ảnh thay đổi tương ứng.
- Hiệu ứng ảnh có transition để chuyển đổi mượt mà.

## 4. Kỹ thuật sử dụng
- **CSS Filter:** `grayscale()`, `invert()`, `blur()`, `drop-shadow()` và `opacity`.
- **CSS Transform:** `scaleX(-1)` và `scaleY(-1)` để lật ảnh ngang/dọc.
- **SVG Filter:** `feTurbulence` kết hợp `feDisplacementMap` trong bộ lọc `#song` để tạo hiệu ứng Wave.
- **CSS Mask:** `mask-image` với radial gradient để làm mờ dần phần rìa ảnh.
- **Gradient Text:** `linear-gradient`, `background-clip: text` và `-webkit-text-fill-color`.
- **CSS Custom Properties:** dùng biến CSS để cấu hình từng hiệu ứng.
- **JavaScript DOM:** Event Delegation để xử lý sự kiện cho 13 nút; cập nhật class `active`, `aria-pressed` và trạng thái hiệu ứng.
- **Accessibility:** nhóm nút có `role="group"`, nút có trạng thái `aria-pressed`, trạng thái thông báo dùng `aria-live`, có focus-visible.
- **Responsive Design:** điều chỉnh khoảng cách và kích thước trên màn hình nhỏ.
- **Reduced Motion:** tắt animation sóng và transition khi hệ thống yêu cầu giảm chuyển động.

## 5. Tài nguyên
- `images/hoahong.gif`: ảnh hoa hồng dùng để thử nghiệm các hiệu ứng.

## 6. Cách chạy
1. Clone hoặc tải repository về máy.
2. Mở thư mục `ex20` bằng Visual Studio Code.
3. Mở `index.html` bằng trình duyệt hoặc chạy bằng Live Server.
4. Nhấn lần lượt 13 nút để kiểm tra hiệu ứng.
5. Nếu ảnh không hiển thị, kiểm tra tên file `hoahong.gif` và đường dẫn `images/hoahong.gif` (chú ý chữ hoa/thường).

## 7. Checklist trước khi nộp
- [ ] Ảnh GIF hiển thị và có thể phát animation.
- [ ] Khung ảnh có nền `#1c2226`, bo góc 12px.
- [ ] Chữ “Special For You” in nghiêng, có gradient vàng ánh kim.
- [ ] Có đủ 13 nút hiệu ứng, đúng tên.
- [ ] Gray được chọn mặc định và ảnh ban đầu dùng grayscale.
- [ ] Khi chọn nút, nút đó chuyển nền xanh và hiệu ứng ảnh thay đổi.
- [ ] Wave sử dụng SVG filter có `id="song"`.
- [ ] Các hiệu ứng chuyển đổi mượt, không tràn bố cục trên màn hình nhỏ.

## 8. Thông tin sinh viên
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122
