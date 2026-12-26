(() => {
  const root = document.documentElement;
  let theme = "dark";
  try { if (localStorage.getItem("theme") === "light") theme = "light"; } catch(e) {}
  root.dataset.theme = theme;
  function init() {
    const nav = document.querySelector(".navbar");
    if (!nav) return;
    let button = nav.querySelector(".theme-toggle");
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "theme-toggle";
      nav.appendChild(button);
    }
    function refresh() {
      const dark = root.dataset.theme === "dark";
      button.textContent = dark ? "☀️" : "🌙";
      button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    refresh();
    button.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch(e) {}
      refresh();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();