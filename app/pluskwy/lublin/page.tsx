import type { Metadata } from "next";
import Hero from "@/components/komponenty/lublin/Hero";
import Zaufali2 from "@/components/komponenty/lublin/Zaufali2";
import ImageScroller from "@/components/komponenty/lublin/ImageScroller";
import Metody from "@/components/komponenty/lublin/Metody";
import MethodsSection from "@/components/komponenty/lublin/MethodsSection";
import Features from "@/components/komponenty/lublin/Features";
import Whyus from "@/components/komponenty/lublin/Whyus";
import SeoSection from "@/components/komponenty/lublin/SeoSection";
import SafetySection from "@/components/komponenty/lublin/SafetySection";
import Miasta from "@/components/komponenty/lublin/Miasta";
import FAQ from "@/components/komponenty/lublin/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/lublin";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Lublinie | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Lublinie i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Lublinie – 650 zł za zabieg do 80 m²",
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
