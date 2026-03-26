const themeToggleButton = document.getElementById("theme-toggle");
const pageBody = document.body;
const storageKey = "nevesflix-theme";

const updateButtonLabel = (theme) => {
  const isLightTheme = theme === "light";

  themeToggleButton.textContent = isLightTheme ? "DARK" : "LIGHT";
  themeToggleButton.setAttribute("aria-pressed", String(isLightTheme));
};

const applyTheme = (theme) => {
  pageBody.setAttribute("data-theme", theme);
  localStorage.setItem(storageKey, theme);
  updateButtonLabel(theme);
};

const getPreferredTheme = () => {
  const savedTheme = localStorage.getItem(storageKey);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  return systemPrefersLight ? "light" : "dark";
};

applyTheme(getPreferredTheme());

themeToggleButton.addEventListener("click", () => {
  const currentTheme = pageBody.getAttribute("data-theme");
  const nextTheme = currentTheme === "light" ? "dark" : "light";

  applyTheme(nextTheme);
});
