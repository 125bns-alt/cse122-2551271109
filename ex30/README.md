# Bài 30: Bảng điều khiển quản trị – CSE.TLU Admin

## Giới thiệu
Trang mô phỏng bảng điều khiển quản trị học phần Web. Giao diện gồm thanh điều hướng bên, các thẻ thống kê, thanh tiến độ và danh sách tiến độ theo chương. Bố cục sử dụng Bootstrap 6.0.0-alpha.2 kết hợp CSS riêng.

## Mục tiêu bài học
- Xây dựng bố cục dashboard bằng hệ thống Grid và Flexbox của Bootstrap.
- Tổ chức sidebar và vùng nội dung chính.
- Trình bày số liệu bằng Card.
- Minh họa tỷ lệ bằng Progress.
- Hiển thị trạng thái bằng Badge và tiến độ bằng List Group.
- Điều chỉnh giao diện cho màn hình nhỏ bằng media queries.

## Thành phần giao diện
### 1. Sidebar
- Tiêu đề **CSE.TLU Admin**.
- Menu gồm Tổng quan, Sinh viên, Bài tập và Báo cáo.
- Mục **Tổng quan** được đánh dấu đang chọn.

### 2. Khu vực nội dung
- Tiêu đề **Bảng điều khiển học phần Web**.
- Nút **+ Thêm bài tập**.
- Bốn thẻ thống kê:
  - Sinh viên: 128.
  - Đã nộp: 96.
  - Chưa nộp: 32.
  - Điểm TB: 7.8.
- Mỗi thẻ có thanh Progress minh họa.
- Khối **Tiến độ theo chương** gồm bốn chương, kèm Badge trạng thái.

## Responsive
- Sidebar có chiều rộng 230px trên màn hình lớn.
- Ở màn hình nhỏ, sidebar chuyển lên phía trên và vùng nội dung chiếm toàn bộ chiều rộng.
- Padding, khoảng cách và cỡ chữ được điều chỉnh ở breakpoint điện thoại.
- Có hỗ trợ `prefers-reduced-motion`.
- Khi hệ điều hành bật giao diện tối, CSS điều chỉnh nền trang và sidebar.

## Lưu ý về chức năng
Đây hiện là **dashboard tĩnh dùng dữ liệu minh họa**:
- Các liên kết menu đang dùng `href="#"`, chưa điều hướng sang trang riêng.
- Nút **+ Thêm bài tập** hiện chỉ là nút giao diện, chưa mở form hoặc lưu dữ liệu.
- Các số liệu và thanh tiến độ là giá trị mẫu, chưa kết nối cơ sở dữ liệu hay tự cập nhật.
- Bootstrap Bundle được nạp theo yêu cầu nhưng trang hiện chưa có thành phần tương tác Bootstrap cần JavaScript.

Những giới hạn này được ghi rõ để README phản ánh chính xác trạng thái hiện tại của bài, không coi các chức năng chưa triển khai là đã hoàn thành.

## Công nghệ sử dụng
- HTML5.
- CSS3: Flexbox, media queries, CSS custom properties và chế độ màu theo hệ điều hành.
- Bootstrap 6.0.0-alpha.2 qua jsDelivr CDN.
- Bootstrap Grid, Card, Nav, Progress, Badge và List Group.

## Cấu trúc thư mục
```text
ex30/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Cách chạy
1. Mở thư mục `ex30` trong Visual Studio Code.
2. Mở `index.html` bằng Live Server hoặc trình duyệt.
3. Giữ kết nối Internet để tải Bootstrap từ CDN.

## Checklist kiểm tra
- [x] Sidebar hiển thị đúng và menu Tổng quan được đánh dấu active.
- [x] Bốn thẻ thống kê hiển thị đủ số liệu và thanh tiến độ.
- [x] Khối tiến độ hiển thị đủ bốn chương và trạng thái.
- [x] Trên màn hình nhỏ, sidebar nằm phía trên nội dung và không gây tràn ngang.
- [x] Thử bật chế độ tối của hệ điều hành để kiểm tra màu nền.
- [x] Nút và các liên kết được hiểu là thành phần giao diện mẫu, chưa có xử lý nghiệp vụ.

## Thông tin sinh viên
- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Bài thực hành:** 30
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)

## Demo
![Demo](preview.png)
