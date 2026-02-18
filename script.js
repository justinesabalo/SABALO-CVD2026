const toggleMenu = document.querySelector(".toggle__menu");
const HeaderNav = document.querySelector(".header__nav");

toggleMenu.addEventListener("click", () => {
    toggleMenu.classList.toggle("open");
    HeaderNav.classList.toggle("open");
});