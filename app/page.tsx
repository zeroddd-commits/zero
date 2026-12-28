import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Metody from "@/components/Metody";
import Seo from "@/components/SeoSection";
import Whyus from "@/components/Whyus";
import FAQ from "@/components/FAQ";
import Miasta from "@/components/Miasta";
import Zaufali2 from "@/components/Zaufali2";
import MethodsSection from "@/components/MethodsSection";
import SafetySection from "@/components/SafetySection";
import ImageScroller from "@/components/ImageScroller";

export default function Home() {
  return (
    <>
      <Hero />
      <Zaufali2 />
      <ImageScroller />
      <Metody />
      <MethodsSection />
      <Features />
      <Whyus />
      <Seo />
      <SafetySection />
      <Miasta />
      <FAQ />
    </>
  );
}
export const metadata = { alternates: { canonical: "https://www.zeropluskiew.pl/" } };
