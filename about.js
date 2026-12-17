const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: light)");

function getSavedTheme() {
    try {
        return localStorage.getItem("theme");
    } catch (error) {
        console.warn("Theme preference could not be read.", error);
        return null;
    }
}

function saveTheme(theme) {
    try {
        localStorage.setItem("theme", theme);
    } catch (error) {
        console.warn("Theme preference could not be saved.", error);
    }
}

function applyTheme(theme) {
    root.dataset.theme = theme;
    const nextTheme = theme === "dark" ? "light" : "dark";
    themeToggle.textContent = `${nextTheme[0].toUpperCase()}${nextTheme.slice(1)} theme`;
    themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

const savedTheme = getSavedTheme();
applyTheme(savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : systemTheme.matches ? "light" : "dark");

themeToggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    saveTheme(nextTheme);
});

systemTheme.addEventListener("change", (event) => {
    if (!getSavedTheme()) {
        applyTheme(event.matches ? "light" : "dark");
    }
});

const menuToggle = document.querySelector(".menu-toggle");
const navbarLinks = document.querySelector("#navbar-links");

menuToggle.addEventListener("click", () => {
    const menuIsOpen = navbarLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(menuIsOpen));
    menuToggle.setAttribute(
        "aria-label",
        menuIsOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

navbarLinks.addEventListener("click", (event) => {
    if (event.target.matches("a") && navbarLinks.classList.contains("open")) {
        navbarLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
});

const filterButtons = document.querySelectorAll(".filter-button");
const aboutCards = document.querySelectorAll(".about-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            const isSelected = filterButton === button;
            filterButton.classList.toggle("active", isSelected);
            filterButton.setAttribute("aria-pressed", String(isSelected));
        });

        aboutCards.forEach((card) => {
            const shouldShow = selectedCategory === "all"
                || card.dataset.category === selectedCategory;
            card.classList.toggle("hidden", !shouldShow);
        });
    });
});
