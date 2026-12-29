import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PAGES = {
  "/":          { name: "Windy City Digest | Home",      type: "home" },
  "/articles":  { name: "Windy City Digest | Articles",  type: "articles" },
  "/events":    { name: "Windy City Digest | Events",    type: "events" },
  "/subscribe": { name: "Windy City Digest | Subscribe", type: "subscribe" },
  "/articles/logan-square-repaving": { name: "Windy City Digest | Article | Logan Square Repaving", type: "article" },   // ← add this line
};

function trackPageView(attempt = 0) {
  if (window._satellite && window._satellite.track) {
    window._satellite.track("page_view");
  } else if (attempt < 20) {
    setTimeout(() => trackPageView(attempt + 1), 250);
  }
}

export default function AdobeDataLayer() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGES[pathname] || {
      name: `Windy City Digest | ${pathname}`,
      type: "other",
    };

    window.digitalData = window.digitalData || {};
    window.digitalData.page = {
      pageName: page.name,
      pageType: page.type,
      pageURL: window.location.href,
      referrer: document.referrer,
    };

    trackPageView();
  }, [pathname]);

  return null;
}