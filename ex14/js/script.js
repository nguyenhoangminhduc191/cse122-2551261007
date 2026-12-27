const KY_QUAN_VIET_NAM = [
  {
    stt: 1,
    ten: "Vịnh Hạ Long",
    anh: "images/1-vinh-ha-long.jpg",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
  },
  {
    stt: 2,
    ten: "Hang Sơn Đoòng",
    anh: "images/2-son-doong.jpg",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
  },
  {
    stt: 3,
    ten: "Thác Bản Giốc",
    anh: "images/3-thac-ban-gioc.jpg",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
  },
  {
    stt: 4,
    ten: "Fansipan",
    anh: "images/4-fansipan.jpg",
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
  },
  {
    stt: 5,
    ten: "Đồng bằng sông Cửu Long",
    anh: "images/5-mekong.jpg",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
  },
  {
    stt: 6,
    ten: "Động Phong Nha",
    anh: "images/6-phong-nha.jpg",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
  }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

function taoTheKyQuan(item) {
  const article = document.createElement("article");
  article.className = "the";

  const img = document.createElement("img");
  img.src = item.anh;
  img.alt = item.ten;
  img.width = 600;
  img.height = 340;

  const noiDung = document.createElement("div");
  noiDung.className = "the-noi-dung";

  const tieuDe = document.createElement("h2");
  tieuDe.textContent = `${item.stt}. ${item.ten}`;

  const moTa = document.createElement("p");
  moTa.textContent = item.moTa;

  noiDung.append(tieuDe, moTa);
  article.append(img, noiDung);
  return article;
}

const fragment = document.createDocumentFragment();
KY_QUAN_VIET_NAM.forEach((item) => {
  fragment.appendChild(taoTheKyQuan(item));
});
luoiKyQuan.appendChild(fragment);