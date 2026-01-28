console.log("Setze Timeout");

setTimeout(function () {
  console.log("Timeout abgelaufen");
}, 1000);

const start = Date.now();
let i = 0;

while (Date.now() - start < 3000) {
  i++;
}

console.log("Lange laufende Schleife beendet");
