# Bài 13 – Đồng hồ số điện tử LED 7 đoạn

## Giới thiệu
Bài thực hành xây dựng đồng hồ điện tử hiển thị thời gian hiện tại theo định dạng **giờ : phút : giây (HH:MM:SS)**. Các chữ số được hiển thị bằng ảnh GIF LED có sẵn; lời chào thay đổi theo giờ của máy tính.

## Chức năng
- Lấy giờ, phút và giây hiện tại bằng đối tượng JavaScript `Date`.
- Tách từng chữ số của giờ, phút và giây để hiển thị bằng ảnh LED tương ứng.
- Tự động cập nhật đồng hồ mỗi giây bằng `setInterval()`.
- Hiển thị lời chào theo thời gian:
  - 05:00–11:59: Chào buổi sáng.
  - 12:00–17:59: Chào buổi chiều.
  - 18:00–04:59: Chào buổi tối.
- Làm mờ dấu hai chấm luân phiên để tạo hiệu ứng nhấp nháy.

## Cấu trúc thư mục

```text
ex13/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif
    ├── 01.gif
    ├── 02.gif
    ├── 03.gif
    ├── 04.gif
    ├── 05.gif
    ├── 06.gif
    ├── 07.gif
    ├── 08.gif
    ├── 09.gif
    └── colon.gif
```

## Công nghệ sử dụng
- **HTML5:** tạo cấu trúc đồng hồ, vùng hiển thị chữ số và lời chào.
- **CSS3:** căn giữa bố cục, tạo khung đồng hồ, định dạng chữ và hiệu ứng hiển thị.
- **JavaScript:** lấy thời gian hệ thống, cập nhật ảnh LED và thay đổi lời chào.
- **GIF:** cung cấp hình ảnh cho các chữ số từ 0 đến 9 và dấu hai chấm.

## Cách chạy
1. Mở thư mục `ex13`.
2. Mở tệp `index.html` bằng trình duyệt, hoặc mở thư mục bằng Visual Studio Code và chạy bằng Live Server.
3. Giữ nguyên các thư mục `css`, `js` và `images` để đường dẫn tài nguyên hoạt động chính xác.

## Kiểm tra
- Đồng hồ phải hiển thị đủ 6 chữ số theo dạng HH:MM:SS.
- Các chữ số thay đổi theo thời gian thực, mỗi giây cập nhật một lần.
- Lời chào thay đổi tương ứng với giờ hiện tại của máy tính.
- Các ảnh LED và ảnh dấu hai chấm phải tải được, không xuất hiện biểu tượng ảnh bị lỗi.
  
## Demo giao diện
  ![Demo](preview.png)

## Thông tin tác giả
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122
  
