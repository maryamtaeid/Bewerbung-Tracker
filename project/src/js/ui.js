// ui.js
// Responsibility: render application cards in the UI

export function renderApps(apps) {
  const list = document.getElementById("applicationsList");
  list.innerHTML = "";

  if (apps.length === 0) {
    list.innerHTML = `<p style="color:#6b7280;">No applications yet.</p>`;
    return;
  }

  for (const app of apps) {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.id = app.id;

    card.innerHTML = `
      <header class="card__header">
        <div>
          <h3 class="card__title">${app.company}</h3>
          <p class="card__meta">
            ${app.position}${app.location ? " • " + app.location : ""}
          </p>
        </div>
        <span class="badge badge--sent">${app.status}</span>
      </header>

      <div class="card__body">
        <p class="card__line"><strong>Applied:</strong> ${app.appliedDate || "—"}</p>
      </div>

      <footer class="card__footer">
        <button class="btn btn--small" data-action="edit">Edit</button>
        <button class="btn btn--small btn--danger" data-action="delete">Delete</button>
      </footer>
    `;

    list.appendChild(card);
  }
}
