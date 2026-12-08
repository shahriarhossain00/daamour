import HeroSection from "@/components/home/HeroSection";
import RecommendedProducts from "@/components/home/RecommendedProducts";
import AboutSection from "@/components/home/AboutSection";
import BestSeller from "@/components/home/BestSeller";
import FragranceSection from "@/components/home/FragranceSection";
import Footer from "@/components/layout/Footer";
import ResponsiveHeroSection from "@/components/responsive/home/ResponsiveHeroSection";
import MobileHeroSection from "@/components/responsive/home/MobileHeroSection";
import TabletProducts from "@/components/responsive/home/TabletProducts";
import TabletAbout from "@/components/responsive/home/TabletAbout";
import TabletBestSeller from "@/components/responsive/home/TabletBestSeller";
import TabletFragrance from "@/components/responsive/home/TabletFragrance";
import TabletFooter from "@/components/responsive/layout/TabletFooter";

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

      <div className="block md:hidden lg:block">
        <RecommendedProducts />
        <AboutSection />
        <BestSeller />
        <FragranceSection />
        <Footer />
      </div>

      <div className="hidden md:block lg:hidden">
        <TabletProducts />
        <TabletAbout />
        <TabletBestSeller />
        <TabletFragrance />
        <TabletFooter />
      </div>
    </main>
  );
}
