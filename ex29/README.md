# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Ảnh demo

![Giao diện demo Bài 29](preview.png)

## Mục tiêu bài học

- Sử dụng Bootstrap 6 (6.0.0-alpha.2) để trình bày bảng dữ liệu.
- Kết hợp `table-responsive`, `table-striped`, `table-hover` và `align-middle`.
- Sử dụng `data-bs-theme="dark"` cho phần tiêu đề bảng.
- Hiển thị trạng thái sinh viên bằng các badge theo theme.
- Tạo thanh phân trang và cập nhật trang đang chọn bằng JavaScript module.

## Checklist đối chiếu yêu cầu

- [x] Nạp Bootstrap 6 CSS từ CDN và nạp `css/style.css` sau Bootstrap.
- [x] Nạp Bootstrap Bundle bằng `type="module"`.
- [x] Có tiêu đề **Bảng kết quả học tập** và badge **Học kỳ 2 - 2026**.
- [x] Bảng có đủ 6 cột: #, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái.
- [x] Hiển thị đúng 5 sinh viên, mã sinh viên, lớp, điểm trung bình và trạng thái theo đề.
- [x] Phần `thead` dùng `data-bs-theme="dark"`.
- [x] Bảng dùng `table-responsive table-striped table-hover align-middle`.
- [x] Trạng thái **Đạt** dùng `badge theme-success`; **Thi lại** dùng `badge theme-warning`.
- [x] Có phân trang Trước, 1, 2, 3, Sau; trang 1 được chọn mặc định.
- [x] JavaScript cập nhật lớp `active`, `aria-current` và trạng thái vô hiệu hóa của nút Trước/Sau.
- [x] Có bố cục responsive và gợi ý vuốt ngang bảng trên màn hình nhỏ.

> Ghi chú: Theo đề, phần JavaScript phân trang chỉ cần chuyển trạng thái trang đang chọn; dữ liệu bảng vẫn giữ nguyên 5 sinh viên mẫu.

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── README.md
├── preview.png
└── css/
    └── style.css
```

## Cách chạy

Mở `index.html` bằng Live Server trong VS Code hoặc mở trực tiếp bằng trình duyệt khi có kết nối Internet để tải Bootstrap từ CDN.
