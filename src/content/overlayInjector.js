// src/content/overlayInjector.js

console.log("Overlay injector loaded");

function injectOverlay() {
  // Avoid double-inject
  if (document.getElementById("stock-analysis-overlay-root")) return;

  const iframe = document.createElement("iframe");
  iframe.id = "stock-analysis-overlay-root";
  iframe.style.position = "fixed";
  iframe.style.top = "0";
  iframe.style.left = "0";
  iframe.style.width = "100vw";
  iframe.style.height = "100vh";
  iframe.style.border = "none";
  iframe.style.zIndex = "999999";
  iframe.style.background = "transparent";
  iframe.style.pointerEvents = "none"; // UI inside iframe will handle events

  document.body.appendChild(iframe);

  const overlayUrl = chrome.runtime.getURL("ui/overlay.html");
  iframe.src = overlayUrl;
}

function onKeyDown(e) {
  // For now: press "A" to open analysis overlay
  if (e.key === "a" || e.key === "A") {
    injectOverlay();
  }
}

window.addEventListener("keydown", onKeyDown);
console.log("Press 'A' to open Stock Analysis Overlay");
