chrome.webRequest.onBeforeRequest.addListener(
  async (details) => {
    try {
      const resp = await fetch("http://localhost:4000/api/scan/url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: details.url })
      });

      const { verdict } = await resp.json();

      if (verdict === "BLOCK") {
        // Block navigation
        chrome.tabs.sendMessage(details.tabId, { action: "SHOW_WARNING" });
        return { cancel: true };
      }
    } catch (err) {
      console.error("PhishGuard API error:", err);
    }
  },
  { urls: ["<all_urls>"] },
  ["blocking"]
);
