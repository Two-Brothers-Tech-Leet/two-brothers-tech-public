import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const API_URL =
  "https://two-brothers-tech-backend.onrender.com/api/public/website-visits";

const VISITOR_KEY = "tbt_analytics_visitor_id";

function getVisitorId(): string | null {
  try {
    let visitorId = localStorage.getItem(VISITOR_KEY);

    if (!visitorId) {
      visitorId = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, visitorId);
    }

    return visitorId;
  } catch {
    return null;
  }
}

export default function WebsiteAnalyticsTracker() {
  const location = useLocation();
  const lastTrackedKey = useRef<string | null>(null);

  useEffect(() => {
    if (lastTrackedKey.current === location.key) return;

    lastTrackedKey.current = location.key;

    const visitorId = getVisitorId();

    if (!visitorId) return;

    let referrerDomain: string | null = null;

    try {
      if (document.referrer) {
        referrerDomain = new URL(document.referrer).hostname || null;
      }
    } catch {
      referrerDomain = null;
    }

    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        visitorId,
        pagePath: location.pathname,
        referrerDomain,
      }),
      keepalive: true,
      credentials: "omit",
    }).catch(() => {
      // Analytics must never interrupt website navigation.
    });
  }, [location.key, location.pathname]);

  return null;
}