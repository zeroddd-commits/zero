import type { Metadata } from "next";
import Hero from "@/components/komponenty/bilgoraj/Hero";
import Zaufali2 from "@/components/komponenty/bilgoraj/Zaufali2";
import ImageScroller from "@/components/komponenty/bilgoraj/ImageScroller";
import Metody from "@/components/komponenty/bilgoraj/Metody";
import MethodsSection from "@/components/komponenty/bilgoraj/MethodsSection";
import Features from "@/components/komponenty/bilgoraj/Features";
import Whyus from "@/components/komponenty/bilgoraj/Whyus";
import SeoSection from "@/components/komponenty/bilgoraj/SeoSection";
import SafetySection from "@/components/komponenty/bilgoraj/SafetySection";
import Miasta from "@/components/komponenty/bilgoraj/Miasta";
import FAQ from "@/components/komponenty/bilgoraj/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/bilgoraj";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Biłgoraju | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Biłgoraju i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Biłgoraju – 650 zł za zabieg do 80 m²",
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

export default function Page() {
  return (
    <>
      <Hero />
      <Zaufali2 />
      <ImageScroller />
      <Metody />
      <MethodsSection />
      <Features />
      <Whyus />
      <SeoSection />
      <SafetySection />
      <Miasta />
      <FAQ />
    </>
  );
}
