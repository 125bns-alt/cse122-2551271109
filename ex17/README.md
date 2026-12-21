# EX17 – Form đăng ký tài khoản

## Giới thiệu
Bài thực hành xây dựng biểu mẫu đăng ký tài khoản bằng HTML, CSS và JavaScript. Người dùng nhập họ tên, email, mật khẩu và xác nhận mật khẩu. JavaScript kiểm tra dữ liệu và hiển thị phản hồi ngay trên giao diện.

## Chức năng
- Nhập họ và tên; không cho phép để trống và yêu cầu tối thiểu 2 ký tự.
- Kiểm tra email: yêu cầu có phần tên, ký tự `@` và tên miền hợp lệ (ví dụ `an.nv@tlu.edu.vn`).
- Kiểm tra mật khẩu không được để trống và có ít nhất 6 ký tự.
- Kiểm tra mật khẩu xác nhận phải trùng với mật khẩu đã nhập.
- Kiểm tra từng trường ngay khi người dùng nhập dữ liệu.
- Khi gửi biểu mẫu, kiểm tra lại toàn bộ trường và đưa con trỏ đến trường lỗi đầu tiên.
- Hiển thị thông báo thành công khi tất cả dữ liệu hợp lệ.
- Dùng màu sắc, biểu tượng và thông báo để phân biệt trạng thái hợp lệ/không hợp lệ.
- Hỗ trợ giao diện sáng/tối theo thiết lập của hệ điều hành và bố cục responsive cho màn hình nhỏ.

## Cấu trúc thư mục
```text
ex17/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Công nghệ sử dụng
- **HTML5:** tạo biểu mẫu, nhãn và các trường nhập liệu.
- **CSS3:** định dạng giao diện, trạng thái hợp lệ/lỗi, responsive và dark mode.
- **JavaScript:** kiểm tra dữ liệu, xử lý sự kiện nhập và gửi biểu mẫu, cập nhật DOM.
- **DOM & Events:** truy cập phần tử, lắng nghe sự kiện `input` và `submit`.
- **Accessibility:** liên kết `label` với `input`, dùng `aria-describedby`, `aria-invalid`, `aria-live` và vùng thông báo `role="status"`.

## Cách chạy
### Cách 1: Mở trực tiếp bằng trình duyệt
Mở tệp `index.html` bằng Chrome, Edge, Firefox hoặc trình duyệt hiện đại khác.

### Cách 2: Dùng Visual Studio Code và Live Server
1. Mở thư mục `ex17` trong Visual Studio Code.
2. Cài tiện ích **Live Server** nếu máy chưa có.
3. Nhấp chuột phải vào `index.html`, chọn **Open with Live Server**.

Không cần cài package hoặc chạy lệnh build vì đây là bài thực hành HTML/CSS/JavaScript thuần, không sử dụng thư viện ngoài. Nếu muốn chạy qua máy chủ local, mở Terminal tại thư mục `ex17` và dùng lệnh:

```bash
python -m http.server 8000
```

Sau đó mở `http://localhost:8000` trên trình duyệt. Nhấn `Ctrl + C` trong Terminal để dừng máy chủ.

## Kiểm tra nhanh
1. Để trống họ tên rồi nhập dữ liệu: hệ thống phải báo lỗi khi trường rỗng và báo hợp lệ khi nhập ít nhất 2 ký tự.
2. Nhập email sai định dạng như `abc@`: hệ thống phải hiển thị thông báo lỗi.
3. Nhập mật khẩu ngắn hơn 6 ký tự: hệ thống phải báo lỗi.
4. Nhập mật khẩu xác nhận khác mật khẩu: hệ thống phải báo không khớp.
5. Sửa mật khẩu sau khi đã nhập ô xác nhận: trạng thái xác nhận phải được kiểm tra lại.
6. Bấm **Đăng ký** khi còn trường lỗi: hệ thống báo số trường chưa hợp lệ và focus vào trường lỗi đầu tiên.
7. Điền đủ dữ liệu hợp lệ rồi bấm **Đăng ký**: thông báo đăng ký thành công xuất hiện.
8. Thu nhỏ cửa sổ trình duyệt và đổi chế độ sáng/tối của hệ điều hành để kiểm tra giao diện.

## Ghi chú
- Bài tập chỉ kiểm tra dữ liệu ở phía trình duyệt; chưa kết nối máy chủ và chưa tạo tài khoản thực tế.
- `novalidate` được dùng để JavaScript chủ động hiển thị thông báo kiểm tra thay vì để trình duyệt hiển thị thông báo mặc định.
- Tệp JavaScript được nạp bằng thuộc tính `defer` để HTML được phân tích trước khi mã JavaScript chạy.
- Không cần `package.json` cho bài tập tĩnh không sử dụng package hoặc công cụ build.

## Preview
![Demo](preview.png)

## Thông tin tác giả
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122
