const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const luoiPhimEl = document.getElementById("luoi-phim");

let bieuThuc = "";
let daTinhXong = false;

function dinhDangHienThi(expr) {
  return expr
    .replaceAll("*", " × ")
    .replaceAll("/", " ÷ ")
    .replaceAll("+", " + ")
    .replaceAll("-", " − ")
    .replace(/\s+/g, " ")
    .trim();
}

function tachToken(expr) {
  const tokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      let num = ch;
      i += 1;
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        num += expr[i];
        i += 1;
      }
      if ((num.match(/\./g) || []).length > 1 || num === ".") {
        throw new Error("Số không hợp lệ");
      }
      tokens.push({ type: "num", value: Number(num) });
      continue;
    }

    if ("+-*/%()".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      i += 1;
      continue;
    }

    throw new Error("Ký tự không hợp lệ");
  }

  return tokens;
}

function tinhBieuThucAnToan(expr) {
  const tokens = tachToken(expr);
  let pos = 0;

  function peek() {
    return tokens[pos];
  }

  function consume() {
    return tokens[pos++];
  }

  function parseExpression() {
    let value = parseTerm();
    while (peek() && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseTerm();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }

  function parseTerm() {
    let value = parseFactor();
    while (
      peek() &&
      (peek().value === "*" || peek().value === "/" || peek().value === "%")
    ) {
      const op = consume().value;
      const right = parseFactor();
      if (op === "/") {
        if (right === 0) throw new Error("Chia cho 0");
        value /= right;
      } else if (op === "%") {
        if (right === 0) throw new Error("Chia cho 0");
        value %= right;
      } else {
        value *= right;
      }
    }
    return value;
  }

  function parseFactor() {
    const token = peek();
    if (!token) throw new Error("Thiếu toán hạng");

    if (token.value === "+" || token.value === "-") {
      consume();
      const val = parseFactor();
      return token.value === "-" ? -val : val;
    }

    if (token.value === "(") {
      consume();
      const value = parseExpression();
      if (!peek() || peek().value !== ")") {
        throw new Error("Thiếu dấu ngoặc )");
      }
      consume();
      return value;
    }

    if (token.type === "num") {
      consume();
      return token.value;
    }

    throw new Error("Biểu thức không hợp lệ");
  }

  const result = parseExpression();
  if (pos !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Biểu thức không hợp lệ");
  }
  return Number(result.toPrecision(12));
}

function xoaSach() {
  bieuThuc = "";
  daTinhXong = false;
  phepTinhEl.textContent = "";
  ketQuaEl.textContent = "0";
}

function themGiaTri(val) {
  const isOperator = "+-*/%".includes(val);

  if (daTinhXong) {
    bieuThuc = isOperator ? ketQuaEl.textContent + val : val;
    daTinhXong = false;
  } else {
    bieuThuc += val;
  }

  phepTinhEl.textContent = dinhDangHienThi(bieuThuc);
}

function tinhKetQua() {
  if (!bieuThuc.trim()) return;
  try {
    const kq = tinhBieuThucAnToan(bieuThuc);
    phepTinhEl.textContent = dinhDangHienThi(bieuThuc);
    ketQuaEl.textContent = String(kq);
    daTinhXong = true;
  } catch (err) {
    ketQuaEl.textContent = "Lỗi";
    daTinhXong = true;
  }
}

luoiPhimEl.addEventListener("click", (event) => {
  const button = event.target.closest("button.phim");
  if (!button) return;

  const action = button.dataset.action;
  if (action === "clear") {
    xoaSach();
    return;
  }
  if (action === "equals") {
    tinhKetQua();
    return;
  }
  if (button.dataset.value) {
    themGiaTri(button.dataset.value);
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (/^[0-9+\-*/%.()]$/.test(key)) {
    themGiaTri(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    tinhKetQua();
  } else if (key === "Backspace") {
    bieuThuc = bieuThuc.slice(0, -1);
    phepTinhEl.textContent = dinhDangHienThi(bieuThuc);
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    xoaSach();
  }
});