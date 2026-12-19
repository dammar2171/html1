const menuToggle = document.querySelector("#menuToggle");
const menuCancel = document.querySelector("#menuCancel");
const navbar = document.querySelector("#nav-list");

const openMenu = () => {
  navbar.classList.add("active");
  menuToggle.style.display = "none";
  menuCancel.style.display = "inline-flex";
  menuToggle.setAttribute("aria-expanded", "true");
};

const closeMenu = () => {
  navbar.classList.remove("active");
  menuToggle.style.display = "inline-flex";
  menuCancel.style.display = "none";
  menuToggle.setAttribute("aria-expanded", "false");
};

menuToggle.addEventListener("click", openMenu);
menuCancel.addEventListener("click", closeMenu);

navbar.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navbar.classList.remove("active");
    menuToggle.style.display = "";
    menuCancel.style.display = "";
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

closeMenu();