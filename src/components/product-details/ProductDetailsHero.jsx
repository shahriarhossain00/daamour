import Navbar from "@/components/layout/Navbar";
import ProductSlider from "@/components/product-details/ProductSlider";

const description =
  "A rich unisex fragrance where luminous spice meets warm florals and deep, sensual woods.";

function ProductInfoCard({ title, description, icon }) {
  return (
    <div className="w-[316px] overflow-hidden rounded-xl bg-[#FDF6F6]">
      <div className="flex items-center justify-between gap-2.5 border-b border-black/10 px-3 py-2">
        <h2 className="font-(family-name:--font-cormorant) text-2xl leading-none font-medium">
          {title}
        </h2>

        <span
          aria-hidden="true"
          className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#202020] text-white"
        >
          {icon === "arrow" ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 12H20M12 4L20 12L12 20"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <span className="text-xl leading-none font-bold">?</span>
          )}
        </span>
      </div>

      <p className="px-3 py-2 text-sm leading-[19px]">{description}</p>
    </div>
  );
}

export default function ProductDetailsHero() {
  return (
    <section className="relative w-full overflow-hidden bg-white text-[#202020] lg:min-h-[924px]">
      <div className="px-4 pt-5 md:px-6 lg:px-14">
        <Navbar variant="light" activeHref="/products" />
      </div>

      <div className="mt-[37px] flex flex-col items-center gap-2 px-4 text-center">
        <h1 className="font-(family-name:--font-cormorant) text-[56px] leading-none font-medium">
          Noir Elixir
        </h1>

        <p className="w-full max-w-[432px] text-base leading-[normal]">{description}</p>
      </div>

      <div className="relative mt-6 flow-root">
        <div className="absolute top-0 right-[calc(50%+306px)] z-10 hidden w-[174px] flex-col gap-2 lg:flex">
          <p className="text-base leading-[22px]">100 ML - Unisex</p>

          <p className="text-[32px] leading-tight font-medium">৳2,650.00</p>
        </div>

        <div className="absolute top-0 left-[calc(50%+306px)] z-10 hidden flex-col gap-2 lg:flex">
          <p className="text-base leading-[normal]">Woody</p>
          <p className="text-base leading-[normal]">Amber</p>
        </div>

        <ProductSlider />
      </div>

      <div className="absolute right-[calc(50%+306px)] bottom-[92px] hidden lg:block">
        <ProductInfoCard title="Benefit's" description={description} icon="arrow" />
      </div>

      <div className="absolute bottom-[92px] left-[calc(50%+306px)] hidden lg:block">
        <ProductInfoCard
          title={
            <>
              How to <span className="italic">use?</span>
            </>
          }
          description={description}
          icon="question"
        />
      </div>
    </section>
  );
}
