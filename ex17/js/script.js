'use strict';

(function () {
  const formEl = document.querySelector('.the-dk');
  const tbChungEl = formEl.querySelector('.tb-chung');

  // Email chuẩn: có @, tên miền gồm các nhãn cách nhau bởi dấu chấm, đuôi >= 2 chữ cái
  const REGEX_EMAIL = /^[^\s@]+@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

  /* ---------- Các hàm kiểm tra: trả về '' nếu hợp lệ, ngược lại trả về lý do lỗi ---------- */
  function kiemTraHoTen(giaTri) {
    const ten = giaTri.trim();
    if (!ten) return 'Họ và tên không được để trống';
    if (ten.length < 2) return 'Họ và tên phải có ít nhất 2 ký tự';
    return '';
  }

  function kiemTraEmail(giaTri) {
    const email = giaTri.trim();
    if (!email) return 'Email không được để trống';
    if (!email.includes('@')) return 'Email không hợp lệ (thiếu @)';
    if (/\s/.test(email) || email.split('@').length > 2) return 'Email không hợp lệ (sai định dạng)';
    const [phanTen, tenMien] = email.split('@');
    if (!phanTen) return 'Email không hợp lệ (thiếu phần tên trước @)';
    if (!tenMien) return 'Email không hợp lệ (thiếu tên miền)';
    if (!REGEX_EMAIL.test(email)) return 'Email không hợp lệ (tên miền chưa đúng, ví dụ tlu.edu.vn)';
    return '';
  }

  function kiemTraMatKhau(giaTri) {
    if (!giaTri) return 'Mật khẩu không được để trống';
    if (giaTri.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự';
    return '';
  }

  function kiemTraXacNhan(giaTri) {
    if (!giaTri) return 'Vui lòng nhập lại mật khẩu';
    if (giaTri !== truong.matKhau.input.value) return 'Mật khẩu xác nhận không khớp';
    return '';
  }

  const truong = {
    hoTen: { input: document.getElementById('ho-ten'), tb: document.getElementById('tb-ho-ten'), kiemTra: kiemTraHoTen },
    email: { input: document.getElementById('email'), tb: document.getElementById('tb-email'), kiemTra: kiemTraEmail },
    matKhau: { input: document.getElementById('mat-khau'), tb: document.getElementById('tb-mat-khau'), kiemTra: kiemTraMatKhau },
    xacNhan: { input: document.getElementById('xac-nhan'), tb: document.getElementById('tb-xac-nhan'), kiemTra: kiemTraXacNhan }
  };

  /* ---------- Hiển thị phản hồi trực quan ---------- */
  function taoThongBao(phanTu, hopLe, noiDung) {
    const bieuTuong = document.createElement('span');
    bieuTuong.setAttribute('aria-hidden', 'true');
    bieuTuong.textContent = hopLe ? '✓' : '✗';
    phanTu.replaceChildren(bieuTuong, document.createTextNode(' ' + noiDung));
  }

  // Kiểm tra một trường, cập nhật viền, nền, thông báo và aria-invalid
  function kiemTraTruong(f) {
    const lyDo = f.kiemTra(f.input.value);
    const hopLe = lyDo === '';
    f.input.classList.toggle('loi', !hopLe);
    f.input.classList.toggle('ok', hopLe);
    f.input.setAttribute('aria-invalid', String(!hopLe));
    f.tb.className = 'tb ' + (hopLe ? 'ok' : 'loi');
    taoThongBao(f.tb, hopLe, hopLe ? 'Hợp lệ' : lyDo);
    return hopLe;
  }

  function daKiemTra(f) {
    return f.input.classList.contains('ok') || f.input.classList.contains('loi');
  }

  function hienThongBaoChung(hopLe, noiDung) {
    tbChungEl.className = 'tb-chung tb ' + (hopLe ? 'ok' : 'loi');
    taoThongBao(tbChungEl, hopLe, noiDung);
  }

  function xoaThongBaoChung() {
    tbChungEl.className = 'tb-chung';
    tbChungEl.textContent = '';
  }

  /* ---------- Kiểm tra khi người dùng gõ (input event) ---------- */
  Object.values(truong).forEach((f) => {
    f.input.addEventListener('input', () => {
      kiemTraTruong(f);
      // Sửa mật khẩu thì kiểm tra lại ô xác nhận nếu ô đó đã được kiểm tra
      if (f === truong.matKhau && daKiemTra(truong.xacNhan)) kiemTraTruong(truong.xacNhan);
      xoaThongBaoChung();
    });
  });

  /* ---------- Kiểm tra khi bấm nút Đăng ký ---------- */
  formEl.addEventListener('submit', (e) => {
    e.preventDefault();

    let soLoi = 0;
    let truongLoiDau = null;
    Object.values(truong).forEach((f) => {
      if (!kiemTraTruong(f)) {
        soLoi++;
        if (!truongLoiDau) truongLoiDau = f;
      }
    });

    if (soLoi > 0) {
      hienThongBaoChung(false, 'Có ' + soLoi + ' trường chưa hợp lệ, vui lòng kiểm tra lại');
      truongLoiDau.input.focus();
      return;
    }

    hienThongBaoChung(true, 'Đăng ký thành công! Chào mừng ' + truong.hoTen.input.value.trim());
  });
})();
