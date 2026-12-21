# Ex15 – Máy tính bỏ túi

## Giới thiệu
Bài thực hành xây dựng một máy tính bỏ túi chạy trực tiếp trên trình duyệt bằng HTML, CSS và JavaScript. Giao diện gồm màn hình hiển thị biểu thức/kết quả và bàn phím số, toán tử được bố trí theo dạng lưới.

## Chức năng
- Nhập các chữ số từ 0 đến 9 và số thập phân.
- Thực hiện các phép cộng, trừ, nhân và chia.
- Hỗ trợ dấu ngoặc tròn và phép tính phần trăm.
- Hiển thị biểu thức đang nhập và kết quả tạm thời.
- Nút **C** xóa toàn bộ biểu thức.
- Nút **=** tính kết quả; có kiểm tra biểu thức không hợp lệ và trường hợp chia cho 0.
- Hỗ trợ thao tác bằng bàn phím: phím số, `+`, `-`, `*`, `/`, `%`, ngoặc, `Enter` hoặc `=` để tính, `Backspace` để xóa một ký tự, `Delete` hoặc `Escape` để xóa toàn bộ.
- Tự điều chỉnh chiều rộng theo màn hình và hỗ trợ giao diện sáng/tối theo cài đặt hệ thống.

## Cấu trúc thư mục

```text
ex15/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Công nghệ sử dụng
- **HTML5:** tạo cấu trúc máy tính, màn hình hiển thị và các nút chức năng.
- **CSS3:** bố trí bàn phím bằng CSS Grid, tạo kiểu nút, hiệu ứng tương tác, responsive và hỗ trợ dark mode.
- **JavaScript:** xử lý sự kiện click và bàn phím, phân tích biểu thức và tính toán kết quả.
- **DOM:** cập nhật nội dung màn hình và trạng thái hiển thị trực tiếp mà không tải lại trang.

## Cách chạy

### Cách 1: Mở trực tiếp bằng trình duyệt
Mở tệp `index.html` bằng Chrome, Edge, Firefox hoặc trình duyệt hiện đại khác.

### Cách 2: Dùng Visual Studio Code và Live Server
1. Mở thư mục `ex15` trong Visual Studio Code.
2. Cài tiện ích **Live Server** nếu máy chưa có.
3. Nhấp chuột phải vào `index.html`, chọn **Open with Live Server**.

### Cách 3: Chạy máy chủ local bằng Python
Mở Terminal tại thư mục `ex15` và chạy:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000` trên trình duyệt. Nhấn `Ctrl + C` trong Terminal để dừng máy chủ.

Không cần cài package hoặc chạy lệnh build vì bài thực hành sử dụng HTML, CSS và JavaScript thuần. Giữ nguyên cấu trúc `css/` và `js/` để trình duyệt tải đúng tài nguyên.

## Kiểm tra nhanh
- Thử `12 + 8 =` (kết quả: `20`).
- Thử `7 × 6 =` (kết quả: `42`).
- Thử `(8 + 2) ÷ 5 =` (kết quả: `2`).
- Thử `200 × 10% =` (kết quả: `20`).
- Thử phép chia cho 0 để kiểm tra thông báo lỗi.
- Thử thao tác cả bằng chuột và bàn phím.

## Ghi chú
- JavaScript được nạp bằng thuộc tính `defer`, bảo đảm HTML được phân tích trước khi mã xử lý chạy.
- Các phần tử DOM chính được truy vấn một lần và lưu vào biến để tái sử dụng.
- JavaScript được viết theo hướng không sử dụng `eval()`; biểu thức được phân tích và tính toán bằng các hàm riêng.

## Preview giao diện
![Demo](preview.png)

## Tác giả
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Lớp: CSE122
- Các phép tính sử dụng dấu chấm (`.`) làm dấu phân cách phần thập phân.
- Đây là bài thực hành phía trình duyệt, không cần cài đặt thư viện bên ngoài hoặc công cụ build.

## Thông tin tác giả
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122
