const form = document.getElementById("form-dang-ky");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan-mat-khau");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const thongBaoTong = document.getElementById("thong-bao-tong");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(inputEl, tbEl, hopLe, thongDiep) {
  inputEl.classList.remove("ok", "loi");
  tbEl.classList.remove("ok", "loi");

  if (hopLe) {
    inputEl.classList.add("ok");
    tbEl.classList.add("ok");
    tbEl.textContent = `✓ ${thongDiep}`;
  } else {
    inputEl.classList.add("loi");
    tbEl.classList.add("loi");
    tbEl.textContent = `✗ ${thongDiep}`;
  }
}

function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();
  if (giaTri.length < 2) {
    datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
    return false;
  }
  datTrangThai(hoTenInput, tbHoTen, true, "Hợp lệ");
  return true;
}

function kiemTraEmail() {
  const giaTri = emailInput.value.trim();
  if (!giaTri) {
    datTrangThai(emailInput, tbEmail, false, "Email không được để trống");
    return false;
  }
  if (!EMAIL_REGEX.test(giaTri)) {
    datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền hoặc @)");
    return false;
  }
  datTrangThai(emailInput, tbEmail, true, "Hợp lệ");
  return true;
}

function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;
  if (giaTri.length < 6) {
    datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  datTrangThai(matKhauInput, tbMatKhau, true, "Hợp lệ");
  return true;
}

function kiemTraXacNhan() {
  const giaTri = xacNhanInput.value;
  if (!giaTri) {
    datTrangThai(xacNhanInput, tbXacNhan, false, "Vui lòng xác nhận mật khẩu");
    return false;
  }
  if (giaTri !== matKhauInput.value) {
    datTrangThai(xacNhanInput, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  datTrangThai(xacNhanInput, tbXacNhan, true, "Hợp lệ");
  return true;
}

hoTenInput.addEventListener("input", kiemTraHoTen);
emailInput.addEventListener("input", kiemTraEmail);
matKhauInput.addEventListener("input", () => {
  kiemTraMatKhau();
  if (xacNhanInput.value.length > 0 || xacNhanInput.classList.contains("loi") || xacNhanInput.classList.contains("ok")) {
    kiemTraXacNhan();
  }
});
xacNhanInput.addEventListener("input", kiemTraXacNhan);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const hopLe =
    kiemTraHoTen() &&
    kiemTraEmail() &&
    kiemTraMatKhau() &&
    kiemTraXacNhan();

  if (hopLe) {
    thongBaoTong.style.color = "#16a34a";
    thongBaoTong.textContent = "Đăng ký hợp lệ! Dữ liệu đã sẵn sàng gửi.";
  } else {
    thongBaoTong.style.color = "#dc2626";
    thongBaoTong.textContent = "Vui lòng kiểm tra lại các trường báo lỗi.";
  }
});