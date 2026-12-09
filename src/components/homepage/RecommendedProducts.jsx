import Link from "next/link";
import ProductCard from "@/components/ui/ProductCard";
import { recommendedProducts } from "@/data/products";

function AllProductsLink({ className = "" }) {
  return (
    <Link
      href="/products"
      className={`hover-lift shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-6 py-2 text-base leading-[1.35] font-medium tracking-[-0.02em] text-white shadow-[0_8px_10px_rgba(107,24,50,0.2)] md:py-3 lg:px-8 lg:py-4 lg:tracking-normal ${className}`}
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
  );
}

export default function RecommendedProducts() {
  const mobileExtra = { ...recommendedProducts[0], id: `${recommendedProducts[0].id}-mobile` };

  return (
    <section className="w-full bg-[#FDF6F6] px-4 pt-6 pb-[59px] md:px-6 md:py-12 lg:px-[120px] lg:py-15">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-4 md:items-stretch md:gap-8 lg:gap-10">
        <div className="flex items-center justify-between gap-4">
          <h2
            data-reveal="left"
            className="text-center font-(family-name:--font-cormorant) text-[32px] leading-8 font-medium whitespace-nowrap text-[#1A1F1C] md:text-left md:text-[40px] md:leading-10 lg:text-[56px] lg:leading-none lg:text-[#202020]"
          >
            Our recommendation
            <br />
            <span className="italic lg:font-normal">for your personality</span>
          </h2>

          <AllProductsLink className="hidden md:flex" />
        </div>

        <div className="grid w-full grid-cols-2 gap-x-3 gap-y-[11px] md:grid-cols-3 md:gap-4 lg:gap-6">
          {recommendedProducts.map((product, index) => (
            <div key={product.id} data-reveal="up" style={{ "--reveal-delay": `${index * 120}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}

          <div data-reveal="up" style={{ "--reveal-delay": "360ms" }} className="md:hidden">
            <ProductCard product={mobileExtra} />
          </div>
        </div>

        <AllProductsLink className="flex md:hidden" />
      </div>
    </section>
  );
}
