console.log("=== DOM Selection & Manipulation ===");

// 1) Select by ID and change text
const title = document.getElementById("title");
title.textContent = "Neuer Titel";

// 2) Select by class name (HTMLCollection)
const paragraphs = document.getElementsByClassName("text");
console.log("First paragraph text:", paragraphs[0].textContent);

// 3) Select by tag name (HTMLCollection)
const listItemsByTag = document.getElementsByTagName("li");
console.log("Number of <li> elements:", listItemsByTag.length);

// 4) Select by CSS selector and change style
const firstParagraph = document.querySelector(".text");
firstParagraph.style.color = "blue";

// 5) Select all matching elements (NodeList) and change style
const allListItems = document.querySelectorAll(".list-item");
allListItems.forEach(item => {
  item.style.fontWeight = "bold";
});

// 6) Create a new element and append to DOM
const newElement = document.createElement("p");
newElement.textContent = "Dies ist ein neu hinzugefügter Absatz.";
document.body.appendChild(newElement);

// 7) Change attributes
const button = document.getElementById("clickMe");
button.setAttribute("title", "Dieser Button reagiert auf Klicks");

// 8) Add an event listener
button.addEventListener("click", () => {
  alert("Button wurde geklickt!");
});
