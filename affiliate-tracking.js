/* ToolPilot affiliate click events for Google Tag Manager.
   Sends provider and page context only; never sends search queries or personal data. */
(function () {
  window.dataLayer = window.dataLayer || [];
  import('./firebase-tracking.js').catch(function (error) { console.warn('ToolPilot Firebase tracking unavailable:', error); });

  const providers = [
    { host: "hostg.xyz", name: "Hostinger" },
    { host: "elementor.com", name: "Elementor" },
    { host: "fliki.ai", name: "Fliki" },
    { host: "mtr.cool", name: "Metricool" },
    { host: "systeme.io", name: "systeme.io" },
    { host: "buildyai.com", name: "Buildy.ai" },
    { host: "buildy.ai", name: "Buildy.ai" },
    { host: "get.descript.com", name: "Descript" },
    { host: "descript.com", name: "Descript" }
  ];

  function findAnchor(event) {
    if (typeof event.composedPath === "function") {
      const anchor = event.composedPath().find(function (node) {
        return node instanceof HTMLAnchorElement && node.href;
      });
      if (anchor) return anchor;
    }

    const target = event.target;
    if (target && typeof target.closest === "function") {
      return target.closest("a[href]");
    }
    return null;
  }

  document.addEventListener("click", function (event) {
    const link = findAnchor(event);
    if (!link) return;

    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (error) {
      return;
    }

    const provider = providers.find(function (item) {
      return url.hostname === item.host || url.hostname.endsWith("." + item.host);
    });
    if (!provider) return;

    window.dataLayer.push({
      event: "toolpilot_affiliate_click",
      affiliate_partner: provider.name,
      affiliate_destination: url.hostname,
      affiliate_link_text: (link.textContent || "").trim().slice(0, 100),
      page_path: window.location.pathname
    });
  }, true);
})();
