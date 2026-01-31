// ui.js
// Responsibility: render application cards in the UI
// Helper: format ISO -> Google Calendar date (UTC) YYYYMMDDTHHMMSSZ
function toGCalDateUTC(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const z = (n) => String(n).padStart(2, "0");
  return (
    d.getUTCFullYear() +
    z(d.getUTCMonth() + 1) +
    z(d.getUTCDate()) +
    "T" +
    z(d.getUTCHours()) +
    z(d.getUTCMinutes()) +
    z(d.getUTCSeconds()) +
    "Z"
  );
}

function gcalLink({ title, details = "", location = "", isoStart, durationMinutes = 60 }) {
  if (!isoStart) return "#";
  const start = toGCalDateUTC(isoStart);
  const endDate = new Date(isoStart);
  endDate.setMinutes(endDate.getMinutes() + durationMinutes);
  const end = toGCalDateUTC(endDate.toISOString());

  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action", "TEMPLATE");
  url.searchParams.set("text", title);
  url.searchParams.set("dates", `${start}/${end}`);
  if (details) url.searchParams.set("details", details);
  if (location) url.searchParams.set("location", location);
  return url.toString();
}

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
        ${app.interviewDateTime ? `<p class="card__line"><strong>Interview:</strong> ${new Date(app.interviewDateTime).toLocaleString()}</p>` : ""}
      </div>

      <footer class="card__footer">
  <div class="card__footer-left">
    <button class="btn btn--small" data-action="offer">Mark Offer</button>
    <button class="btn btn--small" data-action="reject">Mark Rejected</button>
    ${app.interviewDateTime ? `<a class="btn btn--small" target="_blank" rel="noopener" href="${gcalLink({
      title: `Interview — ${app.company} (${app.position})`,
      details: app.notes || "",
      location: app.location || "",
      isoStart: app.interviewDateTime,
      durationMinutes: 60
    })}">Add to Google Calendar</a>` : ""}
  </div>

  <div class="card__footer-right">
    <button class="btn btn--small btn--info" data-action="edit">Edit</button>
    <button class="btn btn--small btn--danger" data-action="delete">Delete</button>
  </div>
</footer>

    `;

    list.appendChild(card);
  }
}
