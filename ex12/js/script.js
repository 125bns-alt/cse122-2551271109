'use strict';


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


const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });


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


function hienThiLich(ngay, thang, nam) {
  // monthIndex của Date tính từ 0 (tháng 1 = 0) nên phải trừ 1
  const ngayDat = new Date(nam, thang - 1, ngay);

 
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


formLich.addEventListener('submit', function (event) {
  event.preventDefault();   // chặn hành vi tải lại trang mặc định của biểu mẫu
  traCuu();
  capNhatLoiChao();
});

capNhatLoiChao();
traCuu();
