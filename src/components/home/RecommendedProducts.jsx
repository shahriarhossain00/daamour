import Link from "next/link";
import ProductCard from "@/components/home/ProductCard";
import { recommendedProducts } from "@/data/products";

export default function RecommendedProducts() {
  return (
    <section className="w-full bg-[#FDF6F6] px-[120px] py-[60px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-[var(--font-cormorant)] text-[56px] leading-none text-[#202020]">
            Our recommendation
            <br />
            <span className="font-normal italic">for your personality</span>
          </h2>

          <Link
            href="/products"
            className="flex shrink-0 items-center gap-2 rounded-full bg-[#202020] px-8 py-4 text-base font-medium text-white"
          >
            All Products
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-10">
          {recommendedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
