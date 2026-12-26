import type { Metadata } from "next";
import Hero from "./Hero";
import Zaufali2 from "./Zaufali2";
import ImageScroller from "./ImageScroller";
import Metody from "./Metody";
import MethodsSection from "./MethodsSection";
import Features from "./Features";
import Whyus from "./Whyus";
import SeoSection from "./SeoSection";
import SafetySection from "./SafetySection";
import Miasta from "./Miasta";
import FAQ from "./FAQ";

export const metadata: Metadata = {
  title: { absolute: "Usuwanie pluskiew Stalowa Wola i okolice | ZeroPluskiew.pl" },
  description: "Odpluskwianie w Stalowej Woli i okolicach. Zabiegi także w Pysznicy, Zaleszanach i Radomyślu nad Sanem. Bezpłatna wycena telefoniczna 24/7.",
};

export default function CityPage() {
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
