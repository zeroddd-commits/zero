import type { Metadata } from "next";

import Hero from "@/components/komponenty/nisko/Hero";
import WhyUsSection from "@/components/komponenty/nisko/WhyUsSection";
import TextSeo from "@/components/komponenty/nisko/TextSeo";
import Metody from "@/components/komponenty/nisko/Metody";
import MethodsSection from "@/components/komponenty/nisko/MethodsSection";
import Whyus2 from "@/components/komponenty/nisko/Whyus2";
import SafetySection from "@/components/komponenty/nisko/SafetySection";
import Seo from "@/components/komponenty/nisko/seo";
import FAQ from "@/components/komponenty/nisko/faq";

// SEO – Nisko
const url = "https://www.zeropluskiew.pl/pluskwy/nisko";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Nisku | ZeroPluskiew.pl";
const description =
  "Odpluskwianie mieszkań i domów w Nisku i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Nisku – od 400 zł za zabieg",
  description,
  alternates: { canonical: url },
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
        alt: "Usuwanie pluskiew w Nisku",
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

// Podstrona – Nisko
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
