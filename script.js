// ==========================================
// WEEK 6: DARK MODE TOGGLE LOGIC
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    const themeToggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const body = document.body;

    // 1. Check local storage for saved theme preference
    const currentTheme = localStorage.getItem("theme");
    if (currentTheme === "dark") {
        body.classList.add("dark-mode");
        if (themeIcon) {
            themeIcon.className = "bi bi-sun-fill";
        }
    }

    // 2. Toggle dark mode on button click
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            body.classList.toggle("dark-mode");

            if (body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                if (themeIcon) themeIcon.className = "bi bi-sun-fill";
            } else {
                localStorage.setItem("theme", "light");
                if (themeIcon) themeIcon.className = "bi bi-moon-fill";
            }
        });
    }
});