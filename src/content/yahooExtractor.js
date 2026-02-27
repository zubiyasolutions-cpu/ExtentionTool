// src/content/yahooExtractor.js

console.log("Yahoo Extractor Loaded");

// Detect ticker from URL
function getTicker() {
  const match = window.location.pathname.match(/quote\/([^/?]+)/);
  return match ? match[1].toUpperCase() : null;
}

// Detect timeframe from Yahoo UI
function getTimeframe() {
  const activeBtn = document.querySelector('button[aria-pressed="true"]');
  if (!activeBtn) return "1D";

  const text = activeBtn.innerText.trim();
  return text || "1D";
}

// Build Yahoo Finance JSON URL
function buildYahooURL(ticker, range = "1mo", interval = "1d") {
  return `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?range=${range}&interval=${interval}`;
}

// Fetch JSON candles
async function fetchYahooData(ticker) {
  const url = buildYahooURL(ticker);

  try {
    const response = await fetch(url);
    const json = await response.json();

    const result = json.chart?.result?.[0];
    if (!result) return null;

    const timestamps = result.timestamp;
    const indicators = result.indicators?.quote?.[0];

    if (!timestamps || !indicators) return null;

    const candles = timestamps.map((t, i) => ({
      time: t * 1000,
      open: indicators.open[i],
      high: indicators.high[i],
      low: indicators.low[i],
      close: indicators.close[i],
      volume: indicators.volume[i]
    }));

    return {
      ticker,
      meta: result.meta,
      candles
    };

  } catch (err) {
    console.error("Yahoo fetch error:", err);
    return null;
  }
}

// Send data to background script
function sendToBackground(data) {
  chrome.runtime.sendMessage({
    type: "YAHOO_DATA",
    payload: data
  });
}

// Main function
async function runYahooExtractor() {
  const ticker = getTicker();
  if (!ticker) return;

  const data = await fetchYahooData(ticker);
  if (!data) return;

  sendToBackground(data);
}

// Run AFTER Yahoo Finance fully loads
window.addEventListener("load", runYahooExtractor);
