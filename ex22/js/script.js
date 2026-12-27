const nutGiaoDien = document.getElementById("nut-giao-dien");
const dongTrangThai = document.getElementById("dong-trang-thai");

function capNhatTrangThai() {
  const laCheDoToi = document.body.classList.contains("toi");
  nutGiaoDien.setAttribute("aria-checked", String(laCheDoToi));
  
  if (laCheDoToi) {
    dongTrangThai.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
  } else {
    dongTrangThai.textContent = "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }
}

nutGiaoDien.addEventListener("click", () => {
  document.body.classList.toggle("toi");
  capNhatTrangThai();
});

// Khởi tạo trạng thái ban đầu
capNhatTrangThai();