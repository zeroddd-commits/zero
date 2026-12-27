"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // Pozostaw przewijanie do konkretnej sekcji
    if (window.location.hash) {
      return;
    }

    // Zwykłe przejście na inną podstronę
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}