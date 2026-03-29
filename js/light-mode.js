const THEME_STORAGE_KEY = "netflix-theme";
const LIGHT_THEME_CLASS = "light-theme";

const themeToggleButton = document.querySelector(".theme-toggle");

function applyTheme(theme) {
    const isLightTheme = theme === "light";

    document.body.classList.toggle(LIGHT_THEME_CLASS, isLightTheme);
    themeToggleButton.setAttribute("aria-pressed", String(isLightTheme));
    themeToggleButton.setAttribute(
        "aria-label",
        isLightTheme ? "Ativar tema escuro (lua)" : "Ativar tema claro (sol)"
    );
}

function getInitialTheme() {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (storedTheme === "light" || storedTheme === "dark") {
        return storedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

let activeTheme = getInitialTheme();
applyTheme(activeTheme);

themeToggleButton.addEventListener("click", () => {
    activeTheme = activeTheme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
    applyTheme(activeTheme);
});
