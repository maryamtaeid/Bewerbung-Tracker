const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

console.log(isIOS)
console.log(isSafari)

// Install-Button & iOS-Hinweis steuern
const iosHint = document.getElementById('iosHint');

if(isIOS == false && isSafari == false){
    console.log('not installed');
}

if (isIOS == true && isSafari == true) {
    console.log('iosHint fired');
    iosHint.removeAttribute("hidden");      // Safari iOS → Anleitung anzeigen
}


// 1) PWA schon "standalone"? Dann nichts anzeigen
const inStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;

// 2) Plattform kann beforeinstallprompt? (iOS hat das nicht)
let hasBIP = false;
window.addEventListener('beforeinstallprompt', (e) => {
    hasBIP = true;
    e.preventDefault();
    installBtn.hidden = false;
    installBtn.onclick = async () => {
        e.prompt();
        await e.userChoice;
        installBtn.hidden = true;
    };
});

// 3) Nach einem Tick entscheiden, was zu zeigen ist
window.addEventListener('DOMContentLoaded', () => {
    if (inStandalone) return;
    // Wenn nach kurzer Zeit kein beforeinstallprompt kam → vermutlich iOS Safari
    setTimeout(() => {
        if (!hasBIP && iosHint) iosHint.hidden = false;
    }, 300);
});
