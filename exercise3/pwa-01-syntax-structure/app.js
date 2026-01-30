// Service Worker registrieren
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('SW registered', reg.scope))
        .catch(console.error);
}

// Installations-Flow
let deferredPrompt;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    console.log('beforeinstallprompt fired');
    e.preventDefault();
    deferredPrompt = e;
    installBtn.hidden = false;
});

installBtn?.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    console.log('userChoice:', choice);
    deferredPrompt = null;
    installBtn.hidden = true;
});

window.addEventListener('appinstalled', () => {
    console.log('PWA installiert');
});

// Online/Offline-Status anzeigen
const statusEl = document.getElementById('status');
function updateStatus() {
    // https://developer.mozilla.org/en-US/docs/Web/API/Navigator
    statusEl.textContent = navigator.onLine ? 'online' : 'offline';
}
window.addEventListener('online', updateStatus);
window.addEventListener('offline', updateStatus);
updateStatus();

// Mini-Daten laden (funktioniert offline durch Cache)
const out = document.getElementById('out');
document.getElementById('ping').addEventListener('click', async () => {
    try {
        const res = await fetch('./data/hello.json', { cache: 'no-store' });
        const json = await res.json();
        out.textContent = JSON.stringify(json, null, 2);
    } catch (e) {
        out.textContent = 'Fehler beim Laden.';
    }
});

