import { notFound } from "next/navigation";
import ProductDetailsHero from "@/components/product-details/ProductDetailsHero";
import NotesSection from "@/components/product-details/NotesSection";
import CharacterSection from "@/components/product-details/CharacterSection";
import FragranceStorySection from "@/components/product-details/FragranceStorySection";
import ExpressionSection from "@/components/product-details/ExpressionSection";
import Footer from "@/components/layout/Footer";
import {
  api,
  firstItem,
  mediaUrl,
  orNull,
  toArray,
  toProductCard,
  toProductDetails,
} from "@/lib/api";

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;

  const rawProduct = await orNull(api.products.get(slug));
  if (!rawProduct) notFound();

  const [layers, discoverPic, impressions, similar] = await Promise.all([
    orNull(api.products.layers(rawProduct.id)),
    orNull(api.products.discoverPic(rawProduct.id)),
    orNull(api.impressions.list()),
    orNull(api.products.similar(rawProduct.id)),
  ]);

  const product = toProductDetails(rawProduct);
  const layerList = toArray(layers);
  const discoverImage = mediaUrl(firstItem(discoverPic)?.image);
  const impression =
    toArray(impressions).find(
      (item) => String(item.product?.id ?? item.product) === String(rawProduct.id),
    ) ?? null;
  const similarProducts = toArray(similar)
    .map(toProductCard)
    .filter((item) => String(item.id) !== String(product.id));

  return (
    <main className="min-h-screen bg-white">
      <ProductDetailsHero product={product} />
      <NotesSection layers={layerList} discoverImage={discoverImage} />
      <CharacterSection product={product} />
      <FragranceStorySection
        story={story}
        signatureCount={product.signatureNotes.length}
        layerCount={layerList.length}
      />
      <ExpressionSection products={similarProducts} />
      <Footer />
    </main>
  );
}
