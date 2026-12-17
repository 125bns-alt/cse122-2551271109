# Ex11 – Thư viện ảnh danh thắng Việt Nam

## 1. Giới thiệu
Bài thực hành xây dựng một thư viện ảnh giới thiệu 6 danh thắng tiêu biểu của Việt Nam.
Giao diện sử dụng nền xanh đậm, tiêu đề căn giữa và bố cục ảnh dạng lưới 3 cột trên màn hình lớn.
Mỗi ảnh được đặt trong thẻ `figure` và có chú thích bằng thẻ `figcaption`.

## 2. Nội dung trang
- Hình 1: Vịnh Hạ Long.
- Hình 2: Hang Sơn Đoòng.
- Hình 3: Thác Bản Giốc.
- Hình 4: Fansipan.
- Hình 5: Đồng bằng sông Cửu Long.
- Hình 6: Động Phong Nha.

## 3. Cấu trúc thư mục
```text
ex11/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## 4. Công nghệ và kỹ thuật sử dụng
- HTML5 với cấu trúc tài liệu và ngôn ngữ tiếng Việt.
- Thẻ `main`, `header` và `section` để tổ chức nội dung ngữ nghĩa.
- Thẻ `figure` và `figcaption` để nhóm ảnh với chú thích tương ứng.
- Thuộc tính `alt` mô tả nội dung ảnh cho công nghệ hỗ trợ.
- Thuộc tính `width` và `height` giúp trình duyệt dự trữ không gian ảnh.
- `loading="lazy"` và `decoding="async"` hỗ trợ tải ảnh hiệu quả.
- CSS Grid tạo bố cục 3 cột, tự điều chỉnh còn 2 cột và 1 cột.
- CSS Variables trong `:root` giúp quản lý màu sắc và khoảng cách.
- `object-fit: cover` giữ ảnh đồng đều mà không làm méo ảnh.
- Media Queries hỗ trợ hiển thị trên máy tính bảng và điện thoại.
- Hiệu ứng hover nhẹ giúp thẻ ảnh có phản hồi trực quan.
- `prefers-reduced-motion` hạn chế chuyển động khi người dùng yêu cầu.

## 5. Cách chạy bài
1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex11` bằng Visual Studio Code.
3. Mở tệp `index.html` bằng trình duyệt.
4. Có thể cài tiện ích Live Server trong VS Code để chạy trang.
5. Giữ nguyên thư mục `css` và `images` để các đường dẫn hoạt động chính xác.

## 6. Lưu ý
- Tệp CSS được liên kết bằng đường dẫn tương đối `css/style.css`.
- Tất cả sáu ảnh trong thư mục `images` đều sử dụng định dạng JPG.
- Tên tệp và phần mở rộng trong HTML phải khớp chính xác với tên tệp thực tế.
- Trang chỉ trình bày thư viện ảnh tĩnh, không yêu cầu máy chủ hay cơ sở dữ liệu.

## 7.Kết quả:
- ![Demo](preview.png)

## 8. Thông tin tác giả
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122
