import FragrancesHero from "@/components/fragrances/FragrancesHero";
import ScentJourneySection from "@/components/fragrances/ScentJourneySection";
import CharacterCarousel from "@/components/fragrances/CharacterCarousel";
import MoodSection from "@/components/fragrances/MoodSection";
import FragranceNotesSection from "@/components/fragrances/FragranceNotesSection";
import MadeForYouSection from "@/components/fragrances/MadeForYouSection";
import Footer from "@/components/layout/Footer";
import { api, firstItem, orNull } from "@/lib/api";

export const metadata = {
  title: "Fragrances | d'Aamour",
};

export default async function FragrancesPage() {
  const [hero, impression, notes, feeling, characters] = await Promise.all([
    orNull(api.fragrances.hero()),
    orNull(api.fragrances.impression()),
    orNull(api.fragrances.notes()),
    orNull(api.fragrances.feeling()),
    orNull(api.fragrances.characters()),
  ]);

  return (
    <main className="min-h-screen bg-white">
      <FragrancesHero data={hero} />
      <ScentJourneySection data={impression} />
      <CharacterCarousel data={characters ? firstItem(characters) : null} />
      <MoodSection data={feeling} />
      <FragranceNotesSection data={notes} />
      <MadeForYouSection data={notes} />
      <Footer />
    </main>
  );
}
