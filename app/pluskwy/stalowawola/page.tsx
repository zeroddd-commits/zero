import type { Metadata } from "next";
import Hero from "@/components/komponenty/stalowawola/Hero";
import Zaufali2 from "@/components/komponenty/stalowawola/Zaufali2";
import ImageScroller from "@/components/komponenty/stalowawola/ImageScroller";
import Metody from "@/components/komponenty/stalowawola/Metody";
import MethodsSection from "@/components/komponenty/stalowawola/MethodsSection";
import Features from "@/components/komponenty/stalowawola/Features";
import Whyus from "@/components/komponenty/stalowawola/Whyus";
import SeoSection from "@/components/komponenty/stalowawola/SeoSection";
import SafetySection from "@/components/komponenty/stalowawola/SafetySection";
import Miasta from "@/components/komponenty/stalowawola/Miasta";
import FAQ from "@/components/komponenty/stalowawola/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/stalowawola";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Stalowej Woli | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Stalowej Woli i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Stalowej Woli – 650 zł za zabieg do 80 m²",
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
        alt: "Usuwanie pluskiew w Stalowej Woli",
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
