import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import ServicesSection from "@/components/ServicesSection";
import WorkSection from "@/components/WorkSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import type { Locale } from "@/i18n/config";

export default function Home({ params }: { params: { lang: Locale } }) {
  const { lang } = params;
  return (
    <>
      <HeroSection lang={lang} />
      <ProductsSection lang={lang} />
      <ServicesSection lang={lang} />
      <WorkSection lang={lang} />
      <AboutSection lang={lang} />
      <ContactSection lang={lang} />
    </>
  );
}
