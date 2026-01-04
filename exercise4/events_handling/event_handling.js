console.log("=== Event Handling ===");

const myButton = document.getElementById("myButton");
const myInput = document.getElementById("myInput");
const myForm = document.getElementById("myForm");
const output = document.getElementById("output");

// Button click event
myButton.addEventListener("click", function () {
  alert("Button geklickt!");
});

// Input event
myInput.addEventListener("input", function (event) {
  console.log("Benutzereingabe:", event.target.value);
  output.textContent = "Aktuelle Eingabe: " + event.target.value;
});

// Mouse events
myButton.addEventListener("mouseover", function () {
  myButton.style.backgroundColor = "yellow";
});

myButton.addEventListener("mouseout", function () {
  myButton.style.backgroundColor = "";
});

// Form submit event
myForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  alert(`Formular abgesendet mit Name: ${name}`);
});
