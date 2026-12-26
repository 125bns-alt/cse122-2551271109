# EX27 – Danh lam thắng cảnh

## Giới thiệu
Trang giới thiệu ba địa danh Việt Nam, kết hợp ba thành phần tương tác theo yêu cầu bài tập:
- **Card:** hiển thị hình ảnh, tên và mô tả địa danh.
- **Dialog:** mở hộp thoại chi tiết theo địa danh được chọn.
- **Accordion:** hai mục hỏi đáp dùng phần tử HTML `<details>` và thuộc tính `name="ac"`.

## Nội dung
1. Hang Sơn Đoòng – lịch trình thám hiểm và giá tour tham khảo.
2. Đồng bằng sông Cửu Long – chợ nổi, miệt vườn và lịch trình tham khảo.
3. Động Phong Nha – thông tin tham quan và giá vé tham khảo.
4. Kinh nghiệm du lịch và chi phí dự kiến.

## Cấu trúc thư mục
```text
ex27/
├── README.md
├── index.html
├── preview.png
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Công nghệ sử dụng
- HTML5, CSS3 và Bootstrap 6.0.0-alpha.2 qua CDN.
- Bootstrap Card, Dialog và các tiện ích bố cục.
- HTML `<dialog>` và `<details>` theo đặc tả bài.
- JavaScript dạng module để cập nhật tiêu đề và nội dung Dialog theo nút được chọn.

## Cách chạy
1. Mở thư mục `ex27` trong Visual Studio Code.
2. Chạy `index.html` bằng Live Server.
3. Cần kết nối Internet để tải Bootstrap từ CDN.

## Checklist kiểm tra
- [ ] Ba thẻ địa danh hiển thị đúng ảnh, tiêu đề và mô tả.
- [ ] Bố cục hiển thị 1 cột trên điện thoại, 2 cột từ breakpoint `sm`, 3 cột từ breakpoint `lg`.
- [ ] Cả ba nút **Chi tiết** mở cùng Dialog nhưng nội dung thay đổi theo địa danh được chọn.
- [ ] Nút X, nút Đóng và phím Esc đóng Dialog.
- [ ] Mục Kinh nghiệm du lịch mở mặc định.
- [ ] Mục Chi phí dự kiến đóng mặc định; mở mục này thì mục kia tự đóng.
- [ ] Có thể dùng bàn phím để di chuyển và nhận biết phần tử đang được focus.

## Thông tin sinh viên
- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)
