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

const copyButtons = document.querySelectorAll(".copy-button");
let copiedTimeout;

function setCopied(button, isCopied) {
  button.classList.toggle("copied", isCopied);
  button.querySelector("span").textContent = isCopied ? "Copied" : "Copy";
}

async function copyCode(event) {
  const button = event.currentTarget;
  const code = button.closest(".code-block").querySelector("pre");

  await navigator.clipboard.writeText(code.textContent);
  setCopied(button, true);
  clearTimeout(copiedTimeout);
  copiedTimeout = setTimeout(() => setCopied(button, false), 2000);
}

copyButtons.forEach((button) => button.addEventListener("click", copyCode));
