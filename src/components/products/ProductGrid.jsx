import ProductCard from "@/components/ui/ProductCard";
import { productListing } from "@/data/products";

export default function ProductGrid() {
  return (
    <section className="w-full bg-[#FDF6F6] px-4 pt-4 pb-9 md:px-6 lg:px-[120px] lg:pt-6 lg:pb-16">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-x-3 gap-y-[11px] md:grid-cols-3 md:gap-4 lg:gap-x-6 lg:gap-y-8">
        {productListing.map((product, index) => (
          <div
            key={product.id}
            data-reveal="up"
            style={{ "--reveal-delay": `${(index % 3) * 120}ms` }}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Loading icon from Figma (fi_189768). Later: show it while the next page of products loads. */}
      <div className="mt-8 flex justify-center lg:mt-12" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="animate-spin-slow size-6 text-[#958487]">
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="2 4"
          />
        </svg>
      </div>
    </section>
  );
}
