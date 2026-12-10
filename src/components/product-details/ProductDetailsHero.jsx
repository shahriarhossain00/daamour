import Navbar from "@/components/layout/Navbar";
import ProductSlider from "@/components/product-details/ProductSlider";
import ProductGallery from "@/components/product-details/ProductGallery";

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

function CompactInfoCard({ title, description }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-[#FDF6F6] p-4">
      <h2 className="font-(family-name:--font-cormorant) text-2xl leading-none font-medium">
        {title}
      </h2>
      <p className="text-sm leading-[normal]">{description}</p>
    </div>
  );
}

const howToUseTitle = (
  <>
    How to <span className="italic">use?</span>
  </>
);

export default function ProductDetailsHero() {
  return (
    <section className="relative w-full overflow-hidden bg-white text-[#202020] lg:min-h-[924px]">
      <div className="animate-in-down px-4 pt-8 md:px-6 lg:px-14 lg:pt-5">
        <Navbar variant="light" activeHref="/products" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 px-4 pb-12 md:mt-8 md:grid-cols-[352px_352px] md:items-start md:justify-between md:gap-x-4 md:gap-y-4 md:px-6 lg:hidden">
        <div
          style={{ "--anim-delay": "200ms" }}
          className="animate-in-down flex flex-col gap-2 text-center md:col-start-2 md:row-start-1 md:text-left"
        >
          <h1 className="font-(family-name:--font-cormorant) text-4xl leading-none font-medium md:text-[40px]">
            Noir Elixir
          </h1>
          <p className="text-sm leading-[normal]">{description}</p>
        </div>

        <div
          style={{ "--anim-delay": "400ms" }}
          className="animate-in-zoom md:col-start-1 md:row-span-3 md:row-start-1"
        >
          <ProductGallery />
        </div>

        <div
          style={{ "--anim-delay": "600ms" }}
          className="animate-in-up grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 md:col-start-2 md:grid-cols-[186px_1fr] md:border-b md:border-[#202020]/10 md:pb-4"
        >
          <p className="text-sm leading-[normal]">100 ML - Unisex</p>
          <p className="flex items-center gap-1.5 text-xs leading-[normal] md:row-span-2 md:flex-col md:items-start md:gap-2">
            <span>Woody</span>
            <span aria-hidden="true" className="size-1 rounded-full bg-[#D9D9D9] md:hidden" />
            <span>Amber</span>
          </p>
          <p className="text-[32px] leading-tight font-medium">৳2,650.00</p>
        </div>

        <div
          style={{ "--anim-delay": "800ms" }}
          className="animate-in-up flex flex-col gap-4 md:col-start-2"
        >
          <CompactInfoCard title="Benefit's" description={description} />
          <CompactInfoCard title={howToUseTitle} description={description} />
        </div>
      </div>

      <div className="mt-[37px] hidden flex-col items-center gap-2 px-4 text-center lg:flex">
        <h1
          style={{ "--anim-delay": "200ms" }}
          className="animate-in-down font-(family-name:--font-cormorant) text-[56px] leading-none font-medium"
        >
          Noir Elixir
        </h1>

        <p
          style={{ "--anim-delay": "400ms" }}
          className="animate-in-up w-full max-w-[432px] text-base leading-[normal]"
        >
          {description}
        </p>
      </div>

      <div className="relative mt-6 hidden lg:flow-root">
        <div
          style={{ "--anim-delay": "800ms" }}
          className="animate-in-left absolute top-0 right-[calc(50%+306px)] z-10 hidden w-[174px] flex-col gap-2 lg:flex"
        >
          <p className="text-base leading-[22px]">100 ML - Unisex</p>

          <p className="text-[32px] leading-tight font-medium">৳2,650.00</p>
        </div>

        <div
          style={{ "--anim-delay": "800ms" }}
          className="animate-in-right absolute top-0 left-[calc(50%+306px)] z-10 hidden flex-col gap-2 lg:flex"
        >
          <p className="text-base leading-[normal]">Woody</p>
          <p className="text-base leading-[normal]">Amber</p>
        </div>

        <div style={{ "--anim-delay": "500ms" }} className="animate-in-zoom">
          <ProductSlider />
        </div>
      </div>

      <div
        style={{ "--anim-delay": "1100ms" }}
        className="animate-in-up absolute right-[calc(50%+306px)] bottom-[92px] hidden lg:block"
      >
        <ProductInfoCard title="Benefit's" description={description} icon="arrow" />
      </div>

      <div
        style={{ "--anim-delay": "1250ms" }}
        className="animate-in-up absolute bottom-[92px] left-[calc(50%+306px)] hidden lg:block"
      >
        <ProductInfoCard title={howToUseTitle} description={description} icon="question" />
      </div>
    </section>
  );
}
