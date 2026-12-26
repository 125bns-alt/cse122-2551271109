'use strict';

(function () {
  // Cache các phần tử DOM một lần duy nhất
  const formEl = document.getElementById('frmClb');
  const ketQuaEl = document.getElementById('ketQua');
  const hoTenEl = document.getElementById('hoTen');
  const maSvEl = document.getElementById('maSv');
  const lopEl = document.getElementById('lop');

  // Ô chỉ gồm khoảng trắng vẫn qua được required, nên cần kiểm tra thêm
  function kiemTraKhoangTrang(oNhap) {
    oNhap.setCustomValidity(
      oNhap.value.trim() ? '' : 'Vui lòng nhập nội dung, không chỉ gồm khoảng trắng.'
    );
  }

  [hoTenEl, maSvEl].forEach((oNhap) => {
    oNhap.addEventListener('input', () => kiemTraKhoangTrang(oNhap));
  });

  function anKetQua() {
    ketQuaEl.classList.add('d-none');
    ketQuaEl.textContent = '';
  }

  // Nếu người dùng sửa biểu mẫu sau khi đăng ký, ẩn kết quả cũ để tránh gây nhầm lẫn
  formEl.addEventListener('input', anKetQua);
  formEl.addEventListener('change', anKetQua);

  // Gửi biểu mẫu: chặn tải lại trang, kiểm tra rồi hiện thông báo
  formEl.addEventListener('submit', (e) => {
    e.preventDefault();

    kiemTraKhoangTrang(hoTenEl);
    kiemTraKhoangTrang(maSvEl);

    if (!formEl.checkValidity()) {
      anKetQua();
      formEl.reportValidity();
      return;
    }

    const hoTen = hoTenEl.value.trim();
    const maSv = maSvEl.value.trim();
    const lop = lopEl.value;
    const kyNang = formEl.elements.kn.value;

    // textContent giúp hiển thị an toàn dữ liệu do người dùng nhập
    ketQuaEl.textContent =
      'Đăng ký thành công: ' + hoTen + ' (' + maSv + ' - ' + lop + ') | Kỹ năng: ' + kyNang;
    ketQuaEl.classList.remove('d-none');
  });

  // Nút reset đưa form về mặc định và ẩn thông báo kết quả
  formEl.addEventListener('reset', () => {
    anKetQua();
    hoTenEl.setCustomValidity('');
    maSvEl.setCustomValidity('');
  });
})();
