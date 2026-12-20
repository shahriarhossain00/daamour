import { notFound } from "next/navigation";
import ProductDetailsHero from "@/components/product-details/ProductDetailsHero";
import NotesSection from "@/components/product-details/NotesSection";
import CharacterSection from "@/components/product-details/CharacterSection";
import FragranceStorySection from "@/components/product-details/FragranceStorySection";
import ExpressionSection from "@/components/product-details/ExpressionSection";
import Footer from "@/components/layout/Footer";
import {
  api,
  capitalize,
  firstItem,
  getProductsPage,
  mediaUrl,
  orNull,
  toArray,
  toProductCard,
  toProductDetails,
} from "@/lib/api";

const sameProduct = (item, id) =>
  [item.product?.id, item.product, item.product_id].some(
    (value) => value != null && String(value) === String(id),
  );

async function getExpressionProducts(productId) {
  const similar = toArray(await orNull(api.products.similar(productId)))
    .map(toProductCard)
    .filter((item) => String(item.id) !== String(productId));

  if (similar.length > 0) return similar.slice(0, 3);

  const fallback = await orNull(getProductsPage());
  return (fallback?.items ?? [])
    .map(toProductCard)
    .filter((item) => String(item.id) !== String(productId))
    .slice(0, 3);
}

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;

  const rawProduct = await orNull(api.products.get(slug));
  if (!rawProduct) notFound();

  const [pictures, layers, discoverPic, impressions, expressionProducts] = await Promise.all([
    orNull(api.products.pictures(rawProduct.id)),
    orNull(api.products.layers(rawProduct.id)),
    orNull(api.products.discoverPic(rawProduct.id)),
    orNull(api.impressions.list()),
    getExpressionProducts(rawProduct.id),
  ]);

  const allPictures = toArray(pictures);
  const product = toProductDetails(
    allPictures.length ? { ...rawProduct, pictures: allPictures } : rawProduct,
  );
  const layerList = toArray(layers);
  const discoverImage = mediaUrl(firstItem(discoverPic)?.image);

  const impression = toArray(impressions).find((item) => sameProduct(item, rawProduct.id)) ?? null;

  const story = {
    title: impression?.impression_title || "Created to leave an impression.",
    description: impression?.impression_description || product.description,
    moods: impression
      ? toArray(impression.impression_keywords)
      : rawProduct.mood
        ? [capitalize(rawProduct.mood)]
        : [],
    image: mediaUrl(impression?.impression_pic),
  };

  return (
    <main className="min-h-screen bg-white">
      <ProductDetailsHero product={product} />
      <NotesSection layers={layerList} discoverImage={discoverImage} />
      <CharacterSection product={product} />
      <FragranceStorySection
        story={story}
        signatureCount={impression?.signature_notes_count ?? product.signatureNotes.length}
        layerCount={impression?.fragrance_layers_count ?? layerList.length}
      />
      <ExpressionSection products={expressionProducts} />
      <Footer />
    </main>
  );
}
