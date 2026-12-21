# EX18 – Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## 1. Giới thiệu
Bài thực hành xây dựng trang bài viết ẩm thực “Bông điên điển – Món ngon mùa nước nổi” kết hợp hộp chuyên đề “Hương vị miền Nam”. Bài tập vận dụng bố cục CSS Grid hai cột, hiệu ứng Drop Cap và chia danh sách thành nhiều cột bằng CSS Columns.

## 2. Chức năng và nội dung
- Hiển thị tiêu đề chính “Bông điên điển” và tiêu đề phụ “Món ngon mùa nước nổi”.
- Trình bày hai đoạn giới thiệu về bông điên điển và món ăn mùa nước nổi.
- Hiển thị ảnh minh họa từ `images/Diendien.jpg`.
- Tạo hộp chuyên đề “Hương vị miền Nam” với danh sách 7 đặc sản.
- Chia nội dung bài viết thành hai cột theo tỉ lệ 2fr : 1fr trên màn hình lớn.

## 3. Cấu trúc thư mục

```text
ex18/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── Diendien.jpg
```

## 4. Công nghệ và kỹ thuật sử dụng
- **HTML5:** sử dụng các phần tử ngữ nghĩa như `main`, `article`, `header`, `figure`, `aside`, `footer`.
- **CSS3:** định dạng màu sắc, kiểu chữ, khoảng cách, đường viền và bo góc.
- **CSS Grid:** `display: grid` và `grid-template-columns: 2fr 1fr` để tạo bố cục bài viết hai cột, khoảng cách 24px.
- **CSS Pseudo-element:** `p:first-of-type::first-letter` tạo chữ cái đầu đoạn văn lớn (Drop Cap), màu cam và chỉ áp dụng cho đoạn đầu tiên.
- **CSS Columns:** `columns: 2` chia danh sách đặc sản trong `aside` thành hai cột.
- **Responsive Design:** chuyển bố cục về một cột trên màn hình nhỏ.
- **Dark mode:** điều chỉnh bảng màu theo tùy chọn giao diện sáng/tối của hệ điều hành.
- **Accessibility:** ảnh có văn bản thay thế `alt`, các khu vực nội dung có nhãn phù hợp.

## 5. Tài nguyên hình ảnh
- `images/Diendien.jpg`: ảnh minh họa bông điên điển.

## 6. Cách chạy

### Cách 1: Mở trực tiếp bằng trình duyệt
1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex18`.
3. Mở tệp `index.html` bằng Chrome, Edge, Firefox hoặc trình duyệt hiện đại khác.

### Cách 2: Dùng Visual Studio Code và Live Server
1. Mở thư mục `ex18` trong Visual Studio Code.
2. Cài tiện ích **Live Server** nếu máy chưa có.
3. Nhấp chuột phải vào `index.html`, chọn **Open with Live Server**.

### Cách 3: Chạy máy chủ local bằng Python
Mở Terminal tại thư mục `ex18` và chạy:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000` trên trình duyệt. Nhấn `Ctrl + C` trong Terminal để dừng máy chủ.

Bài thực hành là trang tĩnh HTML/CSS, không cần cài package hoặc chạy lệnh build. Giữ nguyên cấu trúc thư mục và tên ảnh `images/Diendien.jpg` (đúng chữ hoa/chữ thường) để ảnh hiển thị chính xác.

## 7. Ghi chú kỹ thuật
- Ảnh minh họa có khai báo `width` và `height` trong HTML để trình duyệt giữ chỗ hiển thị, hạn chế layout shift.
- Ảnh được nạp với `loading="eager"`, `fetchpriority="high"` và `decoding="async"` vì nằm ở phần nội dung đầu trang.
- Bố cục Grid dùng `minmax(0, ...)` để cột có thể co lại, hạn chế tràn ngang khi nội dung dài.
- Chiều rộng nội dung và khoảng cách chính được quản lý bằng CSS Variables để dễ bảo trì.
- Dark mode tự động theo thiết lập giao diện của hệ điều hành thông qua `prefers-color-scheme`.
- Bài không có JavaScript nên không cần `script.js`, thuộc tính `defer` hoặc `package.json`.

## 8. Checklist kiểm tra
- [ ] Tiêu đề chính và tiêu đề phụ hiển thị đúng màu, cỡ chữ và kiểu chữ.
- [ ] Phần bài viết có bố cục hai cột tỉ lệ 2fr : 1fr và gap 24px trên màn hình lớn.
- [ ] Chỉ chữ cái đầu của đoạn văn thứ nhất được tạo Drop Cap.
- [ ] Ảnh `Diendien.jpg` hiển thị, không bị lỗi đường dẫn và được bo góc 8px.
- [ ] Hộp “Hương vị miền Nam” có viền xanh 2px, nền xanh nhạt và tiêu đề in nghiêng.
- [ ] Danh sách có đủ 7 đặc sản và được chia thành hai cột trên màn hình lớn.
- [ ] Bố cục hiển thị hợp lý trên màn hình điện thoại.

## 9. Thông tin sinh viên
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122

## 10. Preview giao diện
![Demo](preview.png)
