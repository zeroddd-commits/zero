import type { Metadata } from "next";

import Hero from "@/components/komponenty/krasnik/Hero";
import WhyUsSection from "@/components/komponenty/krasnik/WhyUsSection";
import TextSeo from "@/components/komponenty/krasnik/TextSeo";
import Metody from "@/components/komponenty/krasnik/Metody";
import MethodsSection from "@/components/komponenty/krasnik/MethodsSection";
import Whyus2 from "@/components/komponenty/krasnik/Whyus2";
import SafetySection from "@/components/komponenty/krasnik/SafetySection";
import Seo from "@/components/komponenty/krasnik/seo";
import FAQ from "@/components/komponenty/krasnik/FAQ";

// SEO – Kraśnik
const url = "https://www.zeropluskiew.pl/pluskwy/krasnik";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Kraśniku | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w mieszkaniach i domach w Kraśniku i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Kraśniku – 650 zł za zabieg do 80 m²",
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
        alt: "Usuwanie pluskiew w Kraśniku",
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

// Podstrona – Kraśnik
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
