import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductsHeader from "@/components/products/ProductsHeader";
import ProductGrid from "@/components/products/ProductGrid";
import FilterPanel from "@/components/products/FilterPanel";
import { PRODUCTS_PER_PAGE, api, getProductsPage, orNull, toArray, toProductCard } from "@/lib/api";

export default async function ProductsPage() {
  const [result, families] = await Promise.all([
    orNull(getProductsPage(1, PRODUCTS_PER_PAGE)),
    orNull(api.families()),
  ]);
  const products = (result?.items ?? []).map(toProductCard);
  const familyOptions = toArray(families).map((family) => ({
    value: family.id,
    label: family.name,
  }));

  return (
    <main className="min-h-screen bg-white">
      <header className="w-full bg-white px-4 pt-8 md:px-6 lg:px-14 lg:py-[25px]">
        <Navbar variant="light" activeHref="/products" />
      </header>

      <ProductsHeader />

      <ProductGrid
        initialProducts={products}
        totalPages={result?.totalPages ?? 1}
        footer={<Footer />}
      />

      <FilterPanel families={familyOptions} />
    </main>
  );
}
