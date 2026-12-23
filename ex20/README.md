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
- **JavaScript DOM:** mã xử lý được đặt trong thẻ `<script>` ở cuối `index.html`; Event Delegation xử lý sự kiện cho 13 nút và cập nhật class `active`, `aria-pressed` cùng trạng thái hiệu ứng.
- **Accessibility:** nhóm nút có `role="group"`, nút có trạng thái `aria-pressed`, trạng thái thông báo dùng `aria-live`, có focus-visible.
- **Responsive Design:** điều chỉnh khoảng cách và kích thước trên màn hình nhỏ.
- **Reduced Motion:** tắt animation sóng và transition khi hệ thống yêu cầu giảm chuyển động.

## 5. Tài nguyên
- `images/hoahong.gif`: ảnh hoa hồng dùng để thử nghiệm các hiệu ứng.

## 6. Cách chạy

### Cách 1: Mở trực tiếp bằng trình duyệt
1. Clone hoặc tải repository về máy.
2. Mở thư mục `ex20`.
3. Mở tệp `index.html` bằng Chrome, Edge, Firefox hoặc trình duyệt hiện đại khác.

### Cách 2: Dùng Visual Studio Code và Live Server
1. Mở thư mục `ex20` trong Visual Studio Code.
2. Cài tiện ích **Live Server** nếu máy chưa có.
3. Nhấp chuột phải vào `index.html`, chọn **Open with Live Server**.

### Cách 3: Chạy máy chủ local bằng Python
Mở Terminal tại thư mục `ex20` và chạy:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000` trên trình duyệt. Nhấn `Ctrl + C` trong Terminal để dừng máy chủ.

Giữ nguyên cấu trúc `css/` và `images/`, đặc biệt tên ảnh `images/hoahong.gif` (chú ý chữ hoa/chữ thường). Bài không cần cài thư viện ngoài hoặc chạy lệnh build.

## 7. Ghi chú kỹ thuật
- JavaScript được đặt trong thẻ `<script>` ở cuối `index.html`, ngay trước `</body>`, để các phần tử HTML đã được tạo trước khi mã xử lý chạy.
- Các phần tử DOM được truy vấn một lần và lưu vào biến; 13 nút dùng Event Delegation để xử lý sự kiện.
- Ảnh chính có `width` và `height` để trình duyệt giữ chỗ hiển thị, cùng `decoding="async"` và `fetchpriority="high"` để ưu tiên ảnh đầu trang.
- CSS Variables quản lý màu sắc, kích thước khung và khoảng cách; giao diện có breakpoint cho màn hình nhỏ.
- Khi hệ điều hành bật chế độ giảm chuyển động, JavaScript loại bỏ animation SVG Wave và CSS tắt transition.
- Không cần thư mục `js/` riêng hoặc `package.json` vì đề yêu cầu JavaScript nằm trong `index.html`; bài chỉ dùng HTML, CSS, JavaScript thuần và SVG tích hợp.

## 8. Checklist trước khi nộp
- [v] Ảnh GIF hiển thị và có thể phát animation.
- [v] Khung ảnh có nền `#1c2226`, bo góc 12px.
- [v] Chữ “Special For You” in nghiêng, có gradient vàng ánh kim.
- [v] Có đủ 13 nút hiệu ứng, đúng tên.
- [v] Gray được chọn mặc định và ảnh ban đầu dùng grayscale.
- [v] Khi chọn nút, nút đó chuyển nền xanh và hiệu ứng ảnh thay đổi.
- [v] Wave sử dụng SVG filter có `id="song"`.
- [v] Các hiệu ứng chuyển đổi mượt, không tràn bố cục trên màn hình nhỏ.

## 9. Thông tin sinh viên
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122

## 10. Demo
![Demo](preview.png)
