import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PAGES = {
  "/":          { name: "Windy City Digest | Home",      type: "home" },
  "/articles":  { name: "Windy City Digest | Articles",  type: "articles" },
  "/events":    { name: "Windy City Digest | Events",    type: "events" },
  "/subscribe": { name: "Windy City Digest | Subscribe", type: "subscribe" },
};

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
  }, [pathname]);

  return null;
}