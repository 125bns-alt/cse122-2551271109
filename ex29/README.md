# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Ảnh demo
![Giao diện demo Bài 29](preview.png)

## Giới thiệu
Trang hiển thị bảng kết quả học tập của 5 sinh viên, kèm trạng thái đạt / thi lại và thanh phân trang minh họa. Giao diện được xây dựng bằng Bootstrap 6.0.0-alpha.2, kết hợp CSS riêng và JavaScript module.

## Mục tiêu bài học
- Trình bày dữ liệu dạng bảng bằng Bootstrap.
- Kết hợp `table-responsive`, `table-striped`, `table-hover` và `align-middle`.
- Dùng `data-bs-theme="dark"` cho phần tiêu đề bảng.
- Hiển thị trạng thái bằng badge theo theme.
- Xử lý trạng thái trang đang chọn bằng JavaScript.

## Thành phần chính
- Tiêu đề **Bảng kết quả học tập** và badge **Học kỳ 2 - 2026**.
- Bảng có 6 cột: STT, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái.
- Năm dòng dữ liệu sinh viên mẫu.
- Badge **Đạt** và **Thi lại**.
- Thanh phân trang gồm **Trước**, **1**, **2**, **3**, **Sau**.
- Thông báo trạng thái trang bằng vùng `role="status"`.

## Chức năng phân trang
JavaScript theo dõi trang hiện tại và cập nhật:
- Lớp `active` trên số trang đang chọn.
- Thuộc tính `aria-current="page"`.
- Trạng thái vô hiệu hóa của nút **Trước** ở trang đầu và **Sau** ở trang cuối.
- Thông báo trang hiện tại cho công nghệ hỗ trợ.

**Lưu ý theo cách triển khai hiện tại:** phân trang chỉ thay đổi trạng thái đang chọn trên thanh điều hướng; 5 dòng dữ liệu trong bảng không thay đổi theo trang. Đây là hành vi đã được ghi chú trong đề/phiên bản bài hiện tại, không phải phân trang dữ liệu thực tế.

## Responsive và khả năng truy cập
- Bảng nằm trong `table-responsive`, có thể cuộn ngang trên màn hình nhỏ.
- Có hướng dẫn vuốt ngang bảng trên điện thoại.
- Vùng bảng có thể nhận focus bằng bàn phím.
- Các tiêu đề cột dùng `scope`; thanh phân trang có nhãn điều hướng.
- CSS hỗ trợ `prefers-reduced-motion`.

## Công nghệ sử dụng
- HTML5, CSS3.
- Bootstrap 6.0.0-alpha.2 qua jsDelivr CDN.
- JavaScript dạng module viết trực tiếp trong `index.html`.

## Cấu trúc thư mục
```text
ex29/
├── README.md
├── index.html
├── preview.png
└── css/
    └── style.css
```

## Cách chạy
1. Mở thư mục `ex29` trong Visual Studio Code.
2. Mở `index.html` bằng Live Server hoặc trình duyệt.
3. Giữ kết nối Internet để tải Bootstrap từ CDN.

## Checklist kiểm tra
- [ ] Tiêu đề và badge học kỳ hiển thị đúng.
- [ ] Bảng có đủ 6 cột và 5 sinh viên.
- [ ] Màu trạng thái **Đạt** / **Thi lại** hiển thị đúng.
- [ ] Bảng cuộn ngang được trên màn hình hẹp.
- [ ] Bấm các số trang để thấy trạng thái `active` thay đổi.
- [ ] **Trước** bị khóa ở trang 1; **Sau** bị khóa ở trang 3.
- [ ] Dùng bàn phím có thể focus vùng bảng và các liên kết phân trang.

## Thông tin sinh viên
- **Họ và tên:** Lê Châu An
- **Mã sinh viên:** 2551271109
- **Môn học:** CSE122 – Lập trình Web
- **Bài thực hành:** 29
- **Repository:** [cse122-2551271109](https://github.com/125bns-alt/cse122-2551271109)
