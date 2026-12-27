const formLich = document.getElementById("form-lich");
const ngayInput = document.getElementById("ngay-input");
const thangInput = document.getElementById("thang-input");
const namInput = document.getElementById("nam-input");

const namEl = document.getElementById("nam-hien-thi");
const thangEl = document.getElementById("thang-hien-thi");
const ngayEl = document.getElementById("ngay-hien-thi");
const thuEl = document.getElementById("thu-hien-thi");
const loiChaoEl = document.getElementById("loi-chao");
const thongBaoEl = document.getElementById("thong-bao");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function layLoiChaoTheoGio() {
  const gio = new Date().getHours();
  if (gio < 12) return "Chào buổi sáng!";
  if (gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

function vietHoaChuCaiDau(chuoi) {
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

function capNhatLich(day, month, year) {
  const dateObj = new Date(year, month - 1, day);
  const hopLe =
    dateObj.getFullYear() === year &&
    dateObj.getMonth() === month - 1 &&
    dateObj.getDate() === day;

  if (!hopLe) {
    thongBaoEl.textContent = "Ngày/Tháng/Năm không hợp lệ.";
    return;
  }

  thongBaoEl.textContent = "";
  namEl.textContent = String(year);
  thangEl.textContent = `Tháng ${month}`;
  ngayEl.textContent = String(day);
  thuEl.textContent = vietHoaChuCaiDau(weekdayFormatter.format(dateObj));
}

loiChaoEl.textContent = layLoiChaoTheoGio();
capNhatLich(
  Number(ngayInput.value),
  Number(thangInput.value),
  Number(namInput.value)
);

formLich.addEventListener("submit", (event) => {
  event.preventDefault();

  const day = Number.parseInt(ngayInput.value, 10);
  const month = Number.parseInt(thangInput.value, 10);
  const year = Number.parseInt(namInput.value, 10);

  if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
    thongBaoEl.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng, Năm.";
    return;
  }

  capNhatLich(day, month, year);
});