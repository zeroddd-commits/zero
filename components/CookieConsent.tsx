"use client";

import { useEffect, useState } from "react";

const GTM_ID = "GTM-NLH7CK67";

function loadGoogleTagManager() {
  if (typeof window === "undefined") return;

  if (document.getElementById("google-tag-manager")) return;

  const w = window as Window & {
    dataLayer?: Record<string, unknown>[];
  };

  w.dataLayer = w.dataLayer || [];

  w.dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  const script = document.createElement("script");

  script.id = "google-tag-manager";
  script.async = true;
  script.src =
    `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

  script.onerror = () => {
    script.remove();
  };

  document.head.appendChild(script);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");

    if (consent !== "all" && consent !== "necessary") {
      setVisible(true);
    }

    if (consent === "all") {
      loadGoogleTagManager();
    }

    const openSettings = () => setVisible(true);

    window.addEventListener(
      "open-cookie-settings",
      openSettings
    );

    return () => {
      window.removeEventListener(
        "open-cookie-settings",
        openSettings
      );
    };
  }, []);

  const saveConsent = (consent: "all" | "necessary") => {
    const previousConsent =
      localStorage.getItem("cookie-consent");

    localStorage.setItem("cookie-consent", consent);

    window.dispatchEvent(
      new Event("cookie-consent-changed")
    );

    setVisible(false);

    if (consent === "all") {
      loadGoogleTagManager();
    }

    if (
      consent === "necessary" &&
      previousConsent === "all"
    ) {
      window.location.reload();
    }
  };

  if (!visible) return null;

  return (
    <section
      aria-label="Ustawienia plików cookies"
      className="fixed bottom-24 sm:bottom-6
      left-1/2 -translate-x-1/2
      w-[calc(100%-2rem)] max-w-[420px]
      z-[9999] rounded-2xl
      border border-[#dce4ec] bg-white
      p-5 sm:p-6 shadow-[0_12px_40px_rgba(16,40,63,0.12)]
      animate-fade"
    >
      <div className="mb-3 flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0
          items-center justify-center rounded-xl
          bg-[#e8effb] text-[#1956bc]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M12 2a10 10 0 1 0 10 10
              4 4 0 0 1-4-4 4 4 0 0 1-6-6Z"
            />

            <path
              d="M8.5 8.5h.01M16 15h.01
              M12 12h.01M11 17h.01M7 14h.01"
            />
          </svg>
        </div>

        <h2
          className="text-lg font-bold
          tracking-tight text-[#10283f]"
        >
          Dbamy o Twoją prywatność
        </h2>
      </div>

      <p className="text-sm leading-relaxed text-[#475d70]">
        Używamy plików cookies, aby zapewnić prawidłowe
        działanie strony oraz, za Twoją zgodą, analizować
        ruch i ulepszać nasze usługi.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => saveConsent("necessary")}
          className="cursor-pointer rounded-xl
          border border-[#cbd5e1] bg-white px-3 py-3
          text-sm font-semibold text-[#10283f]
          transition-colors hover:bg-[#f1f5f9]"
        >
          Tylko niezbędne
        </button>

        <button
          type="button"
          onClick={() => saveConsent("all")}
          className="cursor-pointer rounded-xl
          bg-[#1956bc] px-3 py-3 text-sm
          font-semibold text-white transition-colors
          hover:bg-[#124598]"
        >
          Akceptuję wszystkie
        </button>
      </div>
    </section>
  );
}