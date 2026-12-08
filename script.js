const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const bagCount = document.querySelector(".bag-count");
const toast = document.querySelector(".toast");

let count = 0;
let toastTimer;

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    bagCount.textContent = String(count);

    toast.textContent = `${button.dataset.product} added to bag`;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 1800);
  });
});
