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
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## Tài nguyên hình ảnh cần bổ sung
Hiện tại thư mục `images/` chưa có ảnh thật (chỉ có `.gitkeep`), trong khi trang đang tham chiếu ba đường dẫn:
- `images/1-vinh-ha-long.jpg`
- `images/2-son-doong.jpg`
- `images/3-thac-ban-gioc.jpg`

Hãy tải đúng ba ảnh vào thư mục `images/` và giữ nguyên tên tệp để ảnh hiển thị. Không cần thay đổi đường dẫn trong HTML nếu dùng đúng tên trên.

## Công nghệ sử dụng
- HTML5
- CSS3 (responsive, media queries, CSS variables)
- Bootstrap 6.0.0-alpha.2 qua CDN

## Cách chạy
1. Mở thư mục `ex28` trong Visual Studio Code.
2. Chạy `index.html` bằng Live Server.
3. Cần kết nối Internet để tải Bootstrap từ CDN.

## Kiểm tra sau khi bổ sung ảnh
- [ ] Cả ba ảnh hiển thị, không có biểu tượng ảnh lỗi.
- [ ] Nút Trước/Tiếp và các chỉ mục chuyển đúng ảnh.
- [ ] Ba tab Giới thiệu, Lịch trình, Chi phí chuyển đúng nội dung.
- [ ] Giao diện không tràn ngang trên điện thoại.
- [ ] Có thể dùng phím Tab để tới các nút và tab.

## Thông tin sinh viên
- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)
