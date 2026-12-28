import type { Metadata } from "next";
import Hero from "@/components/komponenty/nisko/Hero";
import Zaufali2 from "@/components/komponenty/nisko/Zaufali2";
import ImageScroller from "@/components/komponenty/nisko/ImageScroller";
import Metody from "@/components/komponenty/nisko/Metody";
import MethodsSection from "@/components/komponenty/nisko/MethodsSection";
import Features from "@/components/komponenty/nisko/Features";
import Whyus from "@/components/komponenty/nisko/Whyus";
import SeoSection from "@/components/komponenty/nisko/SeoSection";
import SafetySection from "@/components/komponenty/nisko/SafetySection";
import Miasta from "@/components/komponenty/nisko/Miasta";
import FAQ from "@/components/komponenty/nisko/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/nisko";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Nisku | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Nisku i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Nisku – 650 zł za zabieg do 80 m²",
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
