import Navbar from "@/components/layout/Navbar";
import ProductSlider from "@/components/product-details/ProductSlider";
import ProductGallery from "@/components/product-details/ProductGallery";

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

export default function ProductDetailsHero({ product }) {
  const families = product.familyNames;

  return (
    <section className="relative w-full overflow-hidden bg-white text-[#202020] lg:min-h-[924px]">
      <div className="animate-in-down px-4 pt-8 md:px-6 lg:px-14 lg:pt-5">
        <Navbar variant="light" activeHref="/products" />
      </div>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 px-4 pb-12 md:mt-8 md:grid-cols-[352px_352px] md:items-start md:justify-between md:gap-x-4 md:gap-y-4 md:px-6 lg:hidden">
        <div
          style={{ "--anim-delay": "200ms" }}
          className="animate-in-down flex flex-col gap-2 text-center md:col-start-2 md:row-start-1 md:text-left"
        >
          <h1 className="font-(family-name:--font-cormorant) text-4xl leading-none font-medium md:text-[40px]">
            {product.name}
          </h1>
          <p className="text-sm leading-[normal]">{product.description}</p>
        </div>

        <div
          style={{ "--anim-delay": "400ms" }}
          className="animate-in-zoom min-w-0 md:col-start-1 md:row-span-3 md:row-start-1"
        >
          <ProductGallery images={product.images} name={product.name} />
        </div>

        <div
          style={{ "--anim-delay": "600ms" }}
          className="animate-in-up grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 md:col-start-2 md:grid-cols-[186px_1fr] md:border-b md:border-[#202020]/10 md:pb-4"
        >
          <p className="text-sm leading-[normal]">{product.meta}</p>
          <p className="flex flex-wrap items-center justify-end gap-x-1.5 gap-y-1 text-xs leading-[normal] md:row-span-2 md:flex-col md:flex-nowrap md:items-start md:justify-start md:gap-2">
            {families.map((name, index) => (
              <span key={name} className="flex items-center gap-1.5">
                {index > 0 && (
                  <span aria-hidden="true" className="size-1 rounded-full bg-[#D9D9D9] md:hidden" />
                )}
                {name}
              </span>
            ))}
          </p>
          <p className="text-[32px] leading-tight font-medium">{product.price}</p>
        </div>

        {(product.benefits || product.howToUse) && (
          <div
            style={{ "--anim-delay": "800ms" }}
            className="animate-in-up flex flex-col gap-4 md:col-start-2"
          >
            {product.benefits && (
              <CompactInfoCard title="Benefit's" description={product.benefits} />
            )}
            {product.howToUse && (
              <CompactInfoCard title={howToUseTitle} description={product.howToUse} />
            )}
          </div>
        )}
      </div>

      <div className="mt-[37px] hidden flex-col items-center gap-2 px-4 text-center lg:flex">
        <h1
          style={{ "--anim-delay": "200ms" }}
          className="animate-in-down font-(family-name:--font-cormorant) text-[56px] leading-none font-medium"
        >
          {product.name}
        </h1>

        <p
          style={{ "--anim-delay": "400ms" }}
          className="animate-in-up w-full max-w-[432px] text-base leading-[normal]"
        >
          {product.description}
        </p>
      </div>

      <div className="relative mt-6 hidden lg:flow-root">
        <div
          style={{ "--anim-delay": "800ms" }}
          className="animate-in-left absolute top-0 right-[calc(50%+306px)] z-10 hidden w-[174px] flex-col gap-2 lg:flex"
        >
          <p className="text-base leading-[22px]">{product.meta}</p>

          <p className="text-[32px] leading-tight font-medium">{product.price}</p>
        </div>

        <div
          style={{ "--anim-delay": "800ms" }}
          className="animate-in-right absolute top-0 left-[calc(50%+306px)] z-10 hidden grid-flow-col grid-rows-3 gap-x-6 gap-y-2 lg:grid"
        >
          {families.map((name) => (
            <p key={name} className="text-base leading-[normal]">
              {name}
            </p>
          ))}
        </div>

        <div style={{ "--anim-delay": "500ms" }} className="animate-in-zoom">
          <ProductSlider images={product.images} name={product.name} />
        </div>
      </div>

      {product.benefits && (
        <div
          style={{ "--anim-delay": "1100ms" }}
          className="animate-in-up absolute right-[calc(50%+306px)] bottom-[92px] hidden lg:block"
        >
          <ProductInfoCard title="Benefit's" description={product.benefits} icon="arrow" />
        </div>
      )}

      {product.howToUse && (
        <div
          style={{ "--anim-delay": "1250ms" }}
          className="animate-in-up absolute bottom-[92px] left-[calc(50%+306px)] hidden lg:block"
        >
          <ProductInfoCard title={howToUseTitle} description={product.howToUse} icon="question" />
        </div>
      )}
    </section>
  );
}
