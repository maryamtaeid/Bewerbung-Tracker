import { validateApp } from "./validators.js";
import { loadApps, saveApps } from "./storage.js";
import { renderApps } from "./ui.js";

function createAppFromForm(form) {
  return {
    id: form.appId.value.trim(),           // empty => add, filled => edit
    company: form.company.value.trim(),
    position: form.position.value.trim(),
    location: form.location.value.trim(),
    appliedDate: form.appliedDate.value,
    status: form.status.value,
    jobLink: form.jobLink.value.trim(),
    notes: form.notes.value.trim(),
  };
}

function fillForm(form, app) {
  form.appId.value = app.id;
  form.company.value = app.company || "";
  form.position.value = app.position || "";
  form.location.value = app.location || "";
  form.appliedDate.value = app.appliedDate || "";
  form.status.value = app.status || "sent";
  form.jobLink.value = app.jobLink || "";
  form.notes.value = app.notes || "";
}

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const list = document.getElementById("applicationsList");
  const searchInput = document.getElementById("search");
  const filterStatus = document.getElementById("filterStatus");

  // Modal elements
  const modal = document.getElementById("appModal");
  const openAddBtn = document.getElementById("openAddBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const cancelBtn = document.getElementById("cancelBtn");
  const backdrop = document.getElementById("modalCloseBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalHint = document.getElementById("modalHint");

  // Form
  const form = document.getElementById("applicationForm");

  // Data
  let apps = loadApps();

  // Helpers
  function getVisibleApps() {
    const q = searchInput.value.trim().toLowerCase();
    const status = filterStatus.value;

    return apps.filter((a) => {
      const matchesText =
        a.company.toLowerCase().includes(q) ||
        a.position.toLowerCase().includes(q);

      const matchesStatus = status === "all" ? true : a.status === status;

      return matchesText && matchesStatus;
    });
  }

  function refresh() {
    renderApps(getVisibleApps());
  }

  function openModal(mode) {
    modal.hidden = false;

    if (mode === "edit") {
      modalTitle.textContent = "Edit application";
      modalHint.textContent = "Edit the fields and click Save.";
    } else {
      modalTitle.textContent = "Add application";
      modalHint.textContent = "Fill the form and click Save.";
    }
  }

  function closeModal() {
    modal.hidden = true;
    form.reset();
    form.appId.value = "";
    modalHint.textContent = "";
  }

  // Initial render
  refresh();

  // Search + filter
  searchInput.addEventListener("input", refresh);
  filterStatus.addEventListener("change", refresh);

  // Open Add modal
  openAddBtn.addEventListener("click", () => {
    form.appId.value = "";
    form.reset();
    openModal("add");
  });

  // Close modal actions
  closeModalBtn.addEventListener("click", closeModal);
  cancelBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);

  // Save (Add or Edit)
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const appData = createAppFromForm(form);
    const result = validateApp(appData);

    if (!result.isValid) {
      alert(Object.values(result.errors)[0]);
      return;
    }

    // EDIT
    if (appData.id !== "") {
      apps = apps.map((a) => (a.id === appData.id ? appData : a));
      saveApps(apps);
      refresh();
      closeModal();
      return;
    }

    // ADD
    appData.id = Date.now().toString();
    apps.unshift(appData);
    saveApps(apps);
    refresh();
    closeModal();
  });

  // Edit / Delete buttons (Event Delegation)
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;

    const card = e.target.closest(".card");
    if (!card) return;

    const id = card.dataset.id;

    if (btn.dataset.action === "delete") {
      apps = apps.filter((a) => a.id !== id);
      saveApps(apps);
      refresh();
      return;
    }

    if (btn.dataset.action === "edit") {
      const appToEdit = apps.find((a) => a.id === id);
      if (!appToEdit) return;

      fillForm(form, appToEdit);
      openModal("edit");
    }
  });

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
