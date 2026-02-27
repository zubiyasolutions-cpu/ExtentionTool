// src/ui/overlay.js

console.log("Overlay UI loaded");

function createOverlayContainer() {
  const container = document.createElement("div");
  container.id = "stock-analysis-overlay";
  container.className = "overlay-backdrop";

  container.innerHTML = `
    <div class="overlay-panel">
      <div class="overlay-header">
        <div class="overlay-title">
          <span class="overlay-title-main">Stock Analysis</span>
          <span class="overlay-title-sub">AI-powered chart insights</span>
        </div>
        <button class="overlay-close-btn" id="overlay-close-btn">✕</button>
      </div>

      <div class="overlay-content">
        <div class="overlay-left">
          <div class="card">
            <div class="card-label">Signal</div>
            <div class="signal-main" id="signal-main">Loading...</div>
            <div class="signal-sub" id="signal-sub">Waiting for data</div>
          </div>

          <div class="card">
            <div class="card-label">Trend</div>
            <div id="trend-summary">–</div>
          </div>

          <div class="card">
            <div class="card-label">Multi-timeframe</div>
            <div id="mtf-summary">–</div>
          </div>

          <div class="card">
            <div class="card-label">Key Levels</div>
            <div id="levels-summary">–</div>
          </div>

          <div class="card">
            <div class="card-label">Indicators</div>
            <div id="indicators-summary">–</div>
          </div>

          <div class="card">
            <div class="card-label">Volume & Volatility</div>
            <div id="vv-summary">–</div>
          </div>
        </div>

        <div class="overlay-right">
          <div class="card">
            <div class="card-label">AI Explanation</div>
            <div id="ai-explanation">
              Waiting for chart data...
            </div>
          </div>

          <div class="card">
            <div class="card-label">Market Structure</div>
            <div id="market-structure">–</div>
          </div>

          <div class="card">
            <div class="card-label">Patterns</div>
            <div id="patterns">–</div>
          </div>

          <div class="card">
            <div class="card-label">Risk Assessment</div>
            <div id="risk-assessment">–</div>
          </div>

          <div class="card">
            <div class="card-label">What to Watch Next</div>
            <div id="watch-next">–</div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(container);

  const closeBtn = document.getElementById("overlay-close-btn");
  closeBtn.addEventListener("click", () => {
    container.remove();
  });
}

function populateWithChartData(data) {
  if (!data || !data.ticker || !data.candles || !data.candles.length) {
    document.getElementById("signal-main").innerText = "No data";
    document.getElementById("signal-sub").innerText = "Could not load chart data";
    return;
  }

  const { ticker, candles } = data;

  document.getElementById("signal-main").innerText = "Analysis Ready";
  document.getElementById("signal-sub").innerText = `Ticker: ${ticker} | Candles: ${candles.length}`;

  document.getElementById("trend-summary").innerText = "Trend analysis coming soon";
  document.getElementById("mtf-summary").innerText = "Multi-timeframe logic coming soon";
  document.getElementById("levels-summary").innerText = "Support/resistance coming soon";
  document.getElementById("indicators-summary").innerText = "Indicators coming soon";
  document.getElementById("vv-summary").innerText = "Volume & volatility coming soon";

  document.getElementById("ai-explanation").innerText =
    "AI explanation will be generated from these candles (backend integration next).";
  document.getElementById("market-structure").innerText = "Market structure coming soon";
  document.getElementById("patterns").innerText = "Pattern detection coming soon";
  document.getElementById("risk-assessment").innerText = "Risk model coming soon";
  document.getElementById("watch-next").innerText = "Key levels and events coming soon";
}

function requestChartData() {
  chrome.runtime.sendMessage({ type: "REQUEST_CHART_DATA" }, (response) => {
    console.log("Overlay received chart data:", response);
    populateWithChartData(response);
  });
}

function initOverlay() {
  createOverlayContainer();
  requestChartData();
}

initOverlay();
