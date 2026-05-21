const root = document.documentElement;

function loadTheme() {
  const theme = localStorage.getItem("theme") || "light";
  root.setAttribute("data-theme", theme);
}

function toggleTheme() {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";

  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
}

document.addEventListener("DOMContentLoaded", loadTheme);