"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const STORAGE_KEY = "appliory_cookie_consent_v1";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "granted") {
        window.gtag?.("consent", "update", {
          ad_storage: "granted",
          ad_user_data: "granted",
          ad_personalization: "granted",
          analytics_storage: "granted",
        });
      } else if (!saved) {
        setVisible(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function respond(choice: "granted" | "denied") {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    window.gtag?.("consent", "update", {
      ad_storage: choice,
      ad_user_data: choice,
      ad_personalization: choice,
      analytics_storage: "granted",
    });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        bottom: 16,
        left: 16,
        right: 16,
        maxWidth: 520,
        zIndex: 60,
        background: "#ffffff",
        border: "1px solid var(--line)",
        borderRadius: 12,
        padding: "14px 16px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
        display: "grid",
        gap: 10,
        fontSize: 13,
        color: "var(--ink)",
      }}
    >
      <p style={{ margin: 0, lineHeight: 1.45 }}>
        Your files stay in your browser and are never uploaded. We use cookies for analytics and Google AdSense.{" "}
        <Link href="/privacy" style={{ color: "var(--accent)", textDecoration: "underline" }}>
          Privacy Policy
        </Link>
      </p>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap" }}>
        <button type="button" className="button small" onClick={() => respond("denied")}>
          Essential only
        </button>
        <button type="button" className="button small dark" onClick={() => respond("granted")}>
          Accept cookies
        </button>
      </div>
    </aside>
  );
}
