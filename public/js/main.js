const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

function toggleMenu() {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", !isOpen);
}

function closeMenu() {
  menuButton.setAttribute("aria-expanded", false);
}

menuButton.addEventListener("click", toggleMenu);
menu.addEventListener("click", closeMenu);
