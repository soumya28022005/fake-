/**
 * otp.js
 * ------------------------------------------------------------------
 * Educational Cybersecurity Simulation Only.
 * Drives the 6-box OTP input, countdown timer, and resend link on
 * otp.html. Accepts ANY 6 digits — this is a UX prop illustrating a
 * verification step, not a real one-time-password check. Nothing
 * entered here is validated against a server (there is no server),
 * stored, or transmitted anywhere.
 * ------------------------------------------------------------------
 */

(function () {
  "use strict";

  // Any values carried over from the login page are wiped the
  // moment this "sensitive" page mounts, per the safety constraints.
  window.addEventListener("DOMContentLoaded", function () {
    window.DemoState.clear();
  });

  const boxes = Array.from(document.querySelectorAll(".otp-box"));
  const errorEl = document.getElementById("otpError");
  const timerEl = document.getElementById("timer");
  const resendBtn = document.getElementById("resendBtn");
  const verifyBtn = document.getElementById("verifyBtn");

  // ---------------------------------------------------------------
  // Auto-advance / backspace-back behavior between the 6 boxes
  // ---------------------------------------------------------------
  boxes.forEach(function (box, idx) {
    box.addEventListener("input", function () {
      box.value = box.value.replace(/[^0-9]/g, "").slice(0, 1);
      box.classList.toggle("filled", box.value !== "");
      if (box.value && idx < boxes.length - 1) {
        boxes[idx + 1].focus();
      }
      errorEl.textContent = "";
    });

    box.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !box.value && idx > 0) {
        boxes[idx - 1].focus();
      }
    });

    // Support pasting a full 6-digit code at once
    box.addEventListener("paste", function (e) {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData("text");
      const digits = text.replace(/[^0-9]/g, "").slice(0, 6).split("");
      digits.forEach(function (d, i) {
        if (boxes[i]) {
          boxes[i].value = d;
          boxes[i].classList.add("filled");
        }
      });
      const nextEmpty = boxes.findIndex(function (b) { return !b.value; });
      (nextEmpty === -1 ? boxes[boxes.length - 1] : boxes[nextEmpty]).focus();
    });
  });

  // ---------------------------------------------------------------
  // Countdown timer (2:00), announced politely for screen readers
  // ---------------------------------------------------------------
  let secondsLeft = 120;

  function renderTimer() {
    const m = Math.floor(secondsLeft / 60).toString().padStart(2, "0");
    const s = (secondsLeft % 60).toString().padStart(2, "0");
    timerEl.textContent = m + ":" + s;
  }

  const intervalId = setInterval(function () {
    secondsLeft -= 1;
    if (secondsLeft <= 0) {
      secondsLeft = 0;
      clearInterval(intervalId);
      resendBtn.disabled = false;
      timerEl.textContent = "Expired";
    } else {
      renderTimer();
    }
  }, 1000);
  renderTimer();

  resendBtn.addEventListener("click", function () {
    secondsLeft = 120;
    renderTimer();
    resendBtn.disabled = true;
    errorEl.textContent = "";
    errorEl.style.color = "var(--success)";
    errorEl.textContent = "A new demo code has been \"sent\" (simulated).";
    setTimeout(function () {
      errorEl.textContent = "";
      errorEl.style.color = "";
    }, 2500);
  });

  // ---------------------------------------------------------------
  // Verify — accepts any 6 digits, then moves on to the loading page
  // ---------------------------------------------------------------
  verifyBtn.addEventListener("click", function () {
    const values = boxes.map(function (b) { return b.value; });
    const complete = values.every(function (v) { return v !== ""; });

    if (!complete) {
      errorEl.style.color = "";
      errorEl.textContent = "Enter all 6 digits to continue.";
      const firstEmpty = boxes.findIndex(function (b) { return !b.value; });
      boxes[firstEmpty >= 0 ? firstEmpty : 0].focus();
      return;
    }

    // Deliberately never validated against anything real — accepted as-is.
    window.DemoState.set("otpDigits", values.join(""));

    // Wipe immediately; nothing should linger even for the split
    // second before navigation completes.
    boxes.forEach(function (b) { b.value = ""; });
    window.DemoState.clear();

    window.location.href = "loading.html";
  });
})();
