import HeroSection from "@/components/story/HeroSection";
import FeelingSection from "@/components/story/FeelingSection";
import FWD from "@/components/story/FWD";
import IdeaToExpressionSection from "@/components/story/IdeaToExpressionSection";
import MoodMemorySection from "@/components/story/MoodMemorySection";
import Footer from "@/components/layout/Footer";
import { api, firstItem, orNull } from "@/lib/api";

export const metadata = {
  title: "Story | d'Aamour",
};

export default async function StoryPage() {
  const [hero, feeling, boundaries, expression, world] = (
    await Promise.all([
      orNull(api.story.hero()),
      orNull(api.story.feeling()),
      orNull(api.story.boundaries()),
      orNull(api.story.expression()),
      orNull(api.story.world()),
    ])
  ).map((data) => (data ? firstItem(data) : null));

  return (
    <main className="min-h-screen bg-white">
      <HeroSection data={hero} />
      <FeelingSection data={feeling} />
      <FWD data={boundaries} />
      <IdeaToExpressionSection data={expression} />
      <MoodMemorySection data={world} />
      <Footer />
    </main>
  );
}
