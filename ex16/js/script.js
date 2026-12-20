'use strict';

(function () {
  const formEl = document.querySelector('.thanh-nhap');
  const oNhapEl = formEl.querySelector('input');
  const danhSachEl = document.querySelector('.danh-sach');
  const trongEl = document.querySelector('.trong');
  const chanTrangEl = document.querySelector('.chan-trang');

  // Mảng trạng thái: nguồn dữ liệu duy nhất của ứng dụng
  let danhSach = [
    { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
    { id: 3, ten: 'Quay video OBS nộp bài', done: false }
  ];
  let idTiepTheo = 4;

  /* ---------- Tạo phần tử DOM cho một công việc ---------- */
  function taoMuc(viec) {
    const li = document.createElement('li');
    li.dataset.id = viec.id;

    const oKiem = document.createElement('button');
    oKiem.type = 'button';
    oKiem.className = 'o-kiem';
    oKiem.setAttribute('role', 'checkbox');
    oKiem.setAttribute('aria-label', 'Hoàn thành: ' + viec.ten);

    const tenViec = document.createElement('span');
    tenViec.className = 'ten-viec';
    tenViec.textContent = viec.ten; // textContent: an toàn, không chèn HTML

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';
    nutXoa.setAttribute('aria-label', 'Xoá việc: ' + viec.ten);

    li.append(oKiem, tenViec, nutXoa);
    veTrangThai(li, viec.done);
    return li;
  }

  function veTrangThai(li, done) {
    li.classList.toggle('done', done);
    li.querySelector('.o-kiem').setAttribute('aria-checked', String(done));
  }

  /* ---------- Cập nhật chân danh sách ---------- */
  function capNhatChanTrang() {
    const conLai = danhSach.filter((v) => !v.done).length;
    chanTrangEl.textContent = 'Còn ' + conLai + ' việc chưa hoàn thành';
    trongEl.hidden = danhSach.length > 0;
  }

  /* ---------- Thêm / đổi trạng thái / xoá ---------- */
  function themViec(ten) {
    const viec = { id: idTiepTheo++, ten: ten, done: false };
    danhSach.push(viec);
    danhSachEl.appendChild(taoMuc(viec));
    capNhatChanTrang();
  }

  function doiTrangThai(id, li) {
    const viec = danhSach.find((v) => v.id === id);
    if (!viec) return;
    viec.done = !viec.done;
    veTrangThai(li, viec.done);
    capNhatChanTrang();
  }

  function xoaViec(id, li) {
    const ke = li.nextElementSibling || li.previousElementSibling;
    danhSach = danhSach.filter((v) => v.id !== id);
    li.remove();
    capNhatChanTrang();
    // Giữ vị trí focus cho người dùng bàn phím
    const dich = ke && ke.querySelector('.o-kiem');
    (dich || oNhapEl).focus();
  }

  /* ---------- Sự kiện ---------- */
  // Form lo cả nút "Thêm" lẫn phím Enter
  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const ten = oNhapEl.value.trim();
    if (ten) {
      themViec(ten);
      oNhapEl.value = '';
    }
    oNhapEl.focus();
  });

  // Một listener cho cả danh sách (event delegation)
  danhSachEl.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    const id = Number(li.dataset.id);
    if (e.target.closest('.nut-xoa')) xoaViec(id, li);
    else doiTrangThai(id, li);
  });

  /* ---------- Khởi tạo ---------- */
  danhSach.forEach((viec) => danhSachEl.appendChild(taoMuc(viec)));
  capNhatChanTrang();
})();
