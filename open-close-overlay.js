let addInfBtn = document.getElementById("add-book-interface-btn");
let overlay = document.getElementById("overlay");
const form = document.getElementById("add-book-form");

function openOverlay() {
  overlay.style.display = "flex";
}
function closeOverlay() {
  overlay.style.display = "none";
  form.reset();
}

addInfBtn.addEventListener("click", () => {
  const currentDisplay = getComputedStyle(overlay).display;
  overlay.style.display =
    currentDisplay === "none" ? openOverlay() : closeOverlay();
});

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) {
    closeOverlay();
  }
});
form.addEventListener("click", (event) => {
  event.stopPropagation();
});
