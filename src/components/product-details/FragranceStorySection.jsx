import Image from "next/image";
import { fragranceStory } from "@/data/productDetails";

const pillClass = "rounded-[50px] border border-white/15 bg-white/5";

export default function FragranceStorySection() {
  return (
    <section className="relative flex h-[628px] w-full flex-col overflow-hidden bg-black px-4 pt-10 pb-10 text-white md:h-[520px] md:px-6 md:pt-8 lg:block lg:h-[767px] lg:px-[120px] lg:pt-[237px] lg:pb-0">
      <Image
        src="/images/product-details/fragrance-story.png"
        alt=""
        width={2880}
        height={1534}
        className="absolute inset-0 size-full object-cover object-[65%_center]"
      />

      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/75 via-black/35 to-black/60 lg:hidden"
      />

      <div className="relative flex w-full max-w-[464px] flex-1 flex-col md:max-w-[357px] lg:max-w-[464px]">
        <div data-reveal="left" className="flex flex-col gap-4 md:gap-6 lg:gap-2">
          <h2 className="font-(family-name:--font-cormorant) text-2xl leading-none font-medium md:text-[32px] md:leading-[1.15] lg:text-[40px] lg:leading-none lg:whitespace-nowrap">
            Created to leave <span className="font-light italic">an impression.</span>
          </h2>
          <p className="text-xs leading-[normal] md:text-sm lg:text-base">
            {fragranceStory.description}
          </p>
        </div>

        <ul
          data-reveal="left"
          style={{ "--reveal-delay": "150ms" }}
          className="mt-6 flex w-full max-w-[300px] gap-2 lg:mt-10"
        >
          {fragranceStory.moods.map((mood) => (
            <li
              key={mood}
              className={`flex flex-1 items-center justify-center px-4 py-2 text-sm leading-[normal] ${pillClass}`}
            >
              {mood}
            </li>
          ))}
        </ul>

        <ul
          data-reveal="left"
          style={{ "--reveal-delay": "300ms" }}
          className="mt-auto flex justify-between gap-4 md:justify-start md:gap-6 lg:mt-[143px]"
        >
          {fragranceStory.stats.map((stat) => (
            <li
              key={stat.label}
              className="flex w-[170px] items-center gap-2 rounded-[50px] border border-white/50 bg-white/20 p-2"
            >
              <span aria-hidden="true" className="size-10 shrink-0 rounded-full bg-white" />
              <p className="flex flex-col">
                <span className="text-xl leading-[normal] font-semibold">{stat.value}</span>
                <span className="text-xs leading-[normal] text-[#D9D9D9]">{stat.label}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
