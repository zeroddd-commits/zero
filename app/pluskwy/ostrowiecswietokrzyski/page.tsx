import type { Metadata } from "next";
import Hero from "@/components/komponenty/ostrowiecswietokrzyski/Hero";
import Zaufali2 from "@/components/komponenty/ostrowiecswietokrzyski/Zaufali2";
import ImageScroller from "@/components/komponenty/ostrowiecswietokrzyski/ImageScroller";
import Metody from "@/components/komponenty/ostrowiecswietokrzyski/Metody";
import MethodsSection from "@/components/komponenty/ostrowiecswietokrzyski/MethodsSection";
import Features from "@/components/komponenty/ostrowiecswietokrzyski/Features";
import Whyus from "@/components/komponenty/ostrowiecswietokrzyski/Whyus";
import SeoSection from "@/components/komponenty/ostrowiecswietokrzyski/SeoSection";
import SafetySection from "@/components/komponenty/ostrowiecswietokrzyski/SafetySection";
import Miasta from "@/components/komponenty/ostrowiecswietokrzyski/Miasta";
import FAQ from "@/components/komponenty/ostrowiecswietokrzyski/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/ostrowiecswietokrzyski";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Ostrowcu Świętokrzyskim | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Ostrowcu Świętokrzyskim i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Ostrowcu Świętokrzyskim – 650 zł za zabieg do 80 m²",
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
