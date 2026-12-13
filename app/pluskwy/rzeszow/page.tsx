import type { Metadata } from "next";

import Hero from "@/components/komponenty/rzeszow/Hero";
import WhyUsSection from "@/components/komponenty/rzeszow/WhyUsSection";
import TextSeo from "@/components/komponenty/rzeszow/TextSeo";
import Metody from "@/components/komponenty/rzeszow/Metody";
import MethodsSection from "@/components/komponenty/rzeszow/MethodsSection";
import Whyus2 from "@/components/komponenty/rzeszow/Whyus2";
import SafetySection from "@/components/komponenty/rzeszow/SafetySection";
import Seo from "@/components/komponenty/rzeszow/seo";
import FAQ from "@/components/komponenty/rzeszow/faq";

// SEO – Rzeszów
const url = "https://www.zeropluskiew.pl/pluskwy/rzeszow";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Rzeszowie | ZeroPluskiew.pl";
const description =
  "Usuwanie pluskiew w domach i mieszkaniach w Rzeszowie i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Rzeszowie – od 400 zł za zabieg",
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
        alt: "Usuwanie pluskiew w Rzeszowie",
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

// Podstrona – Rzeszów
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
