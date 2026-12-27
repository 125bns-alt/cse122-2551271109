# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu
Trang giới thiệu sáu kỳ quan và danh thắng thiên nhiên Việt Nam. Nội dung các thẻ được tạo tự động từ một mảng dữ liệu đối tượng JavaScript, kết hợp CSS Grid để trình bày thành lưới 3 cột trên màn hình lớn.

![Ảnh xem trước bài 14](preview.png)

## Mục tiêu bài học
- Lưu dữ liệu các địa danh trong mảng đối tượng JavaScript.
- Dùng JavaScript tạo các phần tử HTML và đưa nội dung vào DOM.
- Tổ chức giao diện bằng CSS Grid và Media Queries.
- Quản lý tài nguyên hình ảnh bằng đường dẫn tương đối.

## Sáu địa danh
1. **Vịnh Hạ Long:** Gần 2.000 đảo đá vôi, thuộc Quảng Ninh.
2. **Hang Sơn Đoòng:** Hang động tự nhiên lớn, thuộc Quảng Bình.
3. **Thác Bản Giốc:** Thác nước ở Cao Bằng.
4. **Fansipan:** “Mái nhà Đông Dương”, cao 3.147 m.
5. **Đồng bằng sông Cửu Long:** Vùng sông nước và miệt vườn miền Nam.
6. **Động Phong Nha:** Hệ thống hang động kỳ vĩ.

## Đặc tả giao diện
- Header nền xanh lá đậm `#2E7D32`, tiêu đề vàng `#FFEB3B`, căn giữa.
- Đoạn dẫn nhập màu xanh đậm, in nghiêng và có đường kẻ dưới.
- Lưới 3 cột trên màn hình lớn, 2 cột khi chiều rộng dưới 760px và 1 cột khi dưới 480px.
- Ảnh mỗi thẻ cao 150px, dùng `object-fit: cover` và viền đáy xanh lá 3px.
- Chân trang nền `#2E7D32` ghi thông tin sinh viên, môn học và năm thực hiện.
- Tiêu đề từng thẻ được đánh số từ 1 đến 6, kèm mô tả.

## Cách hoạt động của JavaScript
- Dữ liệu được lưu trong mảng `danhSachKyQuan` tại `js/script.js`.
- Sáu thẻ cũng được viết sẵn trong `index.html` để vẫn hiển thị khi JavaScript không chạy.
- Hàm `taoTheKyQuan()` tạo từng thẻ `article`, ảnh, tiêu đề và mô tả.
- Hàm `hienThiKyQuan()` kết xuất sáu thẻ vào phần tử `.luoi-ky-quan`.
- Đường dẫn ảnh được tính tương đối từ `index.html`.
- Ảnh đầu tiên được ưu tiên tải; các ảnh còn lại tải trễ. Nếu ảnh lỗi, trang ghi thông tin lỗi trong Console và giữ vùng ảnh để dễ nhận biết.

## Cấu trúc thư mục
```text
ex14/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── preview.png
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cài đặt
Không cần cài thư viện. Cần có Git và Python 3.

```bash
git clone https://github.com/125bns-alt/cse122-2551271109.git
cd cse122-2551271109/ex14
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`.

## Cách chạy
1. Mở thư mục `ex14` trong Visual Studio Code.
2. Mở `index.html` bằng Live Server.
3. Không đổi tên hoặc di chuyển các tệp trong `images/`, `css/` và `js/` nếu chưa cập nhật đường dẫn tương ứng.

## Checklist kiểm tra
- [x] Header có nền xanh lá đậm và tiêu đề vàng căn giữa.
- [x] Đoạn dẫn nhập màu xanh đậm, in nghiêng và có đường kẻ dưới.
- [x] Có đủ sáu thẻ, đúng thứ tự, tiêu đề và mô tả theo đề.
- [x] Ảnh có chiều cao 150px, cắt ảnh bằng `object-fit: cover` và viền đáy xanh lá 3px.
- [x] Bố cục 3 cột, 2 cột và 1 cột theo các breakpoint đã đặt.
- [x] Nội dung thẻ được tạo từ mảng dữ liệu JavaScript.
- [x] Đường dẫn ảnh được phân giải theo thư mục bài EX14.

## Thông tin sinh viên
- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Bài thực hành:** 14
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)
