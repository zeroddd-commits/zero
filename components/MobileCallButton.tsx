"use client";

import { useEffect, useState } from "react";
import { Phone, X } from "lucide-react";

const DISMISSED = "mobile-call-dismissed";
const DELAY = 5000;

export default function MobileCallButton() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    try {
      if (sessionStorage.getItem(DISMISSED) === "true") return;
    } catch {
      // Nadal można zamknąć pasek w bieżącym widoku.
    }

    let timer: number | undefined;
    function hide() {
      window.clearTimeout(timer);
      setVisible(false);
    }
    function schedule() {
      hide();
      timer = window.setTimeout(() => setVisible(true), DELAY);
    }
    window.addEventListener("open-cookie-settings", hide);
    window.addEventListener("cookie-consent-changed", schedule);
    try {
      const choice = localStorage.getItem("cookie-consent");
      if (choice === "all" || choice === "necessary") schedule();
    } catch {
      // Czekamy na zdarzenie z CookieConsent.
    }
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("open-cookie-settings", hide);
      window.removeEventListener("cookie-consent-changed", schedule);
    };
  }, [dismissed]);

  function close() {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISSED, "true");
    } catch {
      // Stan React wystarcza do zamknięcia paska.
    }
  }

  if (!visible || dismissed) return null;
  return (
    <aside className="zp-callbar" aria-label="Kontakt telefoniczny">
      <style>{`
        .zp-callbar {display:none}
        @media(max-width:767px) {
          .zp-callbar {
            position:fixed; z-index:50; left:12px; right:12px;
            bottom:calc(10px + env(safe-area-inset-bottom));
            display:flex; align-items:center; max-width:480px; margin:auto;
            border-radius:16px; background:#1956bc; color:white;
            box-shadow:0 6px 22px #10283f38; padding-right:6px;
          }
          .zp-callbar a {
            display:flex; align-items:center; justify-content:center;
            gap:12px; flex:1; min-height:60px; padding:6px;
            color:white; text-decoration:none; border-radius:16px;
          }
          .zp-callbar strong {display:block; font-size:18px; line-height:1.25; font-weight:700}
          .zp-callbar small {display:block; font-size:12px; line-height:1.45; color:#edf5ff}
          .zp-callbar button {
            display:grid; place-items:center; flex:none; width:44px; height:44px;
            border:0; border-radius:12px; background:#ffffff1a; color:white; cursor:pointer;
          }
          .zp-callbar :is(a,button):focus-visible {outline:2px solid white; outline-offset:-4px}
          body:has(.zp-consent,dialog[open],[aria-modal="true"]:not([aria-hidden="true"]),input:focus,textarea:focus,select:focus) .zp-callbar {display:none}
          @media(prefers-reduced-motion:no-preference) {
            .zp-callbar {animation:zpCallUp .22s ease-out}
            @keyframes zpCallUp {from {transform:translateY(12px); opacity:0}}
          }
        }
      `}</style>
      <a href="tel:+48531774225" aria-label="Zadzwoń pod numer 531 774 225">
        <Phone size={22} aria-hidden="true" />
        <span>
          <strong>531 774 225</strong>
          <small>Zadzwoń · Bezpłatna wycena 24/7</small>
        </span>
      </a>
      <button type="button" onClick={close} aria-label="Zamknij pasek kontaktowy">
        <X size={20} aria-hidden="true" />
      </button>
    </aside>
  );
}
