# EX21 – Hệ thống bài tập Lập trình Web

## 1. Giới thiệu
Bài thực hành xây dựng trang giới thiệu hệ thống bài tập Lập trình Web với bố cục gồm 4 vùng: banner, menu điều hướng, nội dung chính và khu vực quảng cáo. Bố cục được tổ chức bằng CSS Grid Areas.

## 2. Cấu trúc thư mục
```text
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## 3. Công nghệ sử dụng
- **HTML5:** sử dụng các phần tử ngữ nghĩa `header`, `nav`, `main`, `article`, `aside`, `footer`.
- **CSS3 Grid Areas:** chia trang thành 4 vùng rõ ràng.
- **Flexbox:** sắp xếp logo, menu và các liên kết bài tập.
- **CSS Variables:** quản lý màu sắc, kích thước cột và khoảng cách dùng chung.
- **Responsive:** chuyển bố cục thành một cột trên màn hình nhỏ.
- **Dark Mode:** tự động thay đổi bảng màu theo thiết lập giao diện của hệ điều hành.
- **Accessibility:** có liên kết bỏ qua menu, nhãn cho vùng điều hướng và trạng thái focus nhìn thấy được.

## 4. Cách chạy bài

### Cách 1: Mở trực tiếp
1. Tải hoặc clone repository về máy.
2. Mở thư mục `ex21`.
3. Mở tệp `index.html` bằng Chrome, Edge, Firefox hoặc trình duyệt hiện đại khác.

### Cách 2: Dùng Visual Studio Code và Live Server
1. Mở thư mục `ex21` trong Visual Studio Code.
2. Cài tiện ích **Live Server** nếu máy chưa có.
3. Nhấp chuột phải vào `index.html`, chọn **Open with Live Server**.

### Cách 3: Dùng Python
Mở Terminal tại thư mục `ex21` và chạy:

```bash
python -m http.server 8000
```

Truy cập `http://localhost:8000` trên trình duyệt. Nhấn `Ctrl + C` để dừng máy chủ.

## 5. Ghi chú kỹ thuật
- Giữ nguyên tên và vị trí các ảnh trong thư mục `images/`; tên tệp có phân biệt chữ hoa và chữ thường.
- Ảnh logo có kích thước khai báo trong HTML và được ưu tiên tải vì nằm ở banner đầu trang.
- Ảnh quảng cáo có `loading="lazy"` để trì hoãn tải đến khi cần, đồng thời giữ thuộc tính `width` và `height` nhằm hạn chế xê dịch bố cục.
- Các cột Grid dùng `minmax(0, 1fr)` để nội dung chính có thể co lại trên các màn hình hẹp.
- Trang chỉ sử dụng HTML và CSS, không cần JavaScript, package.json hoặc lệnh build.

## 6. Checklist trước khi nộp
- [ ] Mở được `index.html` và tải đúng `css/style.css`.
- [ ] Logo, ảnh nền banner và hai ảnh quảng cáo hiển thị đầy đủ.
- [ ] Bố cục có đủ 4 vùng: banner, menu, nội dung chính và quảng cáo.
- [ ] Kiểm tra giao diện ở màn hình máy tính, máy tính bảng và điện thoại.
- [ ] Thử Dark Mode và điều hướng bằng phím Tab.

## 7. Thông tin sinh viên
- Họ và tên: Lê Châu An
- Mã sinh viên: 2551271109
- Môn học: CSE122 – Lập trình Web

## 8.Demo
![Demo](preview.png)
