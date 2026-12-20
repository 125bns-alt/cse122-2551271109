# Ex16 – Danh sách việc cần làm

## Giới thiệu
Bài thực hành xây dựng ứng dụng quản lý danh sách việc cần làm (To-do List) bằng HTML, CSS và JavaScript. Người dùng có thể thêm công việc, đánh dấu công việc đã hoàn thành và xoá công việc ngay trên trình duyệt.

## Chức năng
- Thêm công việc mới bằng nút **Thêm** hoặc phím **Enter**.
- Tự loại bỏ khoảng trắng thừa ở đầu và cuối nội dung nhập.
- Đánh dấu hoặc bỏ đánh dấu trạng thái hoàn thành của từng công việc.
- Hiển thị gạch ngang và đổi màu chữ đối với công việc đã hoàn thành.
- Xoá từng công việc; sau khi xoá, vị trí focus được chuyển hợp lý để hỗ trợ thao tác bằng bàn phím.
- Hiển thị số công việc còn chưa hoàn thành.
- Hiển thị thông báo khi danh sách không còn công việc nào.
- Tự động lưu danh sách và trạng thái công việc bằng **LocalStorage**, dữ liệu vẫn còn sau khi tải lại trang hoặc mở lại trình duyệt.
- Hỗ trợ giao diện sáng/tối theo cài đặt màu sắc của hệ điều hành.
- Giao diện co giãn phù hợp với màn hình nhỏ.

## Cấu trúc thư mục

```text
ex16/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Công nghệ sử dụng
- **HTML5:** tạo cấu trúc ứng dụng, biểu mẫu nhập và danh sách công việc.
- **CSS3:** thiết kế giao diện, màu sắc, trạng thái hoàn thành, responsive và dark mode.
- **JavaScript:** quản lý danh sách công việc, tạo phần tử DOM và xử lý thêm, đánh dấu hoàn thành, xoá.
- **DOM & Events:** cập nhật giao diện và xử lý sự kiện submit/click mà không tải lại trang.
- **LocalStorage:** lưu danh sách công việc trên trình duyệt để dữ liệu không mất khi tải lại trang.
- **Accessibility:** sử dụng nhãn ARIA, trạng thái checkbox và focus hiển thị để hỗ trợ người dùng bàn phím.

## Cách chạy
1. Mở thư mục `ex16`.
2. Mở tệp `index.html` bằng trình duyệt; hoặc mở thư mục dự án trong Visual Studio Code và chạy bằng Live Server.
3. Giữ nguyên cấu trúc `css/` và `js/` để trình duyệt tải đúng các tệp CSS và JavaScript.

## Kiểm tra nhanh
1. Nhập `Ôn tập HTML` rồi bấm **Thêm**: công việc mới xuất hiện trong danh sách.
2. Nhấn **Enter** sau khi nhập một công việc khác: công việc cũng được thêm.
3. Bấm ô vuông bên cạnh một công việc: trạng thái hoàn thành được bật/tắt và số việc còn lại thay đổi.
4. Bấm **Xoá**: công việc tương ứng bị loại khỏi danh sách.
5. Xoá hết công việc: thông báo danh sách trống xuất hiện và số việc chưa hoàn thành về 0.
6. Thêm, đánh dấu hoặc xoá một công việc rồi tải lại trang: danh sách phải giữ nguyên trạng thái mới.
7. Thử thu nhỏ cửa sổ trình duyệt hoặc đổi cài đặt giao diện sáng/tối của hệ điều hành.

## Ghi chú
- Ở lần mở đầu tiên, ứng dụng hiển thị ba công việc mẫu. Sau khi người dùng thay đổi danh sách, dữ liệu được lưu trong LocalStorage của trình duyệt.
- Nếu trình duyệt chặn LocalStorage, ứng dụng vẫn có thể thao tác trong phiên hiện tại nhưng thay đổi sẽ không được lưu sau khi tải lại trang.
- Nội dung công việc được đưa vào trang bằng `textContent` để tránh chèn HTML ngoài ý muốn.
- Bài thực hành chạy trực tiếp trên trình duyệt, không cần cài đặt thư viện bên ngoài.

## Thông tin tác giả
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122
