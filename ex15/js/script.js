'use strict';

(function () {
  const TOAN_TU = ['+', '−', '×', '÷'];

  const phepTinhEl = document.querySelector('.phep-tinh');
  const ketQuaEl = document.querySelector('.ket-qua');
  const banPhimEl = document.querySelector('.ban-phim');

  let tokens = [];     // biểu thức đang nhập, mỗi phần tử là một số / toán tử / ngoặc
  let daTinh = false;  // vừa bấm "=" xong
  let ketQua = '';     // kết quả (chuỗi) sau khi bấm "="
  let loi = false;     // biểu thức không hợp lệ

  /* ---------- Hàm phụ ---------- */
  const cuoi = () => tokens[tokens.length - 1];
  const laSo = (t) => typeof t === 'string' && /^[0-9.]+$/.test(t);
  const laToanTu = (t) => TOAN_TU.includes(t);
  const ketThucGiaTri = (t) => laSo(t) || t === ')' || t === '%';

  function demNgoacMo() {
    return tokens.reduce((d, t) => d + (t === '(' ? 1 : t === ')' ? -1 : 0), 0);
  }

  /* ---------- Tính biểu thức an toàn (không dùng eval) ---------- */
  // Văn phạm: bieuThuc = hang (('+'|'−') hang)* ; hang = donNgoi (('×'|'÷') donNgoi)*
  // donNgoi = ('−'|'+') donNgoi | coSo '%'* ; coSo = số | '(' bieuThuc ')'
  function tinhBieuThuc(ds) {
    let i = 0;
    const xem = () => ds[i];
    const lay = () => ds[i++];

    function bieuThuc() {
      let kq = hang();
      while (xem() === '+' || xem() === '−') {
        const op = lay();
        const v = hang();
        kq = op === '+' ? kq + v : kq - v;
      }
      return kq;
    }

    function hang() {
      let kq = donNgoi();
      while (xem() === '×' || xem() === '÷') {
        const op = lay();
        const v = donNgoi();
        if (op === '÷' && v === 0) throw new Error('chia-cho-0');
        kq = op === '×' ? kq * v : kq / v;
      }
      return kq;
    }

    function donNgoi() {
      if (xem() === '−') { lay(); return -donNgoi(); }
      if (xem() === '+') { lay(); return donNgoi(); }
      let v = coSo();
      while (xem() === '%') { lay(); v /= 100; }
      return v;
    }

    function coSo() {
      const t = lay();
      if (t === '(') {
        const v = bieuThuc();
        if (lay() !== ')') throw new Error('thieu-ngoac');
        return v;
      }
      const n = Number(t);
      if (laSo(t) && !Number.isNaN(n)) return n;
      throw new Error('cu-phap');
    }

    const kq = bieuThuc();
    if (i < ds.length || !Number.isFinite(kq)) throw new Error('khong-hop-le');
    return kq;
  }

  // Bỏ toán tử/ngoặc mở thừa ở cuối và tự đóng các ngoặc còn thiếu
  function chuanBiDeTinh() {
    const ds = tokens.slice();
    while (ds.length && (laToanTu(ds[ds.length - 1]) || ds[ds.length - 1] === '(')) ds.pop();
    let thieu = ds.reduce((d, t) => d + (t === '(' ? 1 : t === ')' ? -1 : 0), 0);
    while (thieu-- > 0) ds.push(')');
    return ds;
  }

  const dinhDangSo = (v) => String(Number(v.toPrecision(12)));

  /* ---------- Xử lý từng loại nút ---------- */
  function nhapSo(ch) {
    const t = cuoi();
    if (ch === '.') {
      if (laSo(t)) {
        if (!t.includes('.')) tokens[tokens.length - 1] = t + '.';
      } else {
        if (t === ')' || t === '%') tokens.push('×');
        tokens.push('0.');
      }
      return;
    }
    if (laSo(t)) {
      tokens[tokens.length - 1] = t === '0' ? ch : t + ch;
    } else {
      if (t === ')' || t === '%') tokens.push('×');
      tokens.push(ch);
    }
  }

  function nhapToanTu(op) {
    // Bấm liên tiếp nhiều toán tử thì thay toán tử cũ (trừ dấu âm sau × ÷)
    while (laToanTu(cuoi()) && !(op === '−' && (cuoi() === '×' || cuoi() === '÷'))) tokens.pop();
    const t = cuoi();
    if ((t === undefined || t === '(') && op !== '−') return;
    tokens.push(op);
  }

  function nhapPhanTram() {
    if (ketThucGiaTri(cuoi())) tokens.push('%');
  }

  function nhapMo() {
    if (ketThucGiaTri(cuoi())) tokens.push('×');
    tokens.push('(');
  }

  function nhapDong() {
    if (demNgoacMo() > 0 && ketThucGiaTri(cuoi())) tokens.push(')');
  }

  function nhapNgoac() {
    if (demNgoacMo() > 0 && ketThucGiaTri(cuoi())) nhapDong();
    else nhapMo();
  }

  function xoaMotKy() {
    const t = cuoi();
    if (t === undefined) return;
    if (laSo(t) && t.length > 1) tokens[tokens.length - 1] = t.slice(0, -1);
    else tokens.pop();
  }

  function tinhKetQua() {
    const ds = chuanBiDeTinh();
    if (ds.length === 0) return;
    try {
      ketQua = dinhDangSo(tinhBieuThuc(ds));
      daTinh = true;
    } catch (e) {
      loi = true;
    }
  }

  // Sau khi bấm "=", đổi kết quả thành token để tính tiếp
  function ketQuaThanhToken() {
    if (!/^-?[0-9.]+$/.test(ketQua)) return [];
    return ketQua.startsWith('-') ? ['−', ketQua.slice(1)] : [ketQua];
  }

  /* ---------- Hiển thị ---------- */
  function dinhDangPhepTinh() {
    let s = '';
    tokens.forEach((t, i) => {
      s += laToanTu(t) && ketThucGiaTri(tokens[i - 1]) ? ' ' + t + ' ' : t;
    });
    return daTinh ? s + ' =' : s;
  }

  function capNhat() {
    let kq;
    if (loi) {
      kq = 'Lỗi';
    } else if (daTinh) {
      kq = ketQua.replace('-', '−');
    } else if (tokens.length === 0) {
      kq = '0';
    } else {
      try {
        kq = dinhDangSo(tinhBieuThuc(chuanBiDeTinh())).replace('-', '−');
      } catch (e) {
        kq = '';
      }
    }
    phepTinhEl.textContent = dinhDangPhepTinh();
    phepTinhEl.scrollLeft = phepTinhEl.scrollWidth;
    ketQuaEl.textContent = kq;
    ketQuaEl.classList.toggle('nho', kq.length > 11);
  }

  /* ---------- Điều phối sự kiện ---------- */
  function xuLyPhim(gt) {
    loi = false;

    if (gt === 'xoa') {
      tokens = [];
      daTinh = false;
      ketQua = '';
      capNhat();
      return;
    }

    if (daTinh && gt !== 'bang') {
      if (/^[0-9.]$/.test(gt) || gt === 'ngoac' || gt === 'mo') tokens = [];
      else if (laToanTu(gt) || gt === '%') tokens = ketQuaThanhToken();
      daTinh = false;
    }

    if (/^[0-9.]$/.test(gt)) nhapSo(gt);
    else if (laToanTu(gt)) nhapToanTu(gt);
    else if (gt === '%') nhapPhanTram();
    else if (gt === 'ngoac') nhapNgoac();
    else if (gt === 'mo') nhapMo();
    else if (gt === 'dong') nhapDong();
    else if (gt === 'lui') xoaMotKy();
    else if (gt === 'bang') tinhKetQua();

    capNhat();
  }

  // Hiệu ứng nhấn nút khi dùng bàn phím
  function nhanNutGiaLap(gt) {
    const dich = gt === 'mo' || gt === 'dong' ? 'ngoac' : gt;
    const nut = banPhimEl.querySelector('[data-gia-tri="' + dich + '"]');
    if (!nut) return;
    nut.classList.add('dang-nhan');
    setTimeout(() => nut.classList.remove('dang-nhan'), 120);
  }

  const BANG_PHIM = new Map([
    ['+', '+'], ['-', '−'], ['*', '×'], ['x', '×'], ['X', '×'], ['/', '÷'],
    ['%', '%'], ['(', 'mo'], [')', 'dong'], ['.', '.'], [',', '.'],
    ['Enter', 'bang'], ['=', 'bang'], ['Backspace', 'lui'],
    ['Delete', 'xoa'], ['Escape', 'xoa'], ['c', 'xoa'], ['C', 'xoa']
  ]);

  banPhimEl.addEventListener('click', (e) => {
    const nut = e.target.closest('button[data-gia-tri]');
    if (nut) xuLyPhim(nut.dataset.giaTri);
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const gt = /^[0-9]$/.test(e.key) ? e.key : BANG_PHIM.get(e.key);
    if (!gt) return;
    e.preventDefault(); // tránh Enter kích hoạt nút đang focus và "/" mở tìm nhanh
    nhanNutGiaLap(gt);
    xuLyPhim(gt);
  });

  capNhat();
})();
