(() => {
  const dictionary = {
    "MERHABA, BEN":"HELLO, I'M",
    "Yazılım Mühendisliği Öğrencisi":"Software Engineering Student",
    "Teknoloji, yapay zeka ve gömülü sistemlere ilgi duyan bir yazılım mühendisliği öğrencisiyim. Geleceğin teknolojilerini geliştirmek istiyorum.":"I am a software engineering student interested in technology, artificial intelligence, and embedded systems. I want to develop the technologies of the future.",
    "Projelerimi Keşfet":"Explore My Projects",
    "Hakkımda":"About Me",
    "Projelerim":"My Projects",
    "İletişim":"Contact",
    "Yazılarım":"Blog",
    "Yazılım mühendisliği öğrencisiyim. Teknolojiye olan ilgimle birlikte kendimi geliştirmeye devam ediyorum.":"I am a software engineering student. I continue to improve myself through my interest in technology.",
    "Projelerime":"You can find my projects on",
    "ulaşabilirsiniz.":".",
    "Bana":"Contact me at",
    "adresinden ulaşabilirsiniz.":".",
    "Gizlilik Politikası":"Privacy Policy",
    "Ana Sayfa":"Home",
    "Yazılarım":"My Articles",
    "Teknoloji, yazılım ve öğrendiklerim üzerine yazdıklarım.":"Articles about technology, software, and what I learn.",
    "Yeni Bir Dönem":"A New Beginning",
    "Kendi internet sitemin yayına girişi ve kendi yapay zeka uygulamamı geliştirme serüvenim.":"Launching my personal website and my journey of developing my own AI application.",
    "Gizlilik Politikası":"Privacy Policy",
    "Ana Sayfaya Dön":"Back to Home",
    "Tüm yazılara dön":"Back to all articles",
    "Yeni yazı eklemek için:":"To add a new article:",
    "Son güncelleme: 24 Kasım 2026":"Last updated: November 24, 2026"
  };
  const reverse = Object.fromEntries(Object.entries(dictionary).map(([tr,en]) => [en,tr]));
  let lang = "tr";
  try { lang = localStorage.getItem("site-language") === "en" ? "en" : "tr"; } catch(e) {}

  function translateText() {
    document.documentElement.lang = lang === "en" ? "en" : "tr";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      const key = raw.trim();
      if (!key) continue;
      const translated = lang === "en" ? dictionary[key] : reverse[key];
      if (translated) node.nodeValue = raw.replace(key, translated);
    }
    document.querySelectorAll(".language-toggle").forEach(button => {
      button.textContent = lang === "en" ? "TR" : "EN";
      button.setAttribute("aria-label", lang === "en" ? "Switch to Turkish" : "Switch to English");
      button.title = button.getAttribute("aria-label");
    });
    const h1 = document.querySelector("h1");
    if (h1) {
      const title = h1.textContent.trim();
      if (lang === "en" && dictionary[title]) document.title = dictionary[title] + " | Lütfü Koca";
      if (lang === "tr" && reverse[title]) document.title = reverse[title] + " | Lütfü Koca";
    }
  }

  function init() {
    const nav = document.querySelector(".navbar");
    if (!nav) return;
    let button = nav.querySelector(".language-toggle");
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "language-toggle";
      button.textContent = "EN";
      nav.appendChild(button);
    }
    button.addEventListener("click", () => {
      lang = lang === "tr" ? "en" : "tr";
      try { localStorage.setItem("site-language", lang); } catch(e) {}
      translateText();
    });
    translateText();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();