import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustMarquee from "@/components/TrustMarquee";
import WhySection from "@/components/WhySection";
import CategoriesSection from "@/components/CategoriesSection";
import ProductsSection from "@/components/ProductsSection";
import GingerStory from "@/components/GingerStory";
import AboutSection from "@/components/AboutSection";
import CertificatesSection from "@/components/CertificatesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { isLocale } from "@/lib/i18n";
import { jsonLdScript, organizationJsonLd } from "@/lib/seo";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "uz";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd(locale))} />
      <Header />
      <main>
        <Hero />
        <TrustMarquee />
        <GingerStory />
        <WhySection />
        <CategoriesSection />
        <ProductsSection />
        <AboutSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
