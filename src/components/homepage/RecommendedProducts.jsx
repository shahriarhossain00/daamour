import ProductCard from "@/components/ui/ProductCard";
import AllProductsLink from "@/components/ui/AllProductsLink";
import ProductScroller from "@/components/homepage/ProductScroller";

export default function RecommendedProducts({ products = [] }) {
  const scrollable = products.length > 3;

  return (
    <section className="section-x w-full bg-[#FDF6F6] pt-6 pb-[59px] md:py-12 lg:py-15">
      <div className="flex w-full flex-col items-center gap-4 md:items-stretch md:gap-8 lg:gap-10">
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

        {scrollable ? (
          <div data-reveal="up" className="w-full">
            <ProductScroller products={products} />
          </div>
        ) : (
          <div className="grid w-full grid-cols-2 gap-x-3 gap-y-[11px] md:grid-cols-3 md:gap-4 lg:gap-6">
            {products.length === 0 && (
              <p className="col-span-full py-10 text-center text-sm text-[#818181]">
                Products will appear here soon.
              </p>
            )}

            {products.map((product, index) => (
              <div
                key={product.id}
                data-reveal="up"
                style={{ "--reveal-delay": index * 120 + "ms" }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        <AllProductsLink className="flex md:hidden" />
      </div>
    </section>
  );
}
