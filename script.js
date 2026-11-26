const themeButton = document.querySelector("#theme-button");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isDarkMode = document.body.classList.toggle("dark-mode");
    themeButton.setAttribute("aria-pressed", String(isDarkMode));
    themeButton.textContent = isDarkMode ? "☀️ Toggle Theme" : "🌙 Toggle Theme";
  });
}
