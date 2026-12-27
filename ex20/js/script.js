const anhMau = document.getElementById("anh-mau");
const thanhNut = document.getElementById("thanh-nut");

thanhNut.addEventListener("click", (event) => {
  const nut = event.target.closest("button.nut");
  if (!nut) return;

  const hieuUng = nut.dataset.fx;
  if (!hieuUng) return;

  thanhNut.querySelectorAll(".nut.active").forEach((el) => {
    el.classList.remove("active");
  });
  nut.classList.add("active");

  anhMau.className = `fx-${hieuUng}`;
});