(function () {
  "use strict";
  var T = window.TRANSLATIONS;

  function saved() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function save(l) { try { localStorage.setItem("lang", l); } catch (e) {} }

  function apply(lang) {
    if (!T[lang]) lang = "en";
    var d = T[lang];
    document.documentElement.setAttribute("lang", lang);
    document.title = d.title;
    var m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", d.meta_desc);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n"); if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-alt"); if (d[k]) el.setAttribute("alt", d[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria"); if (d[k]) el.setAttribute("aria-label", d[k]);
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    save(lang);
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });

  var menu = document.querySelector('[data-testid="menu"]');
  var nav = document.getElementById("nav");
  menu.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); menu.focus();
    }
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  });

  var start = saved();
  if (!T[start]) {
    var n = (navigator.language || "en").slice(0, 2);
    start = T[n] ? n : (n === "kz" ? "kk" : "en");
  }
  apply(start);
})();
