import type { Metadata } from "next";
import Hero from "@/components/komponenty/sandomierz/Hero";
import Zaufali2 from "@/components/komponenty/sandomierz/Zaufali2";
import ImageScroller from "@/components/komponenty/sandomierz/ImageScroller";
import Metody from "@/components/komponenty/sandomierz/Metody";
import MethodsSection from "@/components/komponenty/sandomierz/MethodsSection";
import Features from "@/components/komponenty/sandomierz/Features";
import Whyus from "@/components/komponenty/sandomierz/Whyus";
import SeoSection from "@/components/komponenty/sandomierz/SeoSection";
import SafetySection from "@/components/komponenty/sandomierz/SafetySection";
import Miasta from "@/components/komponenty/sandomierz/Miasta";
import FAQ from "@/components/komponenty/sandomierz/FAQ";

const url = "https://www.zeropluskiew.pl/pluskwy/sandomierz";
const image = "https://www.zeropluskiew.pl/images/hero.png";
const socialTitle = "Usuwanie pluskiew w Sandomierzu | ZeroPluskiew.pl";
const description =
  "Zwalczanie pluskiew w Sandomierzu i okolicach. Mieszkania do 80 m² – 650 zł za wizytę, 1300 zł za dwie z dojazdem. Bezpłatna wycena telefoniczna 24/7.";

export const metadata: Metadata = {
  title: "Usuwanie pluskiew w Sandomierzu – 650 zł za zabieg do 80 m²",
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
