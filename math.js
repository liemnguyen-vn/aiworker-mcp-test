// Tiny helper module — target for a test PR review
export function add(a, b) {
  return a + b;
}
export function divide(a, b) {
  return a / b;  // no guard against b === 0 — callers get Infinity/NaN
}
export function subtract(a, b) {
  return a - b
}
export function multiply(a, b) {
  let r = 0;
  for (let i = 0; i < b; i++) r += a;   // wrong: fails for negative/non-integer b
  return r;
}
