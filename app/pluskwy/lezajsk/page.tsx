import type { Metadata } from "next";

import Hero from "@/components/komponenty/lezajsk/Hero";
import WhyUsSection from "@/components/komponenty/lezajsk/WhyUsSection";
import TextSeo from "@/components/komponenty/lezajsk/TextSeo";
import Metody from "@/components/komponenty/lezajsk/Metody";
import MethodsSection from "@/components/komponenty/lezajsk/MethodsSection";
import Whyus2 from "@/components/komponenty/lezajsk/Whyus2";
import SafetySection from "@/components/komponenty/lezajsk/SafetySection";
import Seo from "@/components/komponenty/lezajsk/seo";
import FAQ from "@/components/komponenty/lezajsk/faq";

// SEO – Leżajsk
const url = "https://www.zeropluskiew.pl/pluskwy/lezajsk";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Leżajsku | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w domach i mieszkaniach w Leżajsku i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Leżajsku – od 400 zł za zabieg",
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
        alt: "Usuwanie pluskiew w Leżajsku",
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

// Podstrona – Leżajsk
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
