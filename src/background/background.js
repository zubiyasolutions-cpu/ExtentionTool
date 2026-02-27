// src/background/background.js

console.log("Background script running...");

// Store latest chart data from any provider
let latestChartData = {
  source: null,
  ticker: null,
  meta: null,
  candles: []
};

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || !msg.type) return;

  switch (msg.type) {

    // Yahoo Finance data received
    case "YAHOO_DATA":
      latestChartData = {
        source: "yahoo",
        ticker: msg.payload.ticker,
        meta: msg.payload.meta,
        candles: msg.payload.candles
      };
      console.log("Yahoo data stored:", latestChartData);
      break;

    // Overlay requesting chart data
    case "REQUEST_CHART_DATA":
      sendResponse(latestChartData);
      break;

    default:
      console.warn("Unknown message type:", msg.type);
  }
});
