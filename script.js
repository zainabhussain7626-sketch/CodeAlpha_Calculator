const display = document.getElementById("display");
const keys = document.querySelector(".keys");
             
function appendValue(value) {
  if (display.value === "Error") display.value = "0";
  if (display.value === "0" && /[0-9.]/.test(value)) display.value = value;
  else display.value += value;
}
function calculate() {
  try {
    if (!/^[0-9+\-*/%.() ]+$/.test(display.value)) throw new Error("Invalid");
    const result = Function('"use strict"; return (' + display.value + ')')();
    if (!Number.isFinite(result)) throw new Error("Invalid");
    display.value = String(Number(result.toFixed(8)));
  } catch {
    display.value = "Error";
  }
}
function handleKey(value) {
  if (value === "clear") display.value = "0";
  else if (value === "delete") display.value = display.value.length > 1 ? display.value.slice(0,-1) : "0";
  else if (value === "calculate") calculate();
  else appendValue(value);
}
keys.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  handleKey(button.dataset.action || button.dataset.value);
});
document.addEventListener("keydown", event => {
  if (/^[0-9.+\-*/%]$/.test(event.key)) appendValue(event.key);
  else if (event.key === "Enter" || event.key === "=") { event.preventDefault(); calculate(); }
  else if (event.key === "Backspace") handleKey("delete");
  else if (event.key === "Escape") handleKey("clear");
});