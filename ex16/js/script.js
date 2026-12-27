const formViec = document.getElementById("form-viec");
const inputViec = document.getElementById("input-viec");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

let tasks = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Quay video OBS nộp bài", done: false }
];
let nextId = 4;

function capNhatBoDem() {
  const conLai = tasks.filter((item) => !item.done).length;
  chanTrangEl.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

function render() {
  danhSachEl.innerHTML = "";
  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.dataset.id = String(task.id);
    if (task.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.setAttribute("aria-hidden", "true");

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = task.title;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", `Xoá ${task.title}`);

    li.append(oKiem, tenViec, nutXoa);
    fragment.appendChild(li);
  });

  danhSachEl.appendChild(fragment);
  capNhatBoDem();
}

formViec.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = inputViec.value.trim();
  if (!title) return;

  tasks.push({ id: nextId++, title, done: false });
  inputViec.value = "";
  inputViec.focus();
  render();
});

danhSachEl.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.closest(".nut-xoa")) {
    tasks = tasks.filter((item) => item.id !== id);
    render();
    return;
  }

  tasks = tasks.map((item) =>
    item.id === id ? { ...item, done: !item.done } : item
  );
  render();
});

render();