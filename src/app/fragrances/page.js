import FragrancesHero from "@/components/fragrances/FragrancesHero";
import ScentJourneySection from "@/components/fragrances/ScentJourneySection";
import CharacterCarousel from "@/components/fragrances/CharacterCarousel";
import MoodSection from "@/components/fragrances/MoodSection";
import FragranceNotesSection from "@/components/fragrances/FragranceNotesSection";
import MadeForYouSection from "@/components/fragrances/MadeForYouSection";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Fragrances | d'Aamour",
};

export default function FragrancesPage() {
  return (
    <main className="min-h-screen bg-white">
      <FragrancesHero />
      <ScentJourneySection />
      <CharacterCarousel />
      <MoodSection />
      <FragranceNotesSection />
      <MadeForYouSection />
      <Footer />
    </main>
  );
}
