import type { Metadata } from "next";
import Hero from "@/components/komponenty/tarnobrzeg/Hero";
import Zaufali2 from "@/components/komponenty/tarnobrzeg/Zaufali2";
import ImageScroller from "@/components/komponenty/tarnobrzeg/ImageScroller";
import Metody from "@/components/komponenty/tarnobrzeg/Metody";
import MethodsSection from "@/components/komponenty/tarnobrzeg/MethodsSection";
import Features from "@/components/komponenty/tarnobrzeg/Features";
import Whyus from "@/components/komponenty/tarnobrzeg/Whyus";
import SeoSection from "@/components/komponenty/tarnobrzeg/SeoSection";
import SafetySection from "@/components/komponenty/tarnobrzeg/SafetySection";
import Miasta from "@/components/komponenty/tarnobrzeg/Miasta";
import FAQ from "@/components/komponenty/tarnobrzeg/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/tarnobrzeg";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Tarnobrzegu | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Tarnobrzegu i okolicach. Od 650 zł za zabieg, dwie wizyty od 1300 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Tarnobrzegu – od 650 zł za zabieg",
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
