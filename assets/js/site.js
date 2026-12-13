"use strict";

(() => {
  // Keep bookmarks to the former homepage publication section useful.
  if (document.querySelector(".home-main") && window.location.hash === "#publications") {
    window.location.replace(new URL("publications.html", window.location.href).href);
    return;
  }

  const nav = document.querySelector(".site-nav");
  const toggle = nav.querySelector(".nav-toggle");
  const links = nav.querySelector(".site-links");
  const mobile = window.matchMedia("(max-width: 640px)");

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
  }

  nav.setAttribute("data-enhanced", "");
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    links.classList.toggle("is-open", open);
  });
  links.addEventListener("click", event => {
    if (event.target.closest("a") && mobile.matches) closeMenu();
  });
  nav.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
  mobile.addEventListener("change", closeMenu);
})();
