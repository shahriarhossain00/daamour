import HeroSection from "@/components/homepage/HeroSection";
import RecommendedProducts from "@/components/homepage/RecommendedProducts";
import AboutSection from "@/components/homepage/AboutSection";
import BestSeller from "@/components/homepage/BestSeller";
import FragranceSection from "@/components/homepage/FragranceSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <RecommendedProducts />
      <AboutSection />
      <BestSeller />
      <FragranceSection />
      <Footer />
    </main>
  );
}
