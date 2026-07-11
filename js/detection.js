/**
 * detection.js
 * ------------------------------------------------------------------
 * Educational Cybersecurity Simulation Only.
 * Renders the feature-importance breakdown on result.html using
 * FIXED demo values — deliberately not randomized — so every run of
 * the demo shows identical, reproducible numbers for presentation
 * purposes. Nothing here is computed from real user input.
 * ------------------------------------------------------------------
 */

(function () {
  "use strict";

  // Fixed demo dataset. Order = display order (highest impact first).
  const FEATURES = [
    {
      name: "URL Length",
      weight: 92,
      note: "Unusually long URLs are often used to obscure the real destination or bury a lookalike domain.",
    },
    {
      name: "HTTPS Missing",
      weight: 88,
      note: "The absence of a valid TLS certificate is a strong signal the page isn't legitimately operated.",
    },
    {
      name: "Domain Age",
      weight: 81,
      note: "Domains registered very recently are disproportionately used in short-lived phishing campaigns.",
    },
    {
      name: "Suspicious Characters",
      weight: 74,
      note: "Look-alike characters (e.g. 'rn' for 'm', digit/letter swaps) are used to mimic trusted brand names.",
    },
    {
      name: "IP-based URL",
      weight: 69,
      note: "Links that point to a raw IP address instead of a domain name rarely belong to a real bank.",
    },
    {
      name: "Subdomain Count",
      weight: 58,
      note: "Excess subdomains (e.g. login.secure.shieldbank.evil.com) are a common trick to disguise the true host.",
    },
    {
      name: "Entropy Score",
      weight: 51,
      note: "High randomness in the URL string is typical of auto-generated phishing infrastructure.",
    },
    {
      name: "Special Symbols",
      weight: 43,
      note: "An unusual density of symbols like '@', '-', or '%' can indicate URL obfuscation.",
    },
  ];

  const listEl = document.getElementById("featureList");

  FEATURES.forEach(function (feature, idx) {
    const row = document.createElement("div");
    row.className = "animate-in";
    row.style.animationDelay = (idx * 60) + "ms";

    row.innerHTML =
      '<div class="flex items-center justify-between mb-1.5">' +
        '<span class="text-sm font-medium">' + feature.name + '</span>' +
        '<span class="font-mono text-xs text-[color:var(--text-muted)]">' + feature.weight + '%</span>' +
      '</div>' +
      '<div class="feature-track" role="img" aria-label="' + feature.name + ' contributes ' + feature.weight + ' percent">' +
        '<div class="feature-fill bar-animated" style="width:' + feature.weight + '%; animation-delay:' + (150 + idx * 80) + 'ms;"></div>' +
      '</div>' +
      '<p class="text-xs text-[color:var(--text-faint)] mt-1.5 max-w-2xl">' + feature.note + '</p>';

    listEl.appendChild(row);
  });
})();
