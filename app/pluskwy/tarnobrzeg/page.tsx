import type { Metadata } from "next";

import Hero from "@/components/komponenty/tarnobrzeg/Hero";
import WhyUsSection from "@/components/komponenty/tarnobrzeg/WhyUsSection";
import TextSeo from "@/components/komponenty/tarnobrzeg/TextSeo";
import Metody from "@/components/komponenty/tarnobrzeg/Metody";
import MethodsSection from "@/components/komponenty/tarnobrzeg/MethodsSection";
import Whyus2 from "@/components/komponenty/tarnobrzeg/Whyus2";
import SafetySection from "@/components/komponenty/tarnobrzeg/SafetySection";
import Seo from "@/components/komponenty/tarnobrzeg/seo";
import FAQ from "@/components/komponenty/tarnobrzeg/faq";

// SEO – Tarnobrzeg
const url = "https://www.zeropluskiew.pl/pluskwy/tarnobrzeg";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Tarnobrzegu | ZeroPluskiew.pl";
const description =
  "Odpluskwianie mieszkań i domów w Tarnobrzegu i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Tarnobrzegu – od 400 zł za zabieg",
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
        alt: "Usuwanie pluskiew w Tarnobrzegu",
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

// Podstrona – Tarnobrzeg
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
