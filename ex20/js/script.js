'use strict';

(function () {
  // Cache các phần tử DOM một lần duy nhất
  const anhEl = document.querySelector('.anh-hieu-ung');
  const thanhNutEl = document.querySelector('.thanh-nut');
  const trangThaiEl = document.getElementById('trang-thai');
  const cacNut = Array.from(thanhNutEl.querySelectorAll('.nut'));

  // Tôn trọng người dùng muốn giảm chuyển động: tắt hiệu ứng sóng tự chạy
  const hoatHoaSongEl = document.querySelector('#song animate');
  if (hoatHoaSongEl && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hoatHoaSongEl.remove();
  }

  // Chọn một nút: sáng nút đó, bỏ sáng các nút còn lại, đổi hiệu ứng của ảnh
  function chonHieuUng(nutChon) {
    cacNut.forEach((nut) => {
      const dangChon = nut === nutChon;
      nut.classList.toggle('active', dangChon);
      nut.setAttribute('aria-pressed', String(dangChon));
    });

    anhEl.dataset.hieuUng = nutChon.dataset.hieuUng;
    trangThaiEl.textContent = 'Hiệu ứng đang dùng: ' + nutChon.textContent.trim();
  }

  // Một listener cho cả thanh nút (event delegation)
  thanhNutEl.addEventListener('click', (e) => {
    const nut = e.target.closest('.nut');
    if (nut) chonHieuUng(nut);
  });

  // Mặc định: nút Gray (grayscale(1))
  chonHieuUng(cacNut[0]);
})();
