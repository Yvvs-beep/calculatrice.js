document.addEventListener("DOMContentLoaded", () => {

  const exprEl = document.getElementById("expr");
  const resEl  = document.getElementById("res");
  const keys   = document.querySelectorAll(".key");

  const historyBtn   = document.getElementById("historyBtn");
  const historyPanel = document.getElementById("historyPanel");
  const historyList  = document.getElementById("historyList");
  const clearHistory = document.getElementById("clearHistory");

  let expr = "";

  function update() {
    exprEl.textContent = expr;
  }

  function clearAll() {
    expr = "";
    resEl.textContent = "0";
    update();
  }

  function del() {
    expr = expr.slice(0, -1);
    update();
  }

  function add(value) {
    expr += value;
    update();
  }

  function toggleParen() {
    const open = (expr.match(/\(/g) || []).length;
    const close = (expr.match(/\)/g) || []).length;
    expr += open > close ? ")" : "(";
    update();
  }

  function percent() {
    expr += "%";
    update();
  }

  function calculate() {
    try {
      let calc = expr.replace(/(\d+)%/g, "($1/100)");
      let result = eval(calc);
      resEl.textContent = result;

      const item = document.createElement("div");
      item.className = "item";
      item.innerHTML = `<div class="line1">${expr}</div><div class="line2">${result}</div>`;
      historyList.prepend(item);

      expr = result.toString();
      update();
    } catch {
      resEl.textContent = "Erreur";
    }
  }

  keys.forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      const value  = btn.dataset.value;

      if (action === "ac") return clearAll();
      if (action === "del") return del();
      if (action === "eq") return calculate();
      if (action === "paren") return toggleParen();
      if (action === "percent") return percent();
      if (value) return add(value);
    });
  });

  historyBtn.addEventListener("click", () => {
    historyPanel.classList.toggle("show");
  });

  clearHistory.addEventListener("click", () => {
    historyList.innerHTML = "";
  });

});
