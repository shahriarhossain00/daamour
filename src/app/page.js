import HeroSection from "@/components/homepage/HeroSection";
import RecommendedProducts from "@/components/homepage/RecommendedProducts";
import AboutSection from "@/components/homepage/AboutSection";
import BestSeller from "@/components/homepage/BestSeller";
import FragranceSection from "@/components/homepage/FragranceSection";
import Footer from "@/components/layout/Footer";
import { api, mediaUrl, missingOrNull, orNull, toArray, toProductCard } from "@/lib/api";

async function getBestSeller() {
  const record = await orNull(api.bestSellers.get());
  const id = typeof record?.products === "object" ? record.products?.id : record?.products;
  if (!id) return { product: null, layers: [] };

  const product = record.product_details ?? (await orNull(api.products.get(id)));
  const layers = product?.fragrance_layers ?? (await orNull(api.products.layers(id)));

  return { product, layers: toArray(layers) };
}

function getDiscoverImage(record) {
  if (!record || record === "missing") return null;
  return mediaUrl(record.product_details?.picture) || null;
}

export default async function Home() {
  const [hero, recommendations, brandStory, bestSeller, discoverMore] = await Promise.all([
    orNull(api.hero.get()),
    orNull(api.recommendations.get()),
    orNull(api.brandStory.get()),
    getBestSeller(),
    missingOrNull(api.discoverMore.get()),
  ]);

  const discoverImage = getDiscoverImage(discoverMore);
  const products = toArray(recommendations?.product_details).map(toProductCard);

  return (
    <main>
      <HeroSection data={hero} />
      <RecommendedProducts products={products} />
      <AboutSection data={brandStory} />
      <BestSeller product={bestSeller.product} layers={bestSeller.layers} />
      {discoverMore !== "missing" && <FragranceSection data={discoverMore} image={discoverImage} />}
      <Footer />
    </main>
  );
}
