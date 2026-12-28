import type { Metadata } from "next";
import Hero from "@/components/komponenty/lezajsk/Hero";
import Zaufali2 from "@/components/komponenty/lezajsk/Zaufali2";
import ImageScroller from "@/components/komponenty/lezajsk/ImageScroller";
import Metody from "@/components/komponenty/lezajsk/Metody";
import MethodsSection from "@/components/komponenty/lezajsk/MethodsSection";
import Features from "@/components/komponenty/lezajsk/Features";
import Whyus from "@/components/komponenty/lezajsk/Whyus";
import SeoSection from "@/components/komponenty/lezajsk/SeoSection";
import SafetySection from "@/components/komponenty/lezajsk/SafetySection";
import Miasta from "@/components/komponenty/lezajsk/Miasta";
import FAQ from "@/components/komponenty/lezajsk/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/lezajsk";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Leżajsku | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Leżajsku i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Leżajsku – 650 zł za zabieg do 80 m²",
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
