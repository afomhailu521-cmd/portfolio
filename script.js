const themeInputs = document.querySelectorAll("#dark");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.dataset.theme = theme;
  themeInputs.forEach((input) => {
    input.checked = isDark;
  });
}

const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = savedTheme || "light";
applyTheme(preferredTheme);

themeInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const theme = input.checked ? "dark" : "light";
    applyTheme(theme);
    localStorage.setItem("portfolio-theme", theme);
  });
});
