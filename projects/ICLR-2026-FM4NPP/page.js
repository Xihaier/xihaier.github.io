"use strict";
const button = document.getElementById("copy-citation");
const status = document.getElementById("copy-status");
button.addEventListener("click", async () => {
  const code = document.getElementById("bibtex-code");
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(code.textContent);
    status.textContent = "BibTeX copied to clipboard.";
    button.textContent = "Copied";
    window.setTimeout(() => { button.textContent = "Copy BibTeX"; }, 1800);
  } catch (_) {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "Citation selected. Press Ctrl+C (Windows/Linux) or Command+C (Mac) to copy.";
  }
});
