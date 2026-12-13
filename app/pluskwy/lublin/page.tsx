import type { Metadata } from "next";

import Hero from "@/components/komponenty/lublin/Hero";
import WhyUsSection from "@/components/komponenty/lublin/WhyUsSection";
import TextSeo from "@/components/komponenty/lublin/TextSeo";
import Metody from "@/components/komponenty/lublin/Metody";
import MethodsSection from "@/components/komponenty/lublin/MethodsSection";
import Whyus2 from "@/components/komponenty/lublin/Whyus2";
import SafetySection from "@/components/komponenty/lublin/SafetySection";
import Seo from "@/components/komponenty/lublin/seo";
import FAQ from "@/components/komponenty/lublin/faq";

// SEO – Lublin
const url = "https://www.zeropluskiew.pl/pluskwy/lublin";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Lublinie | ZeroPluskiew.pl";
const description =
  "Odpluskwianie mieszkań i wynajmowanych pokoi w Lublinie i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Lublinie – od 400 zł za zabieg",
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
        alt: "Usuwanie pluskiew w Lublinie",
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

// Podstrona – Lublin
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
