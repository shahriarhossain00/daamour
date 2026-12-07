import HeroSection from "@/components/home/HeroSection";
import RecommendedProducts from "@/components/home/RecommendedProducts";
import AboutSection from "@/components/home/AboutSection";
import BestSeller from "@/components/home/BestSeller";
import FragranceSection from "@/components/home/FragranceSection";
import Footer from "@/components/layout/Footer";
import ResponsiveHeroSection from "@/components/responsive/home/ResponsiveHeroSection";
import MobileHeroSection from "@/components/responsive/home/MobileHeroSection";

export default function Home() {
  return (
    <main>
      <div className="hidden lg:block">
        <HeroSection />
      </div>

      <div className="hidden md:block lg:hidden">
        <ResponsiveHeroSection />
      </div>

      <div className="block md:hidden">
        <MobileHeroSection />
      </div>

      <RecommendedProducts />
      <AboutSection />
      <BestSeller />
      <FragranceSection />
      <Footer />
    </main>
  );
}
