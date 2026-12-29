// Mobile navigation
const header = document.querySelector(".site-header");
const menuToggle = header.querySelector(".menu-toggle");
const mobileLayout = window.matchMedia("(max-width: 60rem)");

function isMenuOpen() {
  return menuToggle.getAttribute("aria-expanded") === "true";
}

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!isMenuOpen());
});

header.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isMenuOpen()) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

mobileLayout.addEventListener("change", () => setMenuOpen(false));

// Collapse the links only once the controls are working.
header.classList.add("menu-ready");
