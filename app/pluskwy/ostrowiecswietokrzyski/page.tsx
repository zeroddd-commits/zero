import type { Metadata } from "next";

import Hero from "@/components/komponenty/ostrowiecswietokrzyski/Hero";
import WhyUsSection from "@/components/komponenty/ostrowiecswietokrzyski/WhyUsSection";
import TextSeo from "@/components/komponenty/ostrowiecswietokrzyski/TextSeo";
import Metody from "@/components/komponenty/ostrowiecswietokrzyski/Metody";
import MethodsSection from "@/components/komponenty/ostrowiecswietokrzyski/MethodsSection";
import Whyus2 from "@/components/komponenty/ostrowiecswietokrzyski/Whyus2";
import SafetySection from "@/components/komponenty/ostrowiecswietokrzyski/SafetySection";
import Seo from "@/components/komponenty/ostrowiecswietokrzyski/seo";
import FAQ from "@/components/komponenty/ostrowiecswietokrzyski/faq";

// SEO – Ostrowiec Świętokrzyski
const url = "https://www.zeropluskiew.pl/pluskwy/ostrowiecswietokrzyski";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle =
  "Usuwanie pluskiew w Ostrowcu Świętokrzyskim | ZeroPluskiew.pl";
const description =
  "Odpluskwianie mieszkań w blokach i domów w Ostrowcu Świętokrzyskim i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Ostrowcu Świętokrzyskim – od 400 zł za zabieg",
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
        alt: "Usuwanie pluskiew w Ostrowcu Świętokrzyskim",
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

// Podstrona – Ostrowiec Świętokrzyski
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
