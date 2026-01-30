// Basis-Location-App (noch keine PWA)
// - Holt Events aus events.json via Fetch API
// - Ermittelt Geoposition (Fallback: Kapfenberg Zentrum)
// - Filtert nach Radius (default 25 km) und sortiert nach Entfernung
// - Einige Events werden bewusst ausgeschlossen
//
// MDN Fetch API: https://developer.mozilla.org/docs/Web/API/Fetch_API
// MDN Response.json(): https://developer.mozilla.org/docs/Web/API/Response/json
// MDN Geolocation API: https://developer.mozilla.org/docs/Web/API/Geolocation_API
// MDN navigator.geolocation.getCurrentPosition: https://developer.mozilla.org/docs/Web/API/Geolocation/getCurrentPosition

const EVENTS_URL = "./events.json";
const DEFAULT_CENTER = { lat: 47.443, lon: 15.293 }; // Kapfenberg
const DEFAULT_RADIUS_KM = 25;

// Events, die nicht angezeigt werden sollen (Beispiel: organisatorische Gründe)
const EXCLUDE_IDS = ["evt-07", "evt-13", "evt-19"];

function toRad(deg) { return (deg * Math.PI) / 180; }
function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
}

async function getUserPosition() {
    return new Promise((resolve) => {
        if (!("geolocation" in navigator)) {
            resolve(DEFAULT_CENTER);
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
            () => resolve(DEFAULT_CENTER),
            { enableHighAccuracy: true, timeout: 5000 }
        );
    });
}

async function loadEvents() {
    // await & Promises werden separat behandelt
    const res = await fetch(EVENTS_URL); // -> Response
    // Wichtig: Ohne PWA wird dieses JSON im Offline-Kaltstart nicht verfügbar sein.
    return res.json(); // -> Array von Events
}

function renderList(center, events, radiusKm) {
    const list = document.getElementById("list");
    list.innerHTML = "";

    // ausschließen + Distanz berechnen
    const filtered = events
        .filter(e => !EXCLUDE_IDS.includes(e.id))
        .map(e => {
            const dist = haversineKm(center.lat, center.lon, e.lat, e.lon);
            return { ...e, distanceKm: dist };
        })
        .filter(e => e.distanceKm <= radiusKm)
        .sort((a, b) => a.distanceKm - b.distanceKm);

    if (filtered.length === 0) {
        const li = document.createElement("li");
        li.className = "empty";
        li.textContent = "Keine Events im gewählten Radius gefunden (oder ausgeschlossen).";
        list.appendChild(li);
        return;
    }

    for (const e of filtered) {
        const li = document.createElement("li");
        li.className = "card";
        li.innerHTML = `
      <header>
        <h3>${escapeHtml(e.name)}</h3>
        <span class="meta">${escapeHtml(e.city)} • ${e.distanceKm.toFixed(1)} km</span>
      </header>
      <p class="meta">${escapeHtml(e.date)} • ${escapeHtml(e.time.from)}–${escapeHtml(e.time.to)} Uhr</p>
      <p class="desc">${escapeHtml(e.description)}</p>
      <p class="meta">Koordinaten: ${e.lat.toFixed(5)}, ${e.lon.toFixed(5)}</p>
    `;
        list.appendChild(li);
    }
}

async function init() {
    const radiusInput = document.getElementById("radius");
    const reloadBtn = document.getElementById("reloadBtn");

    let center = await getUserPosition();
    let events = [];
    try {
        console.log(performance.now())
        events = await loadEvents();
        console.log(performance.now())

        console.log(events);
    } catch (err) {
        const list = document.getElementById("list");
        list.innerHTML = `<li class="empty">Konnte events.json nicht laden (offline?).</li>`;
        return;
    }

    renderList(center, events, Number(radiusInput.value || DEFAULT_RADIUS_KM));

    reloadBtn.addEventListener("click", () => {
        renderList(center, events, Number(radiusInput.value || DEFAULT_RADIUS_KM));
    });
}

window.addEventListener("DOMContentLoaded", init);
