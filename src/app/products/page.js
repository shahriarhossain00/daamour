import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductsHeader from "@/components/products/ProductsHeader";
import ProductGrid from "@/components/products/ProductGrid";
import FilterPanel from "@/components/products/FilterPanel";
import { PRODUCTS_PER_PAGE, getProductsPage, orNull, toProductCard } from "@/lib/api";

export default async function ProductsPage() {
  const result = await orNull(getProductsPage(1, PRODUCTS_PER_PAGE));
  const products = (result?.items ?? []).map(toProductCard);

  return (
    <main className="min-h-screen bg-white">
      <header className="w-full bg-white px-4 pt-8 md:px-6 lg:px-14 lg:py-[25px]">
        <Navbar variant="light" activeHref="/products" />
      </header>

      <ProductsHeader />
      <ProductGrid initialProducts={products} totalPages={result?.totalPages ?? 1} />
      <ProductGrid
        initialProducts={products}
        totalPages={result?.totalPages ?? 1}
        footer={<Footer />}
      />

      <FilterPanel />
    </main>
  );
}
