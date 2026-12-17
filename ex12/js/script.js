'use strict';

// ===== Lấy các phần tử trên trang =====
const formLich = document.getElementById('form-lich');
const oNgay    = document.getElementById('o-ngay');
const oThang   = document.getElementById('o-thang');
const oNam     = document.getElementById('o-nam');
const loiChao  = document.getElementById('loi-chao');
const thongBao = document.getElementById('thong-bao');

const elNam   = document.querySelector('#ket-qua .nam');
const elThang = document.querySelector('#ket-qua .thang');
const elNgay  = document.querySelector('#ket-qua .ngay');
const elThu   = document.querySelector('#ket-qua .thu');

// Bộ định dạng bản địa: trả về tên thứ bằng tiếng Việt (Thứ Hai ... Chủ Nhật)
const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

// ===== Lời chào theo giờ thực tế của máy tính =====
function capNhatLoiChao() {
  const gio = new Date().getHours();   // số nguyên từ 0 đến 23

  if (gio < 12) {
    loiChao.textContent = 'Chào buổi sáng!';    // trước 12h
  } else if (gio < 18) {
    loiChao.textContent = 'Chào buổi chiều!';   // 12h – 17h
  } else {
    loiChao.textContent = 'Chào buổi tối!';     // từ 18h trở đi
  }
}

// ===== Hiển thị tờ lịch; trả về false nếu ngày không tồn tại =====
function hienThiLich(ngay, thang, nam) {
  // monthIndex của Date tính từ 0 (tháng 1 = 0) nên phải trừ 1
  const ngayDat = new Date(nam, thang - 1, ngay);

  // Date tự "tràn" ngày (31/02 thành 03/03), nên so sánh ngược lại để biết ngày có thật không.
  // Giới hạn năm từ 1000 để tránh việc Date coi năm 0–99 là 1900–1999.
  const hopLe =
    nam >= 1000 && nam <= 9999 &&
    ngayDat.getFullYear() === nam &&
    ngayDat.getMonth() === thang - 1 &&
    ngayDat.getDate() === ngay;

  if (!hopLe) {
    return false;
  }

  elNam.textContent   = nam;
  elThang.textContent = 'Tháng ' + thang;
  elNgay.textContent  = ngay;
  elThu.textContent   = dinhDangThu.format(ngayDat);
  return true;
}

// ===== Đọc 3 ô nhập rồi cập nhật tờ lịch =====
function traCuu() {
  const ngay  = Number(oNgay.value);
  const thang = Number(oThang.value);
  const nam   = Number(oNam.value);

  if (hienThiLich(ngay, thang, nam)) {
    thongBao.textContent = '';
  } else {
    thongBao.textContent =
      'Ngày ' + ngay + '/' + thang + '/' + nam + ' không tồn tại. Hãy kiểm tra lại ngày, tháng, năm.';
  }
}

// ===== Xử lý sự kiện submit: cập nhật ngay, không tải lại trang =====
formLich.addEventListener('submit', function (event) {
  event.preventDefault();   // chặn hành vi tải lại trang mặc định của biểu mẫu
  traCuu();
  capNhatLoiChao();
});

// ===== Chạy lần đầu khi mở trang =====
capNhatLoiChao();
traCuu();
