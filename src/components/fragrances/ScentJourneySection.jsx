import Image from "next/image";
import AllProductsLink from "@/components/ui/AllProductsLink";
import { isRemote, mediaUrl, titleLines } from "@/lib/api";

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
  const image = mediaUrl(data?.image) || "/images/fragrances/scent-journey.png";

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
          className="text-sm leading-[normal] md:max-w-[320px] md:text-xs lg:max-w-[344px] lg:text-sm"
        >
          {data?.description ||
            "A fragrance reveals itself in layers. What begins bright and immediate gradually softens, deepens and becomes uniquely yours."}
        </p>
      </div>

      <div className="mt-6 grid w-full gap-6 md:mt-8 md:grid-cols-[350px_1fr] lg:mt-12 lg:grid-cols-[584px_1fr] lg:gap-8">
        <div className="flex flex-col gap-6">
          <Image
            src={image}
            alt="A hand spraying perfume on the wrist"
            unoptimized={isRemote(image)}
            width={1168}
            height={810}
            data-reveal="zoom"
            className="aspect-[361/250] w-full rounded-xl object-cover md:aspect-[350/420] lg:aspect-[584/405]"
          />
          <AllProductsLink className="hidden w-fit md:flex lg:hidden" />
        </div>

        <ol className="flex flex-col justify-between">
          {journeySteps.map((item, index) => (
            <li
              key={item.step}
              data-reveal="right"
              style={{ "--reveal-delay": index * 150 + "ms" }}
              className="flex flex-col gap-4 border-b border-black/10 py-4 first:pt-0 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-col gap-1">
                <p className="text-xs leading-[normal] text-[#818181]">
                  {item.step} — {item.stage}
                </p>
                <h3 className="font-(family-name:--font-cormorant) text-xl leading-tight font-medium md:text-2xl lg:text-[28px]">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs leading-[normal] md:text-sm lg:max-w-[380px]">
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
