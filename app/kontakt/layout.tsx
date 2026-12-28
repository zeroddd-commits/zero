import type { ReactNode } from "react";

export const metadata = {
  "title": {
    "absolute": "Kontakt i bezpłatna wycena odpluskwiania | ZeroPluskiew.pl"
  },
  "description": "Zadzwoń pod numer 531 774 225 lub wyślij zdjęcie owada. Pomożemy rozpoznać pluskwę, wycenimy zabieg i sprawdzimy najbliższy termin.",
  "alternates": {
    "canonical": "https://www.zeropluskiew.pl/kontakt"
  },
  "openGraph": {
    "title": "Kontakt i bezpłatna wycena odpluskwiania | ZeroPluskiew.pl",
    "description": "Zadzwoń pod numer 531 774 225 lub wyślij zdjęcie owada. Pomożemy rozpoznać pluskwę, wycenimy zabieg i sprawdzimy najbliższy termin.",
    "url": "https://www.zeropluskiew.pl/kontakt",
    "siteName": "ZeroPluskiew.pl",
    "locale": "pl_PL",
    "type": "website",
    "images": [
      "https://www.zeropluskiew.pl/images/hero.png"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Kontakt i bezpłatna wycena odpluskwiania | ZeroPluskiew.pl",
    "description": "Zadzwoń pod numer 531 774 225 lub wyślij zdjęcie owada. Pomożemy rozpoznać pluskwę, wycenimy zabieg i sprawdzimy najbliższy termin.",
    "images": [
      "https://www.zeropluskiew.pl/images/hero.png"
    ]
  }
};

export default function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
