console.log("=== DOM Manipulation ===");

// 1) Change element content using innerHTML
const title = document.getElementById("title");
title.innerHTML = "Neue Überschrift";

// 2) Create a new element and append it
const newParagraph = document.createElement("p");
newParagraph.textContent = "Dies ist ein neu hinzugefügter Absatz.";
document.getElementById("container").appendChild(newParagraph);

// 3) Remove an existing element using removeChild()
const oldParagraph = document.getElementById("paragraph");
oldParagraph.parentNode.removeChild(oldParagraph);

// 4) Change attributes using setAttribute()
title.setAttribute("style", "color: red; font-size: 24px;");

// 5) Insert a new element before another element
const newTitle = document.createElement("h2");
newTitle.textContent = "Unterüberschrift";
const container = document.getElementById("container");
container.insertBefore(newTitle, container.firstChild);

// 6) Clone an element and append it to the body
const clonedTitle = title.cloneNode(true);
document.body.appendChild(clonedTitle);

// 7) Change multiple classes using classList
title.classList.add("highlight", "big-title");
title.classList.remove("small-title");
