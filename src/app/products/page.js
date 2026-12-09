import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductsHeader from "@/components/products/ProductsHeader";
import ProductGrid from "@/components/products/ProductGrid";
import FilterPanel from "@/components/products/FilterPanel";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="w-full bg-white px-4 pt-8 md:px-6 lg:px-14 lg:py-[25px]">
        <Navbar variant="light" activeHref="/products" />
      </header>

      <ProductsHeader />
      <ProductGrid />
      <Footer />

      <FilterPanel />
    </main>
  );
}
