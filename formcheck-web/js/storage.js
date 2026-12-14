// เก็บประวัติการออกกำลังกายในเบราว์เซอร์ (localStorage) ถ้าเก็บไม่ได้จะเก็บไว้ในหน่วยความจำชั่วคราว
const KEY = "formcheck_history_v1";
let memory = [];

export function loadHistory() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return memory; }
}

export function saveHistory(exercises, source) {
  if (!Object.keys(exercises).length) return;
  const history = loadHistory();
  history.push({ timestamp: new Date().toLocaleString("th-TH"), source, exercises });
  memory = history.slice(-50);
  try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* เก็บถาวรไม่ได้ ใช้หน่วยความจำแทน */ }
}

export function clearHistory() {
  memory = [];
  try { localStorage.removeItem(KEY); } catch { /* ไม่ต้องทำอะไร */ }
}
