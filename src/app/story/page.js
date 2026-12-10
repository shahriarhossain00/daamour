import HeroSection from "@/components/story/HeroSection";
import FeelingSection from "@/components/story/FeelingSection";
import FWD from "@/components/story/FWD";
import IdeaToExpressionSection from "@/components/story/IdeaToExpressionSection";
import MoodMemorySection from "@/components/story/MoodMemorySection";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Story | d'Aamour",
};

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <FeelingSection />
      <FWD />
      <IdeaToExpressionSection />
      <MoodMemorySection />
      <Footer />
    </main>
  );
}
