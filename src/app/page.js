import HeroSection from "@/components/home/HeroSection";
import RecommendedProducts from "@/components/home/RecommendedProducts";
import AboutSection from "@/components/home/AboutSection";
import BestSeller from "@/components/home/BestSeller";
import FragranceSection from "@/components/home/FragranceSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <RecommendedProducts />
      <AboutSection />
      <BestSeller />
      <FragranceSection />
    </main>
  );
}
