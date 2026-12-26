import type { Metadata } from "next";
import Hero from "@/components/komponenty/krasnik/Hero";
import Zaufali2 from "@/components/komponenty/krasnik/Zaufali2";
import ImageScroller from "@/components/komponenty/krasnik/ImageScroller";
import Metody from "@/components/komponenty/krasnik/Metody";
import MethodsSection from "@/components/komponenty/krasnik/MethodsSection";
import Features from "@/components/komponenty/krasnik/Features";
import Whyus from "@/components/komponenty/krasnik/Whyus";
import SeoSection from "@/components/komponenty/krasnik/SeoSection";
import SafetySection from "@/components/komponenty/krasnik/SafetySection";
import Miasta from "@/components/komponenty/krasnik/Miasta";
import FAQ from "@/components/komponenty/krasnik/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/krasnik";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Kraśniku | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Kraśniku i okolicach. Od 450 zł za zabieg, dwie wizyty od 900 zł. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Kraśniku – od 450 zł za zabieg",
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
        alt: "Usuwanie pluskiew w Kraśniku",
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
