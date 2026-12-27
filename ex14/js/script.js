'use strict';

// Xác định thư mục gốc của bài từ chính vị trí script.js.
// Cách này vẫn đúng khi bài được mở trong thư mục con hoặc GitHub Pages.
const scriptDangChay = document.currentScript;
const thuMucBai = scriptDangChay
  ? new URL('../', scriptDangChay.src)
  : new URL('./', window.location.href);


// Danh sách 6 kỳ quan và đường dẫn ảnh tương đối với thư mục ex14.
const danhSachKyQuan = [
  {
    ten: 'Vịnh Hạ Long',
    anh: 'images/1-vinh-ha-long.jpg',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
  },
  {
    ten: 'Hang Sơn Đoòng',
    anh: 'images/2-son-doong.jpg',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
  },
  {
    ten: 'Thác Bản Giốc',
    anh: 'images/3-thac-ban-gioc.jpg',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
  },
  {
    ten: 'Fansipan',
    anh: 'images/4-fansipan.jpg',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
  },
  {
    ten: 'Đồng bằng sông Cửu Long',
    anh: 'images/5-mekong.jpg',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
  },
  {
    ten: 'Động Phong Nha',
    anh: 'images/6-phong-nha.jpg',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
  }
];

// Tạo một thẻ HTML cho mỗi kỳ quan.
function taoTheKyQuan(kyQuan, viTri) {
  const article = document.createElement('article');
  article.className = 'the';

  const img = document.createElement('img');
  img.src = new URL(kyQuan.anh, thuMucBai).href;
  img.alt = kyQuan.ten;
  img.width = 900;
  img.height = 600;
  img.loading = viTri === 0 ? 'eager' : 'lazy';
  img.decoding = 'async';
  if (viTri === 0) {
    img.fetchPriority = 'high';
  }

  // Hiện thông báo nếu đường dẫn ảnh sai hoặc ảnh không tải được.
  img.addEventListener('error', function () {
    this.alt = 'Ảnh chưa tải được: ' + kyQuan.ten;
    this.classList.add('anh-loi');
    console.error('Không tải được ảnh:', this.src);
  });

  const heading = document.createElement('h2');
  heading.textContent = (viTri + 1) + '. ' + kyQuan.ten;

  const description = document.createElement('p');
  description.textContent = kyQuan.moTa;

  article.append(img, heading, description);
  return article;
}

// Kết xuất danh sách sau khi DOM đã sẵn sàng.
function hienThiKyQuan() {
  const luoiKyQuan = document.querySelector('.luoi-ky-quan');

  if (!luoiKyQuan) {
    console.error('Không tìm thấy phần tử .luoi-ky-quan trong index.html');
    return;
  }

  luoiKyQuan.replaceChildren(
    ...danhSachKyQuan.map(taoTheKyQuan)
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hienThiKyQuan);
} else {
  hienThiKyQuan();
}
