import type { Metadata } from "next";

import Hero from "@/components/komponenty/stalowawola/Hero";
import WhyUsSection from "@/components/komponenty/stalowawola/WhyUsSection";
import TextSeo from "@/components/komponenty/stalowawola/TextSeo";
import Metody from "@/components/komponenty/stalowawola/Metody";
import MethodsSection from "@/components/komponenty/stalowawola/MethodsSection";
import Whyus2 from "@/components/komponenty/stalowawola/Whyus2";
import SafetySection from "@/components/komponenty/stalowawola/SafetySection";
import Seo from "@/components/komponenty/stalowawola/seo";
import FAQ from "@/components/komponenty/stalowawola/faq";

// SEO – Stalowa Wola
const url = "https://www.zeropluskiew.pl/pluskwy/stalowawola";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Stalowej Woli | ZeroPluskiew.pl";

const description =
  "Odpluskwianie mieszkań i domów w Stalowej Woli i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Stalowej Woli – od 400 zł za zabieg",

  description,

  alternates: {
    canonical: url,
  },

  openGraph: {
    title: socialTitle,
    description,
    url,
    siteName: "ZeroPluskiew.pl",
    locale: "pl_PL",
    type: "website",

    images: [
      {
        url: image,
        width: 1199,
        height: 1312,
        alt: "Usuwanie pluskiew w Stalowej Woli",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description,
    images: [image],
  },
};

// PODSTRONA – STALOWA WOLA
export default function Page() {
  return (
    <>
      <Hero />
      <WhyUsSection />
      <TextSeo />
      <Metody />
      <MethodsSection />
      <Whyus2 />
      <SafetySection />
      <Seo />
      <FAQ />
    </>
  );
}