# Bài 13 – Đồng hồ điện tử LED 7 đoạn

## Mô tả
Tạo trang `index.html` hiển thị **đồng hồ điện tử thời gian thực** theo định dạng `hh:mm:ss` kèm lời chào theo khung giờ hệ thống.

## Yêu cầu chính
- Khung đồng hồ nền đen (`#000000`)
- Hiển thị 6 chữ số (Giờ – Phút – Giây) bằng các ảnh `00.gif` → `09.gif`
- Dấu hai chấm nhấp nháy bằng `haicham.gif` (hoặc hiệu ứng opacity)
- Lời chào thay đổi theo giờ:
  - 5h – 11h59: **Chào buổi sáng**
  - 12h – 17h59: **Chào buổi chiều**
  - Còn lại: **Chào buổi tối**

## Cấu trúc thư mục
```
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif
    ├── 01.gif
    ├── ...
    ├── 09.gif
    └── haicham.gif
```

## Lưu ý quan trọng
**Bạn cần tự thêm các file ảnh LED vào thư mục `images/`**  
Hiện tại thư mục này còn trống (chỉ có `.gitkeep`).

## Cách chạy
1. Thêm đầy đủ ảnh vào thư mục `images/`
2. Mở `index.html` bằng Live Server hoặc trình duyệt
