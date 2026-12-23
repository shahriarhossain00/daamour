import Image from "next/image";
import AllProductsLink from "@/components/ui/AllProductsLink";
import { isRemote, mediaUrl, titleLines } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

const journeySteps = [
  {
    step: "01",
    stage: "The Opening",
    title: "The First Impression",
    field: "the_imprssion",
    description:
      "Fresh citrus, aromatic herbs and luminous notes appear first immediate, expressive and full of energy.",
  },
  {
    step: "02",
    stage: "The Heart",
    title: "The Character Emerges",
    field: "the_character",
    description:
      "As the opening settles, florals, spices and textured accords begin to reveal the true personality of the fragrance.",
  },
  {
    step: "03",
    stage: "The Dry Down",
    title: "What Stays With You",
    field: "what_stays",
    description:
      "Woods, amber, musk and warm notes remain closest to the skin, creating the part of the scent that feels most personal.",
  },
];

export default function ScentJourneySection({ data }) {
  const [titleTop, titleBottom] = titleLines(
    data?.title,
    "From first impression\nto lasting memory.",
  );
  const image = mediaUrl(data?.image);

  return (
    <section className="section-x w-full bg-[#FDF6F6] py-10 text-[#202020] md:py-12 lg:py-14">
      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6 lg:gap-8">
        <h2
          data-reveal="left"
          className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]"
        >
          {titleTop}
          {titleBottom && (
            <>
              <br />
              <span className="font-normal italic">{titleBottom}</span>
            </>
          )}
        </h2>
        <p
          data-reveal="right"
          className="text-sm leading-[normal] md:max-w-[320px] lg:max-w-[344px] lg:text-base"
        >
          {data?.description ||
            "A fragrance reveals itself in layers. What begins bright and immediate gradually softens, deepens and becomes uniquely yours."}
        </p>
      </div>

      <div className="mt-6 grid w-full gap-6 md:mt-8 md:grid-cols-[350px_1fr] lg:mt-12 lg:grid-cols-[584px_1fr] lg:gap-6">
        <div className="flex flex-col gap-6">
          <div data-reveal="zoom" className="overflow-hidden rounded-xl">
            {image ? (
              <Image
                src={image}
                alt="A hand spraying perfume on the wrist"
                unoptimized={isRemote(image)}
                width={1168}
                height={810}
                className="hover-zoom aspect-[361/250] w-full object-cover md:aspect-[350/420] lg:aspect-[584/405]"
              />
            ) : (
              <ComingSoon className="aspect-[361/250] w-full md:aspect-[350/420] lg:aspect-[584/405]" />
            )}
          </div>
          <AllProductsLink className="hidden w-fit md:flex lg:hidden" />
        </div>

        <ol className="flex flex-col justify-between lg:justify-center lg:gap-8">
          {journeySteps.map((item, index) => (
            <li
              key={item.step}
              data-reveal="right"
              style={{ "--reveal-delay": index * 150 + "ms" }}
              className="group flex flex-col gap-3 border-b border-black/10 py-4 first:pt-0 last:border-b-0 last:pb-0 lg:gap-3 lg:border-b-0 lg:py-0"
            >
              <div className="flex flex-col gap-1">
                <p className="text-xs leading-[normal] text-[#818181]">
                  {item.step} — {item.stage}
                </p>
                <h3 className="font-(family-name:--font-cormorant) text-xl leading-tight font-medium transition-[translate] duration-300 group-hover:translate-x-1.5 md:text-2xl lg:text-[28px]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-[normal] lg:max-w-[400px] lg:text-base">
                {data?.[item.field] || item.description}
              </p>
            </li>
          ))}
        </ol>

        <AllProductsLink className="flex w-fit md:hidden" />
      </div>
    </section>
  );
}
