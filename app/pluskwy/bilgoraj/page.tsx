import type { Metadata } from "next";

import Hero from "@/components/komponenty/bilgoraj/Hero";
import WhyUsSection from "@/components/komponenty/bilgoraj/WhyUsSection";
import TextSeo from "@/components/komponenty/bilgoraj/TextSeo";
import Metody from "@/components/komponenty/bilgoraj/Metody";
import MethodsSection from "@/components/komponenty/bilgoraj/MethodsSection";
import Whyus2 from "@/components/komponenty/bilgoraj/Whyus2";
import SafetySection from "@/components/komponenty/bilgoraj/SafetySection";
import Seo from "@/components/komponenty/bilgoraj/seo";
import FAQ from "@/components/komponenty/bilgoraj/faq";

// SEO – Biłgoraj
const url = "https://www.zeropluskiew.pl/pluskwy/bilgoraj";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Biłgoraju | ZeroPluskiew.pl";
const description =
  "Usuwanie pluskiew w domach i mieszkaniach w Biłgoraju i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Biłgoraju – od 400 zł za zabieg",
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
        alt: "Usuwanie pluskiew w Biłgoraju",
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

// Podstrona – Biłgoraj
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
