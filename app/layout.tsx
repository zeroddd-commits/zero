import IntroPluskwa from "./IntroPluskwa";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "./ScrollToTop";
import CookieConsent from "@/components/CookieConsent";
import MobileCallButton from "@/components/MobileCallButton";
import KontaktChat from "./KontaktChat";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

const siteUrl = "https://www.zeropluskiew.pl";

const cities = [
  "Stalowa Wola",
  "Nisko",
  "Rzeszów",
  "Lublin",
  "Ostrowiec Świętokrzyski",
  "Kraśnik",
  "Tarnobrzeg",
  "Sandomierz",
  "Leżajsk",
  "Biłgoraj",
];

// Miasta określają obszar dojazdu jednej firmy.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": siteUrl + "/#firma",
  name: "ZeroPluskiew.pl",
  url: siteUrl + "/",
  telephone: "+48531774225",
  image: siteUrl + "/images/hero.png",
  description: "Usuwanie pluskiew w mieszkaniach, domach i hotelach.",
  areaServed: cities.map((name) => ({
    "@type": "City",
    name,
    containedInPlace: { "@type": "Country", name: "Polska" },
  })),
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Usuwanie pluskiew i odpluskwianie | ZeroPluskiew.pl",
    template: "%s | ZeroPluskiew.pl",
  },

  description:
    "Skuteczne usuwanie pluskiew w Rzeszowie, Stalowej Woli, Lublinie i okolicach. Dyskretna dezynsekcja mieszkań, domów i hoteli. Bezpłatna wycena 24/7.",

  applicationName: "ZeroPluskiew.pl",

  authors: [
    {
      name: "ZeroPluskiew.pl",
    },
  ],

  creator: "ZeroPluskiew.pl",
  publisher: "ZeroPluskiew.pl",

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "ZeroPluskiew.pl",

    title: "Skuteczne usuwanie pluskiew | ZeroPluskiew.pl",

    description:
      "Odpluskwianie mieszkań, domów i hoteli. Szybkie terminy, dyskretna obsługa i bezpłatna wycena telefoniczna.",

    images: [
      {
        url: "/images/hero.png",
        width: 1199,
        height: 1312,
        alt: "ZeroPluskiew.pl – usuwanie pluskiew",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Skuteczne usuwanie pluskiew | ZeroPluskiew.pl",

    description:
      "Profesjonalne zwalczanie pluskiew domowych. Bezpłatna wycena, dyskretna obsługa i kontakt 24/7.",

    images: ["/images/hero.png"],
  },

  category: "Dezynsekcja",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col
        pb-[env(safe-area-inset-bottom)] md:pb-0"
      >
        <IntroPluskwa />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <ScrollToTop />

        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />

        <MobileCallButton />

        <KontaktChat />

        <CookieConsent />
      </body>
    </html>
  );
}
