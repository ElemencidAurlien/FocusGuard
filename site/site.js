(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");
  const stored = localStorage.getItem("focusguard-theme");
  const theme = stored === "light" || stored === "dark"
    ? stored
    : (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  function applyTheme(next) {
    root.dataset.theme = next;
    localStorage.setItem("focusguard-theme", next);
    if (toggle) toggle.setAttribute("aria-pressed", String(next === "light"));
    if (icon) icon.textContent = next === "dark" ? "☾" : "☀";
    if (label) label.textContent = next === "dark" ? "Light mode" : "Dark mode";
    const color = next === "dark" ? "#071522" : "#effbfc";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  }

  applyTheme(theme);
  toggle?.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  const mascot = document.getElementById("miku-button");
  mascot?.addEventListener("click", () => {
    const next = mascot.textContent.trim() === "uwu" ? "meow" : "uwu";
    mascot.textContent = next;
    mascot.setAttribute("aria-label", "Miku says " + next);
  });
})();
