chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "SHOW_WARNING") {
    const banner = document.createElement("div");
    banner.innerText = "⚠️ Suspicious website blocked by PhishGuard!";
    banner.style.position = "fixed";
    banner.style.top = "0";
    banner.style.left = "0";
    banner.style.width = "100%";
    banner.style.backgroundColor = "red";
    banner.style.color = "white";
    banner.style.fontSize = "18px";
    banner.style.padding = "10px";
    banner.style.zIndex = "9999";
    banner.style.textAlign = "center";
    document.body.prepend(banner);
  }
});
