const dongHoEl = document.getElementById("dong-ho");
const loiChaoEl = document.getElementById("loi-chao");

function anhSo(giaTri) {
  const chuoi = String(giaTri).padStart(2, "0");
  return `images/${chuoi}.gif`;
}

function layLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function tachCapSo(n) {
  const chuc = Math.floor(n / 10);
  const donVi = n % 10;
  return [
    `<img src="images/0${chuc}.gif" alt="${chuc}">`,
    `<img src="images/0${donVi}.gif" alt="${donVi}">`
  ];
}

function capNhat() {
  const hienTai = new Date();
  const gio = hienTai.getHours();
  const phut = hienTai.getMinutes();
  const giay = hienTai.getSeconds();

  const [h1, h2] = tachCapSo(gio);
  const [m1, m2] = tachCapSo(phut);
  const [s1, s2] = tachCapSo(giay);
  const dauHaiCham = `<img src="images/haicham.gif" alt=":" aria-hidden="true">`;

  dongHoEl.innerHTML = [h1, h2, dauHaiCham, m1, m2, dauHaiCham, s1, s2].join("");
  loiChaoEl.textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);