import Link from "next/link";
import FilterSortButton from "@/components/products/FilterSortButton";

// Mobile:  [Breadcrumb / Title (2 lines)]  [Button at the bottom]
// Tablet:  Breadcrumb, then [Title (1 line)] [Button]
// Desktop: [Breadcrumb] [Title centered] [Button]  (the left div uses "lg:contents")
export default function ProductsHeader() {
  return (
    <section className="w-full bg-white px-4 pt-6 pb-8 md:px-6 md:pb-6 lg:px-[120px] lg:py-[29.5px]">
      <div className="mx-auto flex w-full max-w-[1200px] items-end justify-between gap-4 lg:grid lg:grid-cols-3 lg:items-center">
        <div className="flex min-w-0 flex-col gap-2 lg:contents">
          <nav
            aria-label="Breadcrumb"
            data-reveal="left"
            className="flex items-center gap-2 text-base leading-[22px] lg:text-lg"
          >
            <Link href="/" className="font-medium text-brand-800">
              Home
            </Link>

            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="m6 4 4 4-4 4"
                stroke="#202020"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span aria-current="page" className="text-[#958487]">
              Product
            </span>
          </nav>

          <h1
            data-reveal="down"
            className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium text-[#1A1F1C] md:text-[40px] lg:text-center"
          >
            Explore <span className="italic">Every Essential</span>
          </h1>
        </div>

        <div data-reveal="right" className="shrink-0 justify-self-end md:mb-[3px] lg:mb-0">
          <FilterSortButton />
        </div>
      </div>
    </section>
  );
}
