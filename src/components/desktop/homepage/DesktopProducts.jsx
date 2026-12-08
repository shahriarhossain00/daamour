import Link from "next/link";
import DesktopProductCard from "@/components/desktop/homepage/DesktopProductCard";
import { recommendedProducts } from "@/data/products";

export default function DesktopProducts() {
  return (
    <section className="w-full bg-[#FDF6F6] px-[8.333%] py-15">
      <div className="flex w-full flex-col gap-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-(family-name:--font-cormorant) text-[56px] leading-none font-medium text-[#202020]">
            Our recommendation
            <br />
            <span className="font-normal italic">for your personality</span>
          </h2>

          <Link
            href="/products"
            className="flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-8 py-4 text-base leading-[1.35] font-medium text-white shadow-[0_8px_16px_rgba(80,30,30,0.2)]"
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

        <div className="grid grid-cols-3 gap-6">
          {recommendedProducts.map((product) => (
            <DesktopProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
