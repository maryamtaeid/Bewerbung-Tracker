// Offline-Notizen mit localStorage (bewusst minimal).
// MDN localStorage: https://developer.mozilla.org/docs/Web/API/Window/localStorage
// MDN addEventListener: https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener
// MDN querySelector/getElementById: https://developer.mozilla.org/docs/Web/API/Document/getElementById

const NOTES_KEY = "offline-notes:v1"; // Speicherort im localStorage

function loadNotes() {
    // liest JSON-String aus localStorage und wandelt in Array um
    const raw = localStorage.getItem(NOTES_KEY);
    try {
        return raw ? JSON.parse(raw) : [];
    } catch {
        // falls der JSON-String beschädigt ist
        return [];
    }
}

function saveNotes(notes) {
    // wandelt Array in JSON-String um und speichert
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function createId() {
    // einfache ID auf Basis von Zeitstempel (lesbar und ausreichend für Demo)
    return "note-" + Date.now();
}

function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

function renderNotes() {
    const list = document.getElementById("notesList");
    list.innerHTML = "";

    const notes = loadNotes();
    if (notes.length === 0) {
        list.innerHTML = "<li>Noch keine Notizen.</li>";
        return;
    }

    // neueste zuerst
    notes.sort((a, b) => b.createdAt - a.createdAt);

    for (const n of notes) {
        const li = document.createElement("li");
        li.className = "note";
        li.innerHTML = `
      <header>
        <h3>${escapeHtml(n.title || "Ohne Titel")}</h3>
        <time datetime="${new Date(n.createdAt).toISOString()}">
          ${new Date(n.createdAt).toLocaleString()}
        </time>
      </header>
      <p>${escapeHtml(n.text)}</p>
      <div class="actions">
        <button type="button" data-action="delete" data-id="${n.id}">Löschen</button>
      </div>
    `;
        list.appendChild(li);
    }
}

function addNote(title, text) {
    const notes = loadNotes();
    notes.push({
        id: createId(),
        title: title.trim(),
        text: text.trim(),
        createdAt: Date.now()
    });
    saveNotes(notes);
    renderNotes();
}

function deleteNote(id) {
    const notes = loadNotes().filter(n => n.id !== id);
    saveNotes(notes);
    renderNotes();
}

window.addEventListener("DOMContentLoaded", function () {
    renderNotes();

    const saveBtn = document.getElementById("saveBtn");
    const titleInput = document.getElementById("noteTitle");
    const textArea = document.getElementById("noteText");
    const list = document.getElementById("notesList");

    saveBtn.addEventListener("click", function () {
        const title = titleInput.value;
        const text = textArea.value;
        if (!text.trim()) {
            alert("Bitte Text eingeben.");
            return;
        }
        addNote(title, text);
        textArea.value = "";
        titleInput.value = "";
        textArea.focus();
    });

    list.addEventListener("click", function (event) {
        const btn = event.target.closest("button[data-action='delete']");
        if (!btn) return;
        const id = btn.getAttribute("data-id");
        if (confirm("Notiz löschen?")) {
            deleteNote(id);
        }
    });
});
