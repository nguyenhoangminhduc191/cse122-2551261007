const drawerEl = document.getElementById("menu");
const openBtn = document.querySelector('[data-bs-target="#menu"]');
const closeBtn = drawerEl?.querySelector('[data-bs-dismiss="drawer"]');

if (drawerEl && openBtn) {
  openBtn.addEventListener("click", () => {
    if (window.innerWidth < 1024 && typeof drawerEl.showModal === "function" && !drawerEl.open) {
      drawerEl.showModal();
    }
  });
}

if (drawerEl && closeBtn) {
  closeBtn.addEventListener("click", () => {
    if (drawerEl.open) {
      drawerEl.close();
    }
  });
}