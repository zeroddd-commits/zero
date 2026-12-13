import type { Metadata } from "next";

import Hero from "@/components/komponenty/sandomierz/Hero";
import WhyUsSection from "@/components/komponenty/sandomierz/WhyUsSection";
import TextSeo from "@/components/komponenty/sandomierz/TextSeo";
import Metody from "@/components/komponenty/sandomierz/Metody";
import MethodsSection from "@/components/komponenty/sandomierz/MethodsSection";
import Whyus2 from "@/components/komponenty/sandomierz/Whyus2";
import SafetySection from "@/components/komponenty/sandomierz/SafetySection";
import Seo from "@/components/komponenty/sandomierz/seo";
import FAQ from "@/components/komponenty/sandomierz/faq";

// SEO – Sandomierz
const url = "https://www.zeropluskiew.pl/pluskwy/sandomierz";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Sandomierzu | ZeroPluskiew.pl";
const description =
  "Odpluskwianie mieszkań i obiektów noclegowych w Sandomierzu i okolicach. Od 400 zł za zabieg, dwie wizyty od 800 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Sandomierzu – od 400 zł za zabieg",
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
        alt: "Usuwanie pluskiew w Sandomierzu",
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

// Podstrona – Sandomierz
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
