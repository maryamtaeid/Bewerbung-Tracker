// storage.js
// Only responsibility: save and load from LocalStorage

const KEY = "bewerbung_apps_v1";

export function loadApps() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  return JSON.parse(raw);
}

export function saveApps(apps) {
  localStorage.setItem(KEY, JSON.stringify(apps));
}
