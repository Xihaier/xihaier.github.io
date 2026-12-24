"use strict";

(() => {
  document.querySelectorAll("[data-copy-target]").forEach(button => {
    const code = document.getElementById(button.dataset.copyTarget);
    if (!code) return;
    const status = document.getElementById("copy-status");
    const label = button.textContent;

    button.addEventListener("click", async () => {
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(code.textContent);
          copied = true;
        }
      } catch (_) {
        // Continue with selection-based copying when clipboard access is denied.
      }

      if (!copied) {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        try { copied = document.execCommand("copy"); } catch (_) {}
      }

      if (copied) {
        if (status) status.textContent = "BibTeX copied to clipboard.";
        button.textContent = "Copied";
      } else {
        const message = "Citation selected. Press Ctrl+C (Windows/Linux) or Command+C (Mac) to copy.";
        if (status) status.textContent = message;
        else button.textContent = "Citation selected";
      }
      window.setTimeout(() => { button.textContent = label; }, 1800);
    });
  });
})();
