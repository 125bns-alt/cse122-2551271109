'use strict';

(function () {
  const KHOA_LUU = 'giao-dien';

  // Cache các phần tử DOM một lần duy nhất
  const bodyEl = document.body;
  const congGatEl = document.querySelector('.cong-gat');
  const trangThaiEl = document.querySelector('.trang-thai');
  const heThongToi = window.matchMedia('(prefers-color-scheme: dark)');

  // localStorage có thể bị chặn (chế độ riêng tư...), nên luôn bọc try/catch
  function docLuaChon() {
    try {
      return localStorage.getItem(KHOA_LUU);
    } catch (e) {
      return null;
    }
  }

  function ghiLuaChon(giaTri) {
    try {
      localStorage.setItem(KHOA_LUU, giaTri);
    } catch (e) {
      /* bỏ qua: vẫn đổi giao diện bình thường, chỉ không nhớ lựa chọn */
    }
  }

  // Áp dụng giao diện: thêm/bỏ class .toi trên <body> và cập nhật trạng thái cho nút gạt
  function apDungGiaoDien(laToi) {
    bodyEl.classList.toggle('toi', laToi);
    congGatEl.setAttribute('aria-checked', String(laToi));
    trangThaiEl.textContent = 'Đây là giao diện ở chế độ ' + (laToi ? 'TỐI' : 'SÁNG') + ' (đang bật).';
  }

  // Khởi tạo: ưu tiên lựa chọn đã lưu, nếu chưa có thì theo hệ điều hành
  const daLuu = docLuaChon();
  apDungGiaoDien(daLuu ? daLuu === 'toi' : heThongToi.matches);

  // Bấm nút gạt: đảo chế độ và lưu lại
  congGatEl.addEventListener('click', () => {
    const laToi = !bodyEl.classList.contains('toi');
    apDungGiaoDien(laToi);
    ghiLuaChon(laToi ? 'toi' : 'sang');
  });

  // Người dùng chưa tự chọn thì đi theo thay đổi của hệ điều hành
  heThongToi.addEventListener('change', (e) => {
    if (!docLuaChon()) apDungGiaoDien(e.matches);
  });
})();
