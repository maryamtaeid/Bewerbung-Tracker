import { validateApp } from "./validators.js";
import { loadApps, saveApps } from "./storage.js";
import { renderApps } from "./ui.js";

function createAppFromForm(form) {
  return {
    id: form.appId.value.trim(), // if empty -> new, if filled -> edit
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
  form.company.value = app.company;
  form.position.value = app.position;
  form.location.value = app.location || "";
  form.appliedDate.value = app.appliedDate || "";
  form.status.value = app.status || "sent";
  form.jobLink.value = app.jobLink || "";
  form.notes.value = app.notes || "";
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("applicationForm");
  const list = document.getElementById("applicationsList");
  const searchInput = document.getElementById("search");
  const filterStatus = document.getElementById("filterStatus");

  let apps = loadApps();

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

  refresh();

  // search + filter
  searchInput.addEventListener("input", refresh);
  filterStatus.addEventListener("change", refresh);

  // add OR edit
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const appData = createAppFromForm(form);
    const result = validateApp(appData);

    if (!result.isValid) {
      alert(Object.values(result.errors)[0]);
      return;
    }

    // EDIT MODE (appId filled)
    if (appData.id !== "") {
      apps = apps.map((a) => (a.id === appData.id ? appData : a));
      saveApps(apps);
      refresh();
      form.reset();
      form.appId.value = ""; // back to add mode
      return;
    }

    // ADD MODE (appId empty)
    appData.id = Date.now().toString();
    apps.unshift(appData);
    saveApps(apps);
    refresh();
    form.reset();
  });

  // reset button should also clear edit mode
  form.addEventListener("reset", () => {
    setTimeout(() => {
      form.appId.value = "";
    }, 0);
  });

  // delete + edit buttons (event delegation)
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
      // optional: scroll to form
      document.getElementById("add").scrollIntoView({ behavior: "smooth" });
    }
  });
});
