console.log("Script started");

// Scenario A: When the script is loaded with 'defer', the DOM is already parsed here.
const msg = document.getElementById("message");
if (msg) {
  msg.textContent = "Text durch JavaScript geändert (defer).";
  console.log("Changed #message using defer behavior");
}

// Scenario B: Works even if the script is NOT deferred.
document.addEventListener("DOMContentLoaded", function () {
  const msg2 = document.getElementById("message2");
  if (msg2) {
    msg2.textContent = "Text durch JavaScript geändert (DOMContentLoaded).";
    console.log("Changed #message2 using DOMContentLoaded");
  }
});
