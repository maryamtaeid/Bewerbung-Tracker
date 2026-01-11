// app.js
// Main logic: add + delete + search + filter + LocalStorage

import { validateApp } from "./validators.js";
import { loadApps, saveApps } from "./storage.js";
import { renderApps } from "./ui.js";

function createAppFromForm(form) {
  return {
    id: Date.now().toString(), // simple id
    company: form.company.value.trim(),
    position: form.position.value.trim(),
    location: form.location.value.trim(),
    appliedDate: form.appliedDate.value,
    status: form.status.value,
    jobLink: form.jobLink.value.trim(),
    notes: form.notes.value.trim(),
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("applicationForm");
  const list = document.getElementById("applicationsList");

  // ✅ Search + Filter elements
  const searchInput = document.getElementById("search");
  const filterStatus = document.getElementById("filterStatus");

  // 1) Load data
  let apps = loadApps();

  // ✅ helper: return only visible apps (search + filter)
  function getVisibleApps() {
    const q = searchInput.value.trim().toLowerCase();
    const status = filterStatus.value;

    return apps.filter((a) => {
      // search in company or position
      const matchesText =
        a.company.toLowerCase().includes(q) ||
        a.position.toLowerCase().includes(q);

      // filter by status
      const matchesStatus = status === "all" ? true : a.status === status;

      return matchesText && matchesStatus;
    });
  }

  // 2) Render data (initial)
  renderApps(getVisibleApps());

  // ✅ Live search / filter updates
  searchInput.addEventListener("input", () => {
    renderApps(getVisibleApps());
  });

  filterStatus.addEventListener("change", () => {
    renderApps(getVisibleApps());
  });

  // 3) Add new application
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newApp = createAppFromForm(form);

    const result = validateApp(newApp);

    if (!result.isValid) {
      const firstError = Object.values(result.errors)[0];
      alert(firstError);
      return;
    }

    apps.unshift(newApp);   // add to top
    saveApps(apps);         // persist
    renderApps(getVisibleApps()); // ✅ render filtered view
    form.reset();           // clear form
  });

  // 4) Delete (Event Delegation)
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action='delete']");
    if (!btn) return;

    const card = e.target.closest(".card");
    const id = card.dataset.id;

    apps = apps.filter((a) => a.id !== id);
    saveApps(apps);
    renderApps(getVisibleApps()); // ✅ render filtered view
  });
});
