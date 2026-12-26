"use client";

import { useEffect, useState } from "react";

export default function MobileCallButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("mobile-call-dismissed")) {
      return;
    }

    const timer = setTimeout(() => {
      setVisible(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setVisible(false);
    sessionStorage.setItem("mobile-call-dismissed", "true");
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50
      border-t border-[#dce4ec] bg-white/95
      px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))]
      backdrop-blur-md
      shadow-[0_-4px_24px_rgba(16,40,63,0.08)]
      md:hidden animate-slide-up"
    >
      <div className="relative">

        <button
          type="button"
          onClick={handleClose}
          aria-label="Zamknij pasek kontaktowy"
          className="absolute -right-2 -top-5 z-10
          flex h-8 w-8 cursor-pointer items-center
          justify-center rounded-full border
          border-[#dce4ec] bg-white text-[#475d70]
          shadow-md transition-colors hover:bg-gray-100"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <a
          href="tel:+48572512543"
          aria-label="Zadzwoń: 572 512 543"
          className="flex items-center justify-center gap-3
          rounded-xl bg-[#1956bc] px-4 py-3
          text-white shadow-lg shadow-blue-900/10
          transition-colors hover:bg-[#124598]
          active:scale-[0.98]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2
            19.79 19.79 0 0 1-8.63-3.07
            19.5 19.5 0 0 1-6-6
            19.79 19.79 0 0 1-3.07-8.67
            A2 2 0 0 1 4.11 2h3
            a2 2 0 0 1 2 1.72
            12.84 12.84 0 0 0 .7 2.81
            2 2 0 0 1-.45 2.11L8.09 9.91
            a16 16 0 0 0 6 6l1.27-1.27
            a2 2 0 0 1 2.11-.45
            12.84 12.84 0 0 0 2.81.7
            A2 2 0 0 1 22 16.92z" />
          </svg>

          <div className="text-center">
            <div className="text-lg font-bold leading-tight">
              572 512 543
            </div>

            <div className="mt-0.5 text-xs font-medium text-blue-100">
              Zadzwoń • Bezpłatna wycena 24/7
            </div>
          </div>
        </a>

      </div>
    </div>
  );
}