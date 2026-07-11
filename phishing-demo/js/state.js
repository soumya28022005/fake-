/**
 * state.js
 * ------------------------------------------------------------------
 * Educational Cybersecurity Simulation Only.
 *
 * This module is the ONLY place "state" is held for this demo, and it
 * is a plain in-memory JS object living on `window`. It is:
 *   - never written to localStorage / sessionStorage / cookies
 *   - never sent over the network (no fetch/XHR/WebSocket anywhere in
 *     this project — see the CSP meta tag in every page's <head>)
 *   - reset to null whenever a "sensitive" page (OTP) mounts
 *
 * Because this is a set of static, separately-loaded HTML pages (not
 * a single-page app), memory naturally does NOT survive a full page
 * navigation — which is intentional. Nothing the user types is ever
 * carried forward, echoed back, or persisted. Pages that reference
 * "your email" or "your account" use generic placeholder copy rather
 * than any value the visitor entered.
 * ------------------------------------------------------------------
 */

window.DemoState = (function () {
  "use strict";

  // In-memory only. Intentionally not persisted anywhere.
  let _memory = {
    loginTouched: false, // whether the fake login form was interacted with
    otpDigits: null,     // array of 6 chars, discarded on OTP mount
  };

  function set(key, value) {
    _memory[key] = value;
  }

  function get(key) {
    return _memory[key];
  }

  /**
   * Wipes all in-memory values. Called on OTP page mount and again
   * before navigating away from OTP, so nothing lingers even within
   * a single tab's lifetime.
   */
  function clear() {
    _memory = { loginTouched: false, otpDigits: null };
  }

  return { set, get, clear };
})();

/**
 * Small shared helper: paints the fixed simulation banner text and
 * footer disclaimer consistently. Kept here (not duplicated logic)
 * even though the markup itself lives inline in each page for
 * resilience if a page is opened directly from disk.
 */
window.DemoConfig = Object.freeze({
  DISCLAIMER_BANNER:
    "Educational Simulation — No credentials are stored. No data leaves your browser.",
  DISCLAIMER_FOOTER:
    "Educational Cybersecurity Simulation Only. Created for Security Awareness and ML Testing.",
  BRAND: "HackSafe Portal",
});
