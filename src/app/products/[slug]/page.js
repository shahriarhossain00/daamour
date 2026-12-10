import ProductDetailsHero from "@/components/product-details/ProductDetailsHero";
import NotesSection from "@/components/product-details/NotesSection";
import CharacterSection from "@/components/product-details/CharacterSection";
import FragranceStorySection from "@/components/product-details/FragranceStorySection";
import ExpressionSection from "@/components/product-details/ExpressionSection";
import Footer from "@/components/layout/Footer";

export default function ProductDetailsPage() {
  return (
    <main className="min-h-screen bg-white">
      <ProductDetailsHero />
      <NotesSection />
      <CharacterSection />
      <FragranceStorySection />
      <ExpressionSection />
      <Footer />
    </main>
  );
}
