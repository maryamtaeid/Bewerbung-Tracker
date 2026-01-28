import { validateApp } from "./validators.js";
import { loadApps, saveApps } from "./storage.js";
import { renderApps } from "./ui.js";

// Progress flow (final states handled separately)
const STATUS_FLOW = ["draft", "sent", "interview"];
function nextStatus(current) {
  const idx = STATUS_FLOW.indexOf(current);
  if (idx === -1) return "sent"; // fallback
  if (idx === STATUS_FLOW.length - 1) return current; // already last
  return STATUS_FLOW[idx + 1];
}

function createAppFromForm(form) {
  return {
    id: form.appId.value.trim(), // empty => add, filled => edit
    company: form.company.value.trim(),
    position: form.position.value.trim(),
    location: form.location.value.trim(),
    appliedDate: form.appliedDate.value, // YYYY-MM-DD or ""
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

// ---- Sorting helpers ----
function toTimeSafe(iso) {
  if (!iso) return null;
  const t = Date.parse(iso);
  return Number.isNaN(t) ? null : t;
}

function sortApps(list, sortValue) {
  const arr = [...list];

  switch (sortValue) {
    case "created_newest":
      // id is Date.now().toString() => numeric compare
      arr.sort((a, b) => Number(b.id) - Number(a.id));
      break;

    case "created_oldest":
      arr.sort((a, b) => Number(a.id) - Number(b.id));
      break;

    case "company_az":
      arr.sort((a, b) => (a.company || "").localeCompare(b.company || ""));
      break;

    case "company_za":
      arr.sort((a, b) => (b.company || "").localeCompare(a.company || ""));
      break;

    case "applied_newest":
      // missing dates always last
      arr.sort((a, b) => {
        const ta = toTimeSafe(a.appliedDate);
        const tb = toTimeSafe(b.appliedDate);
        if (ta === null && tb === null) return 0;
        if (ta === null) return 1;
        if (tb === null) return -1;
        return tb - ta; // newest first
      });
      break;

    case "applied_oldest":
      arr.sort((a, b) => {
        const ta = toTimeSafe(a.appliedDate);
        const tb = toTimeSafe(b.appliedDate);
        if (ta === null && tb === null) return 0;
        if (ta === null) return 1;
        if (tb === null) return -1;
        return ta - tb; // oldest first
      });
      break;

    default:
      arr.sort((a, b) => Number(b.id) - Number(a.id));
  }

  return arr;
}

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const list = document.getElementById("applicationsList");
  const searchInput = document.getElementById("search");
  const filterStatus = document.getElementById("filterStatus");
  const filterCompany = document.getElementById("filterCompany");
  const sortBy = document.getElementById("sortBy");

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

  // ---- Company dropdown builder ----
  function renderCompanyFilter() {
    if (!filterCompany) return;

    const companies = Array.from(
      new Set(apps.map(a => (a.company || "").trim()).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b));

    const current = filterCompany.value || "all";

    filterCompany.innerHTML =
      `<option value="all">All companies</option>` +
      companies.map(c => `<option value="${c.replaceAll('"', "&quot;")}">${c}</option>`).join("");

    filterCompany.value = companies.includes(current) ? current : "all";
  }

  // ---- Visible Apps (search + status + company + sort) ----
  function getVisibleApps() {
    const q = searchInput.value.trim().toLowerCase();
    const status = filterStatus.value;
    const companySelected = filterCompany?.value || "all";
    const sortValue = sortBy?.value || "created_newest";

    // filter + search
    const filtered = apps.filter((a) => {
      const company = (a.company || "").toLowerCase();
      const position = (a.position || "").toLowerCase();

      const matchesText = company.includes(q) || position.includes(q);
      const matchesStatus = status === "all" ? true : a.status === status;

      const matchesCompany =
        companySelected === "all"
          ? true
          : (a.company || "").trim() === companySelected;

      return matchesText && matchesStatus && matchesCompany;
    });

    // sort
    return sortApps(filtered, sortValue);
  }

  function refresh() {
    renderCompanyFilter();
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

  // Search + filter + sort
  searchInput.addEventListener("input", refresh);
  filterStatus.addEventListener("change", refresh);
  if (filterCompany) filterCompany.addEventListener("change", refresh);
  if (sortBy) sortBy.addEventListener("change", refresh);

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

  // Buttons on cards (Event Delegation)
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;

    // ⚠️ اگر ui.js کارت‌ها رو با کلاس دیگری می‌سازه، این خط رو تغییر بده
    const card = e.target.closest(".card");
    if (!card) return;

    const id = card.dataset.id;
    const action = btn.dataset.action;

    // Delete
    if (action === "delete") {
      const appToDelete = apps.find((a) => a.id === id);

      const ok = confirm(
        `Delete this application?\n\n${appToDelete?.company || ""} - ${appToDelete?.position || ""}`
      );

      if (!ok) return;

      apps = apps.filter((a) => a.id !== id);
      saveApps(apps);
      refresh();
      return;
    }

    // Edit
    if (action === "edit") {
      const appToEdit = apps.find((a) => a.id === id);
      if (!appToEdit) return;

      fillForm(form, appToEdit);
      openModal("edit");
      return;
    }

    // Progress: Next
    if (action === "next") {
      apps = apps.map((a) => {
        if (a.id !== id) return a;
        return { ...a, status: nextStatus(a.status) };
      });
      saveApps(apps);
      refresh();
      return;
    }

    // Final: Offer
    if (action === "offer") {
      apps = apps.map((a) => (a.id === id ? { ...a, status: "offer" } : a));
      saveApps(apps);
      refresh();
      return;
    }

    // Final: Rejected
    if (action === "reject") {
      apps = apps.map((a) => (a.id === id ? { ...a, status: "rejected" } : a));
      saveApps(apps);
      refresh();
      return;
    }
  });

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
