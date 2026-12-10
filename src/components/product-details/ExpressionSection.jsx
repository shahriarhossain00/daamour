import ProductCard from "@/components/ui/ProductCard";
import AllProductsLink from "@/components/ui/AllProductsLink";
import { recommendedProducts } from "@/data/products";

const mobileExtra = {
  ...recommendedProducts[0],
  id: `${recommendedProducts[0].id}-mobile`,
  slug: recommendedProducts[0].id,
};

export default function ExpressionSection() {
  return (
    <section className="w-full bg-[#FDF6F6] px-4 py-10 text-[#202020] md:bg-white md:px-6 md:pt-12 md:pb-10 lg:bg-[#FDF6F6] lg:px-[120px] lg:pt-[52px] lg:pb-16">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        <h2
          data-reveal="left"
          className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]"
        >
          Discover <span className="font-normal italic">another expression.</span>
        </h2>
        <p data-reveal="right" className="text-sm leading-[normal] lg:max-w-[330px] lg:pt-1">
          Explore distinct compositions, each created with its own character and presence.
        </p>
      </div>

      <ul className="mx-auto mt-6 grid w-full max-w-[1200px] grid-cols-2 gap-x-3 gap-y-[11px] md:grid-cols-3 md:gap-4 lg:mt-12 lg:gap-6">
        {[...recommendedProducts, mobileExtra].map((product, index) => (
          <li
            key={product.id}
            data-reveal="up"
            style={{ "--reveal-delay": `${index * 150}ms` }}
            className={product === mobileExtra ? "md:hidden" : ""}
          >
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      <AllProductsLink className="mt-6 flex w-fit md:hidden" />
    </section>
  );
}
