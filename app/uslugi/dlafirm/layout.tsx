import type { ReactNode } from "react";

export const metadata = {
  "title": {
    "absolute": "Usuwanie pluskiew w hotelach i firmach | ZeroPluskiew.pl"
  },
  "description": "Dyskretne odpluskwianie hoteli, apartamentów, biur i kwater pracowniczych. Ustalimy zakres prac, harmonogram wizyt i wycenę dla Twojego obiektu.",
  "alternates": {
    "canonical": "https://www.zeropluskiew.pl/uslugi/dlafirm"
  },
  "openGraph": {
    "title": "Usuwanie pluskiew w hotelach i firmach | ZeroPluskiew.pl",
    "description": "Dyskretne odpluskwianie hoteli, apartamentów, biur i kwater pracowniczych. Ustalimy zakres prac, harmonogram wizyt i wycenę dla Twojego obiektu.",
    "url": "https://www.zeropluskiew.pl/uslugi/dlafirm",
    "siteName": "ZeroPluskiew.pl",
    "locale": "pl_PL",
    "type": "website",
    "images": [
      "https://www.zeropluskiew.pl/images/hero.png"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Usuwanie pluskiew w hotelach i firmach | ZeroPluskiew.pl",
    "description": "Dyskretne odpluskwianie hoteli, apartamentów, biur i kwater pracowniczych. Ustalimy zakres prac, harmonogram wizyt i wycenę dla Twojego obiektu.",
    "images": [
      "https://www.zeropluskiew.pl/images/hero.png"
    ]
  }
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
