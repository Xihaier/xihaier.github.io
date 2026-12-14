"use strict";

(async () => {
  const showcase = document.querySelector(".paper-showcase");
  if (!showcase || window.location.hash === "#publications") return;

  const stage = showcase.querySelector(".showcase-stage");
  const controls = showcase.querySelector(".showcase-controls");
  const count = showcase.querySelector(".showcase-count");
  const rotationButton = showcase.querySelector("[data-showcase-rotation]");
  const status = showcase.querySelector(".showcase-status");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const allowedVenues = new Set(["icml", "neurips", "iclr"]);
  const interval = 3500;

  try {
    // Read the same entry metadata and resource links used by the Selected tab.
    // A template keeps the source page's scripts and images inert.
    const response = await fetch(new URL("publications.html", document.baseURI));
    if (!response.ok) throw new Error("Publications could not be loaded");
    const source = document.createElement("template");
    source.innerHTML = await response.text();
    const entries = Array.from(source.content.querySelectorAll("[data-publication]"))
      .filter(entry => entry.dataset.publicationKind === "conference" &&
        allowedVenues.has(entry.dataset.venue));
    if (!entries.length) return;

    function resourceURL(value) {
      if (!value) return null;
      const url = new URL(value, response.url);
      return ["http:", "https:"].includes(url.protocol) ? url.href : null;
    }

    const slides = entries.map((entry, index) => {
      const title = entry.querySelector(".paper-title").textContent.trim();
      const venue = entry.querySelectorAll(".paper-authors")[1].textContent.trim();
      const slide = document.createElement("article");
      slide.className = "showcase-slide";
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", `${index + 1} of ${entries.length}`);

      const thumbnail = entry.querySelector("img");
      const imageURL = resourceURL(thumbnail?.getAttribute("src"));
      if (imageURL) {
        const image = document.createElement("img");
        image.className = "showcase-thumbnail";
        image.dataset.src = imageURL;
        image.alt = ""; // The neighboring heading identifies this thumbnail.
        image.width = 180;
        image.height = 120;
        image.loading = "lazy";
        slide.append(image);
      } else {
        slide.classList.add("showcase-slide-text-only");
      }

      const copy = document.createElement("div");
      copy.className = "showcase-copy";
      const badge = document.createElement("span");
      badge.className = "showcase-venue";
      badge.textContent = venue;
      const heading = document.createElement("h3");
      heading.textContent = title;
      const links = document.createElement("div");
      links.className = "showcase-links";
      const resources = new Map(Array.from(entry.querySelectorAll("a"), link => [
        link.textContent.replace(/[\[\]]/g, "").trim().toLowerCase(),
        resourceURL(link.getAttribute("href"))
      ]));
      for (const [key, label] of [["project page", "Project Page"], ["paper", "Paper"], ["code", "Code"]]) {
        if (!resources.get(key)) continue;
        const link = document.createElement("a");
        link.href = resources.get(key);
        link.textContent = label;
        links.append(link);
      }
      copy.append(badge, heading, links);
      slide.append(copy);
      slide.hidden = index !== 0;
      slide.inert = index !== 0;
      slide.setAttribute("aria-hidden", String(index !== 0));
      return slide;
    });
    stage.replaceChildren(...slides);
    showcase.setAttribute("aria-roledescription", "carousel");

    let current = 0;
    let timer;
    let animation;
    let hovered = showcase.matches(":hover");
    let paused = reducedMotion.matches;

    function schedule() {
      window.clearTimeout(timer);
      if (paused || hovered || document.hidden || showcase.contains(document.activeElement)) return;
      timer = window.setTimeout(() => showSlide(current + 1, true), interval);
    }

    function loadThumbnail(index) {
      const image = slides[index].querySelector("img[data-src]");
      if (!image) return;
      image.loading = "eager";
      image.decoding = "async";
      image.src = image.dataset.src;
      image.removeAttribute("data-src");
    }

    function showSlide(index, automatic = false) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === current;
        slide.hidden = !active;
        slide.inert = !active;
        slide.setAttribute("aria-hidden", String(!active));
      });
      count.textContent = `${current + 1} / ${slides.length}`;
      if (!automatic) {
        status.textContent = `Paper ${current + 1} of ${slides.length}: ${slides[current].querySelector("h3").textContent}`;
      }
      if (animation) animation.cancel();
      if (!reducedMotion.matches && slides[current].animate) {
        animation = slides[current].animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 450,
          easing: "ease-in-out"
        });
      }
      // Warm only the next thumbnail, keeping initial loading small.
      loadThumbnail(current);
      loadThumbnail((current + 1) % slides.length);
      schedule();
    }

    function updateRotationButton() {
      rotationButton.dataset.paused = String(paused);
      const label = paused ? "Start automatic rotation" : "Pause automatic rotation";
      rotationButton.setAttribute("aria-label", label);
      rotationButton.title = label;
    }

    count.textContent = `1 / ${slides.length}`;
    if (slides.length < 2) return;
    controls.hidden = false;
    updateRotationButton();
    showcase.querySelector("[data-showcase-previous]").addEventListener("click", () => showSlide(current - 1));
    showcase.querySelector("[data-showcase-next]").addEventListener("click", () => showSlide(current + 1));
    rotationButton.addEventListener("click", () => {
      paused = !paused;
      updateRotationButton();
      schedule();
    });
    showcase.addEventListener("mouseenter", () => { hovered = true; schedule(); });
    showcase.addEventListener("mouseleave", () => { hovered = false; schedule(); });
    showcase.addEventListener("focusin", schedule);
    showcase.addEventListener("focusout", () => window.setTimeout(schedule, 0));
    document.addEventListener("visibilitychange", schedule);
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) paused = true;
      updateRotationButton();
      schedule();
    });
    // Warm the next thumbnail before starting rotation on page load.
    loadThumbnail(0);
    loadThumbnail(1);
    showcase.dataset.carouselReady = "true";
    schedule();
  } catch (_) {
    // Keep the useful static featured card if fetch or JavaScript support fails.
  }
})();
