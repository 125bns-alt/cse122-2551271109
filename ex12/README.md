# Ex12 – Ứng dụng in lịch theo ngày, tháng và năm

## 1. Giới thiệu
Bài thực hành xây dựng một ứng dụng lịch bloc bằng HTML, CSS và JavaScript. Người dùng có thể nhập ngày, tháng, năm để xem thông tin lịch tương ứng. Trang đồng thời hiển thị lời chào thay đổi theo giờ thực tế của máy tính.

## 2. Chức năng chính
- Hiển thị năm, tháng, ngày và thứ trong tuần trên tờ lịch.
- Tự động lấy tên thứ bằng bộ định dạng bản địa tiếng Việt.
- Hiển thị lời chào buổi sáng, buổi chiều hoặc buổi tối theo giờ hiện tại.
- Cho phép nhập ngày, tháng, năm và cập nhật lịch khi nhấn nút **In lịch**.
- Kiểm tra ngày hợp lệ, bao gồm số ngày của từng tháng và năm nhuận.
- Hiển thị thông báo khi ngày được nhập không tồn tại.
- Ngăn biểu mẫu tải lại trang khi gửi.

## 3. Cấu trúc thư mục
```text
ex12/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── background.gif   (thêm ảnh nền vào đây)
    └── .gitkeep
```

## 4. Công nghệ và kỹ thuật sử dụng
- **HTML5:** tổ chức nội dung bằng các phần tử `main`, `div`, `form`, `label`, `input` và `button`.
- **CSS3:** định dạng khung lịch, màu sắc, kích thước chữ, đường viền và đổ bóng.
- **CSS Flexbox:** căn chỉnh các ô nhập liệu và nút thao tác trên cùng một hàng.
- **Responsive:** giới hạn chiều rộng khung ở 420px, co giãn theo màn hình và cho phép biểu mẫu xuống dòng trên màn hình nhỏ.
- **JavaScript Date:** tạo đối tượng ngày bằng `new Date(nam, thang - 1, ngay)`; lưu ý tháng trong JavaScript bắt đầu từ chỉ số 0.
- **Intl.DateTimeFormat:** định dạng tên thứ theo tiếng Việt bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- **Date.getHours():** lấy giờ thực tế của máy tính để xác định lời chào.
- **Sự kiện submit:** xử lý biểu mẫu và dùng `event.preventDefault()` để ngăn tải lại trang.
- **Kiểm tra ngày:** đối chiếu ngày, tháng, năm sau khi tạo đối tượng Date để phát hiện ngày không hợp lệ, kể cả ngày thuộc năm nhuận.
- **DOM:** cập nhật nội dung lịch, lời chào và thông báo trực tiếp trên trang.

## 5. Thông số giao diện theo yêu cầu
- Khung chính rộng 420px, tối đa bằng chiều rộng màn hình và căn giữa.
- Tờ lịch có bốn dòng: năm (14px, đỏ `#C62828`), tháng (18px, xanh `#1565C0`), ngày (52px, đỏ, in đậm) và thứ (18px, xanh).
- Lời chào căn giữa, chữ nghiêng, màu `#C62828`, cỡ 17px.
- Biểu mẫu có viền xanh `2px solid #1565C0`, bố cục Flexbox và khoảng cách 10px.
- Ba ô nhập số tương ứng với ngày, tháng và năm; nút **In lịch** gửi biểu mẫu.

## 6. Cách chạy bài
1. Mở thư mục `ex12` bằng Visual Studio Code.
2. Mở tệp `index.html` bằng trình duyệt.
3. Có thể sử dụng tiện ích Live Server để chạy trang.
4. Giữ nguyên cấu trúc các thư mục `css`, `js` và `images` để đường dẫn tài nguyên hoạt động chính xác.

## 7. Lưu ý
- Ảnh nền được tham chiếu tại `images/background.gif`. Hãy đặt đúng tệp ảnh trong thư mục `ex12/images/` để hiển thị ảnh nền; hiện repository chưa có tệp ảnh này.
- Nếu chưa có ảnh nền, màu nền dự phòng trong CSS vẫn được hiển thị.
- Ứng dụng chạy trực tiếp trên trình duyệt, không cần máy chủ hay cơ sở dữ liệu.
- Biểu mẫu chỉ cập nhật tờ lịch trên giao diện, không gửi hoặc lưu dữ liệu lên máy chủ.

## 8. Thông tin sinh viên
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122
