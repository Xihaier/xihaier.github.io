"use strict";

// Video replaces multi-megabyte GIFs. Fetch and animate only near the viewport.
(() => {
  const videos = Array.from(document.querySelectorAll(".figure-animation"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set();

  function update(video) {
    if (!visible.has(video) || document.hidden) {
      video.pause();
      return;
    }
    const source = video.querySelector("source[data-src]");
    if (source) {
      source.src = source.dataset.src;
      source.removeAttribute("data-src");
      video.load();
    }
    if (reducedMotion.matches) { video.pause(); return; }
    video.play().catch(() => { video.controls = true; });
  }

  if (!("IntersectionObserver" in window)) {
    videos.forEach(video => {
      const source = video.querySelector("source[data-src]");
      source.src = source.dataset.src;
      video.controls = true;
      video.load();
    });
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
      update(entry.target);
    });
  }, { rootMargin: "100px" });
  videos.forEach(video => observer.observe(video));
  function refresh() { videos.forEach(update); }
  document.addEventListener("visibilitychange", refresh);
  reducedMotion.addEventListener("change", () => {
    videos.forEach(video => { video.controls = reducedMotion.matches; });
    refresh();
  });
  videos.forEach(video => { video.controls = reducedMotion.matches; });
  document.querySelectorAll(".application-gallery video").forEach(video => {
    const showControls = () => { video.controls = true; };
    const hideControls = () => {
      if (!reducedMotion.matches && !video.paused && !video.matches(":focus-within")) {
        video.controls = false;
      }
    };
    video.addEventListener("pointerenter", showControls);
    video.addEventListener("pointerdown", showControls);
    video.addEventListener("focusin", showControls);
    video.addEventListener("pointerleave", event => {
      if (event.pointerType !== "touch") hideControls();
    });
    video.addEventListener("focusout", hideControls);
  });
})();
