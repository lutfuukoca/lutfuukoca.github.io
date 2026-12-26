// Tema tercihi: koyu varsayılan, tarayıcıda saklanır.
(() => {
    const root = document.documentElement;
    let theme = "dark";
    try {
        if (localStorage.getItem("theme") === "light") theme = "light";
    } catch (_) {}
    root.dataset.theme = theme;

    document.addEventListener("DOMContentLoaded", () => {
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
            button.setAttribute("aria-label", dark ? "Açık moda geç" : "Koyu moda geç");
            button.title = dark ? "Açık moda geç" : "Koyu moda geç";
        }
        refresh();
        button.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            root.dataset.theme = next;
            try { localStorage.setItem("theme", next); } catch (_) {}
            refresh();
        });
    });
})();
