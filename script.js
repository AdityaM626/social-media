"use strict";

// Preserve the existing GA4 event name and parameter.
function trackButton(name) {
  if (typeof window.gtag !== "function") return false;
  window.gtag("event", "button_click", { button_name: name });
  return true;
}

document.addEventListener("DOMContentLoaded", () => {
  const learnMore = document.getElementById("learn-more");
  const experiment = document.getElementById("experiment");
  const testEvent = document.getElementById("test-event");
  const feedback = document.getElementById("event-feedback");
  let attempts = 0;

  learnMore?.addEventListener("click", () => {
    trackButton("learn_more");
    experiment?.focus({ preventScroll: true });
    experiment?.scrollIntoView({ block: "start" });
  });

  testEvent?.addEventListener("click", () => {
    const queued = trackButton("test_event");
    attempts += 1;
    if (feedback) {
      feedback.textContent = queued
        ? "Test event queued (" + attempts + "). Check your GA4 reports to verify delivery."
        : "Analytics is unavailable. Please try again.";
    }
  });
});
