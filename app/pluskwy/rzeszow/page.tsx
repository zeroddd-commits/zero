import type { Metadata } from "next";
import Hero from "@/components/komponenty/rzeszow/Hero";
import Zaufali2 from "@/components/komponenty/rzeszow/Zaufali2";
import ImageScroller from "@/components/komponenty/rzeszow/ImageScroller";
import Metody from "@/components/komponenty/rzeszow/Metody";
import MethodsSection from "@/components/komponenty/rzeszow/MethodsSection";
import Features from "@/components/komponenty/rzeszow/Features";
import Whyus from "@/components/komponenty/rzeszow/Whyus";
import SeoSection from "@/components/komponenty/rzeszow/SeoSection";
import SafetySection from "@/components/komponenty/rzeszow/SafetySection";
import Miasta from "@/components/komponenty/rzeszow/Miasta";
import FAQ from "@/components/komponenty/rzeszow/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/rzeszow";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Rzeszowie | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Rzeszowie i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Rzeszowie – 650 zł za zabieg do 80 m²",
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
        alt: "Usuwanie pluskiew w Rzeszowie",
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
