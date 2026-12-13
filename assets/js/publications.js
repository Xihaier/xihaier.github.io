"use strict";

(() => {
  const section = document.getElementById("publications");
  if (!section) return;

  const tablist = section.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panel = section.querySelector('[role="tabpanel"]');
  const entries = Array.from(panel.querySelectorAll("[data-publication]"));
  const empty = panel.querySelector(".publication-empty");
  const status = section.querySelector('[role="status"]');
  const selectedVenues = new Set(["icml", "neurips", "iclr"]);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeFilter;
  let animation;

  function activate(tab, announce = true) {
    const filter = tab.dataset.filter;
    if (filter === activeFilter) return;
    activeFilter = filter;

    let visibleCount = 0;
    entries.forEach(entry => {
      const selected = entry.dataset.publicationKind === "conference" &&
        selectedVenues.has(entry.dataset.venue);
      const visible = filter === "all" || (filter === "selected" && selected);
      entry.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    tabs.forEach(button => {
      const active = button === tab;
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    empty.hidden = filter !== "preprints";
    if (announce) {
      status.textContent = `${visibleCount} ${visibleCount === 1 ? "publication" : "publications"} shown in ${tab.textContent.toLowerCase()}.`;
    }

    if (animation) animation.cancel();
    if (announce && !reducedMotion.matches && panel.animate) {
      animation = panel.animate([{ opacity: .35 }, { opacity: 1 }], {
        duration: 160,
        easing: "ease-out"
      });
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;

      event.preventDefault();
      tabs[next].focus();
      activate(tabs[next]);
    });
  });

  activate(tabs[0], false);
  tablist.hidden = false;
})();
