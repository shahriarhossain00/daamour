import Link from "next/link";
import TabletProductCard from "@/components/responsive/home/TabletProductCard";
import { recommendedProducts } from "@/data/products";

export default function TabletProducts() {
  return (
    <section className="w-full bg-[#FDF6F6] px-6 py-12">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-(family-name:--font-cormorant) text-[40px] leading-[40px] font-medium text-[#1A1F1C]">
          Our recommendation
          <br />
          <span className="italic">for your personality</span>
        </h2>

        <Link
          href="/products"
          className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-6 py-3 text-base leading-[1.35] font-medium tracking-[-0.02em] text-white shadow-[0_8px_10px_rgba(107,24,50,0.2)]"
        >
          All Products
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

      <div className="mt-8 grid grid-cols-3 gap-4">
        {recommendedProducts.map((product) => (
          <TabletProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
