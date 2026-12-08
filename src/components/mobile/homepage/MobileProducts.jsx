import Link from "next/link";
import MobileProductCard from "@/components/mobile/homepage/MobileProductCard";
import { recommendedProducts } from "@/data/products";

const mobileProducts = [
  ...recommendedProducts,
  { ...recommendedProducts[0], id: `${recommendedProducts[0].id}-second` },
];

export default function MobileProducts() {
  return (
    <section className="w-full bg-[#FDF6F6] px-4 pt-6 pb-[59px]">
      <div className="flex flex-col items-center gap-4">
        <h2 className="text-center font-(family-name:--font-cormorant) text-[32px] leading-8 font-medium whitespace-nowrap text-[#1A1F1C]">
          Our recommendation
          <br />
          <span className="italic">for your personality</span>
        </h2>

        <div className="grid w-full grid-cols-2 gap-x-3 gap-y-[11px]">
          {mobileProducts.map((product) => (
            <MobileProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link
          href="/products"
          className="flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-6 py-2 text-base leading-[1.35] font-medium tracking-[-0.02em] text-white shadow-[0_8px_10px_rgba(107,24,50,0.2)]"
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
    </section>
  );
}
