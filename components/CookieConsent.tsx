"use client";

import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

const GTM_ID = "GTM-NLH7CK67";
const KEY = "cookie-consent";
type Choice = "necessary" | "all";

function loadGoogleTagManager() {
  if (document.getElementById("google-tag-manager")) return;
  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  w.dataLayer ??= [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "google-tag-manager";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  script.onerror = () => script.remove();
  document.head.appendChild(script);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(KEY);
    } catch {
      // Przy zablokowanej pamięci pytamy ponownie po odświeżeniu.
    }
    setVisible(choice !== "all" && choice !== "necessary");
    if (choice === "all") loadGoogleTagManager();

    const open = () => setVisible(true);
    function sync(event: StorageEvent) {
      if (event.key === KEY || event.key === null) window.location.reload();
    }
    window.addEventListener("open-cookie-settings", open);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("open-cookie-settings", open);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function saveConsent(choice: Choice) {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      // Zamknięcie paska działa również bez localStorage.
    }
    setVisible(false);
    window.dispatchEvent(new Event("cookie-consent-changed"));
    if (choice === "all") loadGoogleTagManager();
    else if (document.getElementById("google-tag-manager")) window.location.reload();
  }

  if (!visible) return null;
  return (
    <section className="zp-consent" aria-label="Ustawienia plików cookies">
      <style>{`
        .zp-consent, .zp-consent * { box-sizing:border-box }
        .zp-consent {
          position:fixed; z-index:9999; inset:auto 0 0;
          background:#fff; color:#10283f;
          border-top:1px solid #d5e2ef;
          box-shadow:0 -6px 26px #10283f10;
          padding:14px max(16px,env(safe-area-inset-right))
            calc(14px + env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));
          max-height:85dvh; overflow:auto;
        }
        .zp-consent-inner {
          max-width:1216px; margin:auto; display:flex;
          align-items:center; justify-content:space-between; gap:20px;
        }
        .zp-consent-copy {display:flex; align-items:center; gap:13px}
        .zp-consent-copy svg {
          color:#1956bc; background:#edf4ff; border-radius:50%;
          padding:9px; width:42px; height:42px; flex:none;
        }
        .zp-consent p {margin:0; color:#425973; font-size:14px; line-height:1.45}
        .zp-consent strong {display:block; color:#10283f; font-size:16px; font-weight:700}
        .zp-consent-options {display:flex; gap:10px; flex:none}
        .zp-consent button {
          margin:0; min-height:44px; padding:9px 16px; border-radius:11px;
          border:1px solid #1956bc; color:#1956bc; background:#fff;
          font:inherit; font-size:14px; font-weight:600; line-height:1.25;
          cursor:pointer;
        }
        .zp-consent button:last-child {color:white; background:#1956bc}
        .zp-consent button:hover {background:#eff5ff}
        .zp-consent button:last-child:hover {background:#124598}
        .zp-consent button:focus-visible {outline:3px solid #649cff; outline-offset:2px}
        @media(min-width:768px) {
          .zp-consent {padding-right:max(224px,calc((100vw - 1216px)/2)); padding-left:max(24px,calc((100vw - 1216px)/2))}
        }
        @media(max-width:1023px) {
          .zp-consent-inner {flex-direction:column; gap:10px; align-items:stretch}
          .zp-consent-options {display:grid; grid-template-columns:1fr 1fr; gap:8px}
        }
        @media(max-width:767px) {
          .zp-consent {padding:11px 14px calc(11px + env(safe-area-inset-bottom))}
          .zp-consent-inner {max-width:560px}
          .zp-consent-copy {gap:9px; align-items:flex-start}
          .zp-consent-copy svg {width:30px; height:30px; padding:5px}
          .zp-consent p {font-size:13px; line-height:1.4}
          .zp-consent strong {display:inline; font-size:14px}
          .zp-consent button {padding:7px 3px; font-size:13px}
        }
        @media(max-width:359px) {
          .zp-consent-copy svg {display:none}
          .zp-consent button {font-size:12px}
        }
      `}</style>
      <div className="zp-consent-inner">
        <div className="zp-consent-copy">
          <Cookie aria-hidden="true" />
          <p><strong>Pliki cookies.</strong>{" "}Używamy niezbędnych cookies i za Twoją zgodą analizujemy ruch.</p>
        </div>
        <div className="zp-consent-options">
          <button type="button" onClick={() => saveConsent("necessary")}>Tylko niezbędne</button>
          <button type="button" onClick={() => saveConsent("all")}>Akceptuję wszystkie</button>
        </div>
      </div>
    </section>
  );
}
