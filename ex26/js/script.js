'use strict';

(function () {
  // Cache các phần tử DOM một lần duy nhất
  const formEl = document.getElementById('frmClb');
  const ketQuaEl = document.getElementById('ketQua');
  const hoTenEl = document.getElementById('hoTen');
  const maSvEl = document.getElementById('maSv');
  const lopEl = document.getElementById('lop');

  // Ô chỉ gồm khoảng trắng vẫn qua được "required" của trình duyệt, nên kiểm tra thêm
  function kiemTraKhoangTrang(oNhap) {
    oNhap.setCustomValidity(oNhap.value.trim() ? '' : 'Vui lòng nhập nội dung, không chỉ gồm khoảng trắng');
  }

  [hoTenEl, maSvEl].forEach((oNhap) => {
    oNhap.addEventListener('input', () => kiemTraKhoangTrang(oNhap));
  });

  function anKetQua() {
    ketQuaEl.classList.add('d-none');
    ketQuaEl.textContent = '';
  }

  // Gửi biểu mẫu: chặn tải lại trang, kiểm tra rồi hiện thông báo
  formEl.addEventListener('submit', (e) => {
    e.preventDefault();

    kiemTraKhoangTrang(hoTenEl);
    kiemTraKhoangTrang(maSvEl);

    if (!formEl.checkValidity()) {
      anKetQua();
      formEl.reportValidity(); // hiện lỗi và đưa con trỏ về ô chưa hợp lệ đầu tiên
      return;
    }

    const hoTen = hoTenEl.value.trim();
    const maSv = maSvEl.value.trim();
    const lop = lopEl.value;
    const kyNang = formEl.elements.kn.value;

    // textContent: an toàn, không chèn HTML từ dữ liệu người dùng nhập
    ketQuaEl.textContent =
      'Đăng ký thành công: ' + hoTen + ' (' + maSv + ' - ' + lop + ') | Kỹ năng: ' + kyNang;
    ketQuaEl.classList.remove('d-none');
  });

  // Bấm "Nhập lại": ẩn hộp thông báo
  formEl.addEventListener('reset', () => {
    anKetQua();
    hoTenEl.setCustomValidity('');
    maSvEl.setCustomValidity('');
  });
})();
