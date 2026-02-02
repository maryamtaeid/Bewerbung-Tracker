// ui.js
// Responsibility: render application cards in the UI

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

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
  if (status === "draft") return "badge--draft";
  if (status === "sent") return "badge--sent";
  if (status === "interview") return "badge--interview";
  if (status === "offer") return "badge--offer";
  if (status === "rejected") return "badge--rejected";
  return "badge--sent";
}

// expanded state (in-memory)
const expandedIds = new Set();

// keep latest rendered list so toggling uses same set
let lastApps = [];

// attach delegated listeners once
let listenersAttached = false;

export function renderApps(apps) {
  lastApps = Array.isArray(apps) ? apps : [];

  const list = document.getElementById("applicationsList");
  list.innerHTML = "";

  if (!lastApps.length) {
    list.innerHTML = `<p style="color:#6b7280;">No applications yet.</p>`;
    attachDelegatedUiHandlers(list);
    return;
  }

  for (const app of lastApps) {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.id = app.id;
    card.dataset.status = app.status; // for CSS status colors

    const isOpen = expandedIds.has(app.id);
    const badgeClass = getBadgeClass(app.status);

    const noteBtn = app.notes
      ? `<button class="note-icon" type="button" data-note="${escapeHtml(app.notes)}" aria-label="Show note">📝</button>`
      : "";

    const calendarIcon = app.interviewDateTime
      ? `<a class="cal-icon" target="_blank" rel="noopener"
            href="${gcalLink({
              title: `Interview — ${app.company} (${app.position})`,
              details: app.notes || "",
              location: app.location || "",
              isoStart: app.interviewDateTime,
              durationMinutes: 60,
            })}"
            aria-label="Add to Google Calendar">📅</a>`
      : "";

    card.innerHTML = `
      <header class="card__header card__toggle" role="button" tabindex="0" aria-expanded="${isOpen}">
        <div>
          <h3 class="card__title">
            ${escapeHtml(app.company)} ${noteBtn}
          </h3>
          <p class="card__meta">${escapeHtml(app.position)}</p>
        </div>

        <div class="card__header-right">
          ${calendarIcon}
          <span class="badge ${badgeClass}">${app.status}</span>
        </div>
      </header>

      ${
        isOpen
          ? `
      <div class="card__body">
        <p class="card__line"><strong>Applied:</strong> ${app.appliedDate || "—"}</p>
        ${app.location ? `<p class="card__line"><strong>Location:</strong> ${escapeHtml(app.location)}</p>` : ""}
        ${
          app.interviewDateTime
            ? `<p class="card__line"><strong>Interview:</strong> ${new Date(app.interviewDateTime).toLocaleString()}</p>`
            : ""
        }
      </div>

      <footer class="card__footer">
        <div class="card__footer-left">
          <button class="btn btn--small" type="button" data-action="offer">Mark Offer</button>
          <button class="btn btn--small" type="button" data-action="reject">Mark Rejected</button>
          ${
            app.interviewDateTime
              ? `<a class="btn btn--small" target="_blank" rel="noopener"
                    href="${gcalLink({
                      title: `Interview — ${app.company} (${app.position})`,
                      details: app.notes || "",
                      location: app.location || "",
                      isoStart: app.interviewDateTime,
                      durationMinutes: 60,
                    })}">Add to Google Calendar</a>`
              : ""
          }
        </div>

        <div class="card__footer-right">
          <button class="btn btn--small btn--info" type="button" data-action="edit">Edit</button>
          <button class="btn btn--small btn--danger" type="button" data-action="delete">Delete</button>
        </div>
      </footer>
      `
          : ``
      }
    `;

    list.appendChild(card);
  }

  attachDelegatedUiHandlers(list);
}

function attachDelegatedUiHandlers(list) {
  if (listenersAttached) return;
  listenersAttached = true;

  // click delegation
  list.addEventListener("click", (e) => {
    const t = e.target;

    // 1) Note icon click -> popover
    const noteBtn = t.closest(".note-icon");
    if (noteBtn) {
      e.stopPropagation();

      const titleEl = noteBtn.closest(".card__title");
      if (!titleEl) return;

      const existing = titleEl.querySelector(".note-popover");
      if (existing) {
        existing.remove();
        return;
      }

      const pop = document.createElement("div");
      pop.className = "note-popover";
      pop.textContent = noteBtn.dataset.note || "";
      titleEl.style.position = "relative";
      titleEl.appendChild(pop);
      return;
    }

    // ignore clicks on any buttons/links (let app.js handle offer/reject/edit/delete/calendar)
    if (t.closest("button") || t.closest("a")) return;

    // 2) Toggle card open/close when clicking header
    const toggleEl = t.closest(".card__toggle");
    if (toggleEl) {
      const card = toggleEl.closest(".card");
      if (!card) return;

      const id = card.dataset.id;
      if (expandedIds.has(id)) expandedIds.delete(id);
      else expandedIds.add(id);

      // re-render using latest apps passed from app.js
      renderApps(lastApps);
    }
  });

  // keyboard support (Enter/Space on header)
  list.addEventListener("keydown", (e) => {
    const toggleEl = e.target.closest(".card__toggle");
    if (!toggleEl) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleEl.click();
    }
  });

  // close note popovers when clicking outside
  document.addEventListener("click", () => {
    document.querySelectorAll(".note-popover").forEach((n) => n.remove());
  });
}
