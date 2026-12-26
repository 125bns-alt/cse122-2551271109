# EX28 – Khám phá điểm đến Việt Nam

## Giới thiệu
Trang web giới thiệu ba danh thắng Việt Nam bằng **Bootstrap Carousel** kết hợp **Tabs** để trình bày thông tin giới thiệu, lịch trình và chi phí.

## Chức năng chính
- Carousel gồm ba điểm đến: Vịnh Hạ Long, Hang Sơn Đoòng và Thác Bản Giốc.
- Nút chuyển ảnh trước/sau và các chỉ mục để chọn ảnh.
- Ba tab nội dung: Giới thiệu, Lịch trình và Chi phí.
- Giao diện co giãn theo kích thước màn hình.
- Hỗ trợ điều hướng bàn phím với kiểu focus dễ nhận biết.

## Cấu trúc thư mục
```text
ex28/
├── README.md
├── index.html
├── preview.png
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Tài nguyên hình ảnh
Thư mục `images/` đã có đủ ba ảnh và HTML tham chiếu đúng các đường dẫn:
- `images/1-vinh-ha-long.jpg` – Vịnh Hạ Long.
- `images/2-son-doong.jpg` – Hang Sơn Đoòng.
- `images/3-thac-ban-gioc.jpg` – Thác Bản Giốc.

Ảnh demo giao diện đã được lưu tại `preview.png` ngay trong thư mục `ex28`. Khi thay ảnh địa danh, hãy giữ nguyên tên tệp để không phải sửa đường dẫn trong HTML.

## Công nghệ sử dụng
- HTML5
- CSS3: media queries, CSS variables, focus-visible và hỗ trợ `prefers-reduced-motion`.
- Bootstrap 6.0.0-alpha.2 qua CDN.
- Bootstrap Carousel và Nav Pills / Tab Content.

## Cách chạy
1. Mở thư mục `ex28` trong Visual Studio Code.
2. Chạy `index.html` bằng Live Server.
3. Cần kết nối Internet để tải Bootstrap từ CDN.

## Checklist đối chiếu yêu cầu
Các mục dưới đây đã được đối chiếu với tệp HTML, CSS và cấu trúc thư mục trên GitHub. Những thao tác tương tác vẫn nên được chạy thử trên trình duyệt trước khi nộp.

- [x] Đã có đủ `index.html`, `css/style.css`, thư mục `images/` và ảnh demo `preview.png`.
- [x] Đã có đủ ba ảnh địa danh; tên tệp và đường dẫn trong HTML khớp nhau.
- [x] Bootstrap 6.0.0-alpha.2 được nạp qua CDN.
- [x] Bootstrap JavaScript Bundle được nạp bằng `type="module"`.
- [x] Carousel có ba slide, ảnh, chú thích, nút Trước/Tiếp và ba chỉ mục chọn ảnh.
- [x] Các nút Carousel có nhãn hỗ trợ trình đọc màn hình.
- [x] Có đủ ba tab Giới thiệu, Lịch trình và Chi phí; cấu trúc `tablist`, `tab`, `tabpanel` và liên kết điều khiển đã được khai báo.
- [x] CSS có breakpoint cho màn hình vừa và nhỏ, điều chỉnh chiều cao ảnh và khoảng cách nội dung.
- [x] Có kiểu focus-visible để nhận biết phần tử đang được điều khiển bằng bàn phím.
- [x] Có quy tắc `prefers-reduced-motion` để hạn chế chuyển động.
- [x] README đã nhúng ảnh demo và ghi thông tin tác giả.

**Lưu ý kiểm thử:** Các dấu tích xác nhận thành phần/cấu hình có trong mã nguồn, không thay thế việc mở Live Server để thử chuyển đủ ba ảnh, chuyển từng tab và kiểm tra hiển thị trên điện thoại.

## Ảnh demo giao diện

![Ảnh demo EX28 – Carousel và Tabs](preview.png)

[**Mở ảnh demo kích thước đầy đủ**](preview.png)

## Thông tin sinh viên
- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)
