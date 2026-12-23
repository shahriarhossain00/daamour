import Image from "next/image";
import Link from "next/link";
import ComingSoon from "@/components/ui/ComingSoon";
import { capitalize, formatPrice, isRemote, productPictures, toArray } from "@/lib/api";

const notes = [
  {
    title: "Top",
    value: "Bergamot, Pink Pepper",
    mobileAlign: "items-start text-left",
    position: "md:top-0 md:left-[21px] lg:top-[111px] lg:left-[54px]",
  },
  {
    title: "Heart",
    value: "Neroli, Jasmine",
    mobileAlign: "items-center text-center",
    position: "md:top-[114px] md:left-0 lg:top-[225px] lg:left-0",
  },
  {
    title: "Base",
    value: "Cedarwood, Musk",
    mobileAlign: "items-end text-right",
    position: "md:top-[228px] md:left-[34px] lg:top-[339px] lg:left-[54px]",
  },
];

export default function BestSeller({ product, layers = [] }) {
  const name = product?.name ?? "Éloria";
  const description =
    product?.description ??
    "A graceful blend of neroli, bergamot, and cedarwood, created for an elegant scent that lingers beautifully.";
  const price = product ? formatPrice(product.price) : "2,849.00";
  const image = productPictures(product)[0]?.image;
  const href = product ? "/products/" + product.id : "/products";

  const items = notes.map((note) => {
    const layer = layers.find((item) => capitalize(item.layer_type) === note.title);
    const value = toArray(layer?.product_ingredients ?? layer?.notes).join(", ");
    return { ...note, value: value || note.value };
  });

  return (
    <section className="w-full overflow-hidden bg-[#FDF6F6]">
      <div className="relative mx-auto h-[740px] w-full max-w-[1440px] md:h-[447px] lg:h-[496px] lg:max-w-none">
        <div
          data-reveal="left"
          className="absolute top-8 left-1/2 flex w-[361px] -translate-x-1/2 flex-col items-start gap-4 md:top-[calc(50%-16px)] md:left-6 md:w-[226px] md:translate-x-0 md:-translate-y-1/2 md:gap-8 lg:top-[61px] lg:left-[8.333vw] lg:w-[423px] lg:translate-y-0 lg:gap-12"
        >
          <div className="flex w-full flex-col gap-3 md:gap-6">
            <div className="flex w-[318px] flex-col gap-1">
              <p className="text-xs leading-[1.35] text-[#818181] uppercase md:text-sm lg:text-base">
                Signature Collection
              </p>

              <h2 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium text-[#202020] md:text-[40px] lg:text-[56px]">
                Our best <span className="font-normal italic">Seller</span>
              </h2>
            </div>

            <hr className="w-full border-[#202020]/10" />

            <div className="flex flex-col gap-2 lg:w-[402px]">
              <h3 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium text-[#202020] lg:text-[40px]">
                {name}
              </h3>

              <p className="text-sm leading-[normal] text-[#737373] lg:text-base">{description}</p>

              <p className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium text-[#202020] lg:text-[40px]">
                {price}
              </p>
            </div>
          </div>

          <Link
            href={href}
            className="hover-lift group flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[linear-gradient(160deg,#484848_0%,#080808_75%)] px-5 py-2 text-base leading-[1.35] font-medium tracking-[-0.02em] text-white shadow-[0_8px_10px_rgba(107,24,50,0.2)] md:px-6 md:py-3 lg:px-8 lg:py-4 lg:tracking-normal"
          >
            Read More
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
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

        <div
          data-reveal="zoom"
          style={{ "--reveal-delay": "200ms" }}
          className="absolute top-[308px] left-[calc(50%-143.5px)] h-[266px] w-[286px] md:top-[72px] md:right-[23px] md:left-auto md:h-[270px] md:w-[391px] lg:top-0 lg:right-[14vw] lg:bottom-0 lg:left-auto lg:h-auto lg:w-[612px]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="pointer-events-none absolute top-0 left-0 size-[266px] md:top-1 md:left-[105px] lg:top-12 lg:left-[182px] lg:size-100"
          >
            <circle
              cx="200"
              cy="200"
              r="199.5"
              fill="none"
              stroke="#737373"
              strokeWidth="1.5"
              strokeDasharray="12 8"
            />
          </svg>

          {image ? (
            <Image
              src={image}
              alt={name + " perfume bottle"}
              unoptimized={isRemote(image)}
              width={400}
              height={400}
              className="absolute top-0 left-5 size-[266px] cursor-pointer rounded-full object-cover transition-[scale,box-shadow] duration-500 hover:scale-105 hover:shadow-[0_24px_50px_-20px_rgba(32,32,32,0.45)] md:top-1 md:left-[125px] lg:top-12 lg:left-[212px] lg:size-100"
            />
          ) : (
            <ComingSoon className="absolute top-0 left-5 size-[266px] rounded-full md:top-1 md:left-[125px] lg:top-12 lg:left-[212px] lg:size-100" />
          )}

          {items.map((note) => (
            <div
              key={note.title}
              className={
                "absolute hidden flex-col gap-1 md:flex md:w-[110px] lg:w-[146px] " + note.position
              }
            >
              <span className="text-sm leading-[normal] font-medium text-[#202020] lg:text-base">
                {note.title}
              </span>
              <span className="text-xs leading-[normal] text-[#737373] lg:text-sm">
                {note.value}
              </span>
            </div>
          ))}
        </div>

        <div
          data-reveal="up"
          className="absolute top-[591px] left-1/2 flex w-[361px] -translate-x-1/2 items-stretch gap-3 md:hidden"
        >
          {items.map((note, index) => (
            <div key={note.title} className="contents">
              {index > 0 && (
                <span className="w-0 shrink-0 self-stretch border-l border-[#202020]/15" />
              )}
              <div className={"flex min-w-0 flex-1 flex-col gap-1 " + note.mobileAlign}>
                <span className="text-sm leading-[normal] font-medium text-[#202020]">
                  {note.title}
                </span>
                <span className="text-xs leading-[normal] break-words text-[#737373]">
                  {note.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute top-[705px] left-1/2 flex -translate-x-1/2 items-center gap-2.5 md:top-[391px] lg:top-[427px]">
          <span className="size-2 rounded-full border border-[#CCCCCC]" />
          <span className="h-2 w-8 rounded-full bg-[#202020]" />
          <span className="size-2 rounded-full border border-[#CCCCCC]" />
        </div>
      </div>
    </section>
  );
}
