import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Metody from "@/components/Metody";
import Seo from "@/components/SeoSection";
import Whyus from "@/components/Whyus";
import Whyus2 from "@/components/Whyus2";
import TextSeo from "@/components/TextSeo";
import FAQ from "@/components/FAQ";
import Miasta from "@/components/Miasta";
import Zaufali2 from "@/components/Zaufali2";
import MethodsSection from "@/components/MethodsSection";
import WhyUsSection from "@/components/WhyUsSection";
import SafetySection from "@/components/SafetySection";
import ImageScroller from "@/components/ImageScroller";

export default function Home() {
  return (
    <>
      <Hero />
      <Zaufali2 />
      <TextSeo />
      <Features />
      <Whyus2 />
      <Seo />
      <WhyUsSection />
      <MethodsSection />
      <SafetySection />
      <Miasta />
      <Metody />
      <ImageScroller />
      <Whyus />
      <FAQ />
    </>
  );
}