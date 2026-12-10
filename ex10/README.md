# Ex10 – Form liên hệ

## Giới thiệu
Bài thực hành xây dựng biểu mẫu liên hệ bằng HTML và CSS.
Trang gồm phần tiêu đề, các trường nhập thông tin và hai nút thao tác.

## Nội dung trang
- Trường nhập họ và tên.
- Trường nhập địa chỉ email.
- Trường nhập số điện thoại.
- Danh sách chọn chủ đề liên hệ.
- Vùng nhập nội dung liên hệ.
- Hộp kiểm đồng ý nhận email phản hồi.
- Nút gửi liên hệ và nút nhập lại.

## Cấu trúc thư mục
```text
ex10/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Công nghệ sử dụng
- HTML5 để xây dựng cấu trúc trang và biểu mẫu.
- Các thẻ ngữ nghĩa `main`, `article`, `header`, `form`.
- Các phần tử biểu mẫu `label`, `input`, `select`, `textarea`, `button`.
- Thuộc tính `required` để kiểm tra các trường bắt buộc ngay trên trình duyệt.
- Thuộc tính `autocomplete` hỗ trợ trình duyệt điền thông tin phù hợp.
- CSS3 để định dạng màu sắc, khoảng cách và bố cục.
- CSS Grid để sắp xếp các trường thành hai cột.
- CSS Variables trong `:root` để quản lý màu sắc.
- Pseudo-class `:hover`, `:focus` và `:focus-visible` để tạo phản hồi tương tác.
- Media Queries để hiển thị phù hợp trên màn hình nhỏ.
- `prefers-color-scheme: dark` để hỗ trợ giao diện tối.

## Cách chạy bài
1. Mở thư mục `ex10` trên máy tính.
2. Mở tệp `index.html` bằng trình duyệt.
3. Có thể mở thư mục bằng Visual Studio Code.
4. Nếu đã cài Live Server, nhấn chuột phải vào `index.html` và chọn **Open with Live Server**.
5. Giữ nguyên thư mục `css` để trình duyệt tải được tệp định dạng.

## Ghi chú
- Tệp CSS được liên kết tại `css/style.css`.
- Các nội dung mẫu trong biểu mẫu được giữ nguyên.
- Họ tên, email và nội dung là các trường bắt buộc; số điện thoại là tùy chọn.
- Nút gửi hiện sử dụng `action="#"`, chưa kết nối máy chủ để xử lý và lưu dữ liệu.
- Nút **Nhập lại** đưa các trường về giá trị mặc định ban đầu.
- Bố cục tự chuyển từ hai cột sang một cột trên màn hình nhỏ.
