/**
 * loading.js
 * ------------------------------------------------------------------
 * Educational Cybersecurity Simulation Only.
 * Purely cosmetic: animates a progress bar and a short "pipeline
 * step" checklist over ~3 seconds, then auto-navigates to the
 * detection result page. No computation actually happens here —
 * the numbers on result.html are fixed demo values, defined in
 * detection.js, so results are identical across every run.
 * ------------------------------------------------------------------
 */

(function () {
  "use strict";

  const fill = document.getElementById("progressFill");
  const pct = document.getElementById("progressPct");
  const label = document.getElementById("statusLabel");
  const steps = Array.from(document.querySelectorAll("#stepList li"));

  const DURATION_MS = 3000;
  const start = performance.now();

  const labels = [
    "Verifying account…",
    "Analyzing request…",
    "Cross-checking with detection model…",
  ];

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / DURATION_MS, 1);
    const percent = Math.round(progress * 100);

    fill.style.width = percent + "%";
    pct.textContent = percent + "%";

    if (percent < 100) {
      label.textContent = labels[Math.min(Math.floor(progress * labels.length), labels.length - 1)];
    }

    // Light up pipeline steps as we cross their thresholds
    steps.forEach(function (li) {
      const stepIdx = Number(li.dataset.step);
      const threshold = (stepIdx + 1) / (steps.length + 1);
      if (progress >= threshold) {
        li.classList.remove("opacity-30");
        li.classList.add("text-cyan-300");
      }
    });

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      label.textContent = "Analysis complete";
      setTimeout(function () {
        window.location.href = "result.html";
      }, 350);
    }
  }

  requestAnimationFrame(tick);
})();
