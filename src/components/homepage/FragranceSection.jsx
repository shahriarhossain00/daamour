import Image from "next/image";
import Link from "next/link";
import ComingSoon from "@/components/ui/ComingSoon";
import { isRemote, mediaUrl, titleLines, toArray } from "@/lib/api";

const circles = [
  {
    label: "Woody",
    position:
      "top-[50.127vw] left-[16.031vw] md:top-[16.927vw] md:left-[37.37vw] lg:top-[8.681vw] lg:left-[45.278vw]",
  },
  {
    label: "Oriental",
    position:
      "top-[80.153vw] left-[7.125vw] md:top-[37.63vw] md:left-[29.557vw] lg:top-[19.722vw] lg:left-[41.111vw]",
  },
  {
    label: "Amber",
    position:
      "top-[111.705vw] left-[19.593vw] md:top-[58.333vw] md:left-[37.37vw] lg:top-[30.764vw] lg:left-[45.278vw]",
  },
];

const lines = [
  {
    id: "oriental",
    position:
      "top-[92.366vw] left-[31.552vw] w-[23.664vw] md:top-[44.531vw] md:left-[43.099vw] md:w-[12.109vw] lg:top-[23.403vw] lg:left-[48.333vw] lg:w-[6.458vw]",
  },
  {
    id: "woody",
    position:
      "top-[68.702vw] left-[39.493vw] w-[15.925vw] rotate-[12.93deg] md:top-[30.859vw] md:left-[48.329vw] md:w-[7.769vw] md:rotate-[39.56deg] lg:top-[16.111vw] lg:left-[51.123vw] lg:w-[4.143vw]",
  },
  {
    id: "amber",
    position:
      "top-[118.575vw] left-[43.2vw] w-[13.601vw] rotate-[-17.42deg] md:top-[60.872vw] md:left-[50.069vw] md:w-[7.285vw] md:rotate-[-28.86deg] lg:top-[32.118vw] lg:left-[52.051vw] lg:w-[3.885vw]",
  },
];

const chips = [
  { label: "Bergamot", mobileOrder: "order-3" },
  { label: "Saffron", mobileOrder: "order-5" },
  { label: "Pink Pepper", mobileOrder: "order-2" },
  { label: "Sandalwood", mobileOrder: "order-1" },
  { label: "Musk", mobileOrder: "order-4" },
];

const isExternal = (href) => /^https?:/.test(href);

function toHref(link, productId) {
  if (productId) return "/products/" + productId;
  const value = String(link || "").trim();
  if (!value) return "/products";
  if (/^https?:\/\//.test(value)) {
    const sameSite = /^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.)/.test(value);
    return sameSite ? value.replace(/^https?:\/\/[^/]+/, "") || "/" : value;
  }
  const path = value.replace(/^(localhost|127\.0\.0\.1|192\.168\.[\d.]+)(:\d+)?/, "");
  return path.startsWith("/") ? path : "/" + path;
}

export default function FragranceSection({ data, image }) {
  const product = data?.product_details ?? null;
  const families = toArray(product?.fragrance_families ?? product?.all_fragrance_families);
  const [titleTop, titleBottom] = titleLines(data?.title1, "A fragrance\nwith a presence.");
  const description =
    data?.description1 ||
    "A refined composition created to represent the character, vision, and creative spirit of d’Aamour.";
  const productName = product?.name || "Noir Élixir";
  const productText =
    product?.description ||
    "A refined composition created to represent the character, vision and creative direction of the brand.";
  const ctaTitle = data?.cta_title || "Discover More";
  const productId = product?.id ?? data?.product?.id ?? data?.product;
  const ctaLink = toHref(data?.cta_link, productId);

  const circleItems = circles.map((circle, index) => {
    const family = families[index];
    if (!data) return circle;
    if (!family) return null;
    return {
      ...circle,
      label: family.name,
      image: mediaUrl(family.picture),
    };
  });

  const keywords = [
    ...new Set(families.flatMap((family) => toArray(family.keywords)).filter(Boolean)),
  ].slice(0, 5);
  const chipItems = data
    ? keywords.map((label, index) => ({ label, mobileOrder: chips[index]?.mobileOrder ?? "" }))
    : chips;

  return (
    <section className="relative aspect-[393/753] w-full overflow-hidden text-white md:aspect-[768/600] lg:aspect-[1440/640]">
      {image ? (
        <div className="absolute top-[0.398%] left-[-157.761%] h-[114.874%] w-[391.094%] md:top-[-5.167%] md:left-[-56.901%] md:h-[149.167%] md:w-[206.901%] lg:top-[-5.208%] lg:left-[-5.278%] lg:h-[140.625%] lg:w-[111.02%]">
          <Image
            src={image}
            unoptimized={isRemote(image)}
            loading="eager"
            alt=""
            fill
            sizes="(min-width: 1024px) 112vw, (min-width: 768px) 207vw, 392vw"
            className="object-cover"
          />
        </div>
      ) : (
        <ComingSoon
          dark
          className="absolute inset-0"
          labelClassName="absolute top-[8vw] right-[5vw] md:top-[3vw] md:right-auto md:left-1/2 md:-translate-x-1/2"
        />
      )}

      <div className="absolute inset-0 bg-[#141521]/20 mix-blend-multiply lg:hidden" />

      <div
        data-reveal="left"
        className="absolute top-[8.142vw] left-[5.089vw] flex w-[54.198vw] flex-col gap-[4.071vw] md:top-[6.25vw] md:left-[3.125vw] md:w-[28.646vw] md:gap-[2.083vw] lg:top-[4.444vw] lg:left-[8.333vw] lg:w-[29.236vw] lg:gap-[1.111vw]"
      >
        <h2 className="w-[57.252vw] font-(family-name:--font-cormorant) text-[8.142vw] leading-none font-medium md:w-[29.297vw] md:text-[5.208vw] lg:w-[24.444vw] lg:text-[3.889vw]">
          {titleTop} {titleBottom && <br className="hidden md:block" />}
          {titleBottom && <span className="font-normal italic">{titleBottom}</span>}
        </h2>

        <p className="text-sm leading-[1.5] lg:w-[22.986vw] lg:text-base">{description}</p>
      </div>

      <div
        data-reveal="left"
        style={{ "--reveal-delay": "200ms" }}
        className="absolute hidden md:top-[51.953vw] md:left-[3.125vw] md:flex md:w-[25.781vw] md:flex-col md:gap-[1.563vw] lg:top-[30.486vw] lg:left-[8.333vw] lg:w-[22.986vw] lg:gap-[0.833vw]"
      >
        <h3 className="font-(family-name:--font-cormorant) text-[3.125vw] leading-none font-medium lg:text-[1.667vw]">
          {productName}
        </h3>

        <p className="text-sm leading-[1.5] lg:text-base">{productText}</p>
      </div>

      {lines.map((line, index) =>
        circleItems[index] === null ? null : (
          <span
            key={line.id}
            aria-hidden="true"
            className={
              "pointer-events-none absolute h-0 border-t border-dashed border-white " +
              line.position
            }
          />
        ),
      )}

      {circleItems.map((circle, index) =>
        !circle ? null : (
          <div
            key={circle.label + index}
            data-reveal="zoom"
            style={{ "--reveal-delay": 200 + index * 150 + "ms" }}
            className={
              "absolute flex size-[24.427vw] items-center justify-center rounded-full bg-white/30 p-[2.036vw] md:size-[13.542vw] md:p-[1.042vw] lg:size-[7.222vw] lg:p-[0.556vw] " +
              circle.position
            }
          >
            <div
              style={{ "--float-delay": index * 0.6 + "s" }}
              className="animate-float flex size-full flex-col items-center justify-center rounded-full bg-white"
            >
              {circle.image && (
                <Image
                  src={circle.image}
                  alt=""
                  unoptimized={isRemote(circle.image)}
                  width={40}
                  height={40}
                  className="size-[6.361vw] object-contain md:size-[4.167vw] lg:size-[2.222vw]"
                />
              )}
              <span className="text-[3.053vw] leading-[1.5] text-[#202020] md:text-[1.823vw] lg:text-[0.972vw]">
                {circle.label}
              </span>
            </div>
          </div>
        ),
      )}

      <div
        data-reveal="right"
        style={{ "--reveal-delay": "300ms" }}
        className="absolute top-[144.275vw] left-1/2 flex w-[76.59vw] -translate-x-1/2 flex-wrap justify-center gap-[1.018vw] md:top-[51.953vw] md:left-[66.667vw] md:w-[30.208vw] md:translate-x-0 md:justify-start md:gap-[0.521vw] lg:top-[29.722vw] lg:left-[74.444vw] lg:w-[18.889vw] lg:gap-[0.278vw]"
      >
        {chipItems.map((chip) => (
          <span
            key={chip.label}
            className={
              "hover-chip cursor-default rounded-full border border-white/15 bg-white/5 px-[4.071vw] py-[2.036vw] text-[3.562vw] leading-[normal] font-light whitespace-nowrap backdrop-blur-[4px] md:order-none md:px-[2.083vw] md:py-[1.042vw] md:text-[1.823vw] lg:px-[1.111vw] lg:py-[0.556vw] lg:text-[1.111vw] " +
              chip.mobileOrder
            }
          >
            {chip.label}
          </span>
        ))}
      </div>

      <Link
        href={ctaLink}
        target={isExternal(ctaLink) ? "_blank" : undefined}
        rel={isExternal(ctaLink) ? "noreferrer" : undefined}
        data-reveal="down"
        className="absolute top-[173.028vw] left-1/2 flex h-[10.178vw] w-[48.346vw] -translate-x-1/2 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white bg-white text-[3.562vw] leading-[1.35] font-medium tracking-[-0.02em] whitespace-nowrap transition-[scale,background-color,box-shadow] duration-300 hover:scale-[1.04] hover:bg-[#f3eeee] hover:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] text-[#202020] md:top-[6.25vw] md:left-[76.953vw] md:h-auto md:w-auto md:translate-x-0 md:px-[3.125vw] md:py-[1.563vw] md:text-[2.083vw] lg:top-[4.792vw] lg:left-[81.319vw] lg:px-[2.222vw] lg:py-[1.111vw] lg:text-[1.111vw] lg:tracking-normal"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/2 -left-1/4 aspect-square h-[180%] rounded-full bg-[#0B0D12]/40 blur-xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[10%] -bottom-[110%] aspect-square h-[180%] rounded-full bg-[#0B0D12]/40 blur-xl"
        />
        <span className="relative z-10">{ctaTitle}</span>
      </Link>
    </section>
  );
}
