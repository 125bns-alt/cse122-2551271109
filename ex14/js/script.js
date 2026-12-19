'use strict';

// ===== Mảng dữ liệu: mỗi kỳ quan là một đối tượng =====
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

// ===== Tạo HTML của một thẻ từ một đối tượng =====
// viTri bắt đầu từ 0 nên số thứ tự hiển thị là viTri + 1 (1. đến 6.)
function taoTheKyQuan(kyQuan, viTri) {
  return `
    <article class="the">
      <img src="${kyQuan.anh}" alt="${kyQuan.ten}">
      <h2>${viTri + 1}. ${kyQuan.ten}</h2>
      <p>${kyQuan.moTa}</p>
    </article>`;
}

// ===== Kết xuất: duyệt mảng, ghép các thẻ rồi đưa vào lưới =====
const luoiKyQuan = document.querySelector('.luoi-ky-quan');

luoiKyQuan.innerHTML = danhSachKyQuan
  .map(taoTheKyQuan)
  .join('');
