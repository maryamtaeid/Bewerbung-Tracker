// ui.js
// Responsibility: render application cards in the UI

function getBadgeClass(status) {
  // Optional: you can style these classes in CSS if you want
  if (status === "draft") return "badge--draft";
  if (status === "sent") return "badge--sent";
  if (status === "interview") return "badge--interview";
  if (status === "offer") return "badge--offer";
  if (status === "rejected") return "badge--rejected";
  return "badge--sent";
}

function getNextLabel(status) {
  // If final state, show no Next
  if (status === "offer" || status === "rejected") return "";
  return "Next";
}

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

    const badgeClass = getBadgeClass(app.status);
    const showNext = app.status !== "offer" && app.status !== "rejected";

    card.innerHTML = `
      <header class="card__header">
        <div>
          <h3 class="card__title">${app.company}</h3>
          <p class="card__meta">
            ${app.position}${app.location ? " • " + app.location : ""}
          </p>
        </div>
        <span class="badge ${badgeClass}">${app.status}</span>
      </header>

      <div class="card__body">
        <p class="card__line"><strong>Applied:</strong> ${app.appliedDate || "—"}</p>
      </div>

      <footer class="card__footer">
        ${showNext ? `<button class="btn btn--small" data-action="next">Next</button>` : ""}
        <button class="btn btn--small" data-action="edit">Edit</button>
        <button class="btn btn--small" data-action="offer">Mark Offer</button>
        <button class="btn btn--small" data-action="reject">Mark Rejected</button>
        <button class="btn btn--small btn--danger" data-action="delete">Delete</button>
      </footer>
    `;

    list.appendChild(card);
  }
}
