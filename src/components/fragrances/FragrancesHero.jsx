import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import ExploreCollectionButton from "@/components/ui/ExploreCollectionButton";
import { isRemote, mediaUrl, titleLines } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

const scentChips = [
  {
    label: "Woody",
    position: "left-[61.597%] top-[37.215%] max-md:left-[57.8%] max-md:top-[89.5%]",
    delay: "0s",
  },
  {
    label: "Floral",
    position: "left-[79.097%] top-[49.58%] max-md:left-[78.5%] max-md:top-[60.6%]",
    delay: "1s",
  },
  {
    label: "Fresh",
    position: "left-[55.972%] top-[63.745%] max-md:left-[54.7%] max-md:top-[67.8%]",
    delay: "2s",
  },
  {
    label: "Amber",
    position: "left-[79.097%] top-[76.23%] max-md:left-[78.5%] max-md:top-[79%]",
    delay: "3s",
  },
];

const photoBox =
  "absolute top-0 left-1/2 aspect-[1440/833] h-full -translate-x-[71%] md:-translate-x-1/2 lg:top-auto lg:bottom-0 lg:h-auto lg:w-[max(100%,calc(100svh*1.7287))] lg:-translate-x-1/2";

export default function FragrancesHero({ data }) {
  const [titleTop, titleBottom] = titleLines(data?.title, "Discover a scent\nthat feels like you.");
  const image = mediaUrl(data?.background_image);
  const keywords = [data?.keyword_1, data?.keyword_2, data?.keyword_3, data?.keyword_4].filter(
    Boolean,
  );
  const chips = data
    ? keywords.map((label, index) => ({ ...scentChips[index], label }))
    : scentChips;

  return (
    <section className="relative flex h-[630px] w-full flex-col overflow-hidden bg-[#3f5a52] text-white md:h-[520px] lg:h-svh lg:min-h-[640px]">
      {!image && (
        <ComingSoon
          dark
          className="absolute inset-0"
          labelClassName="absolute right-[5%] bottom-8"
        />
      )}
      <div className={photoBox}>
        {image && (
          <Image
            src={image}
            alt=""
            unoptimized={isRemote(image)}
            width={2880}
            height={1666}
            priority
            className="animate-hero-zoom size-full object-cover"
          />
        )}

        <ul aria-label="Scent families">
          {chips.map((chip, index) => (
            <li
              key={chip.label}
              style={{ "--anim-delay": 1000 + index * 150 + "ms" }}
              className={"animate-in-zoom absolute z-10 " + chip.position}
            >
              <span
                style={{ "--float-delay": chip.delay }}
                className="animate-float flex items-center justify-center rounded-[100px] border border-black/20 bg-black/10 px-3 py-1.5 text-sm leading-[normal] backdrop-blur-[4px] lg:min-w-[98px] lg:px-4 lg:py-2 lg:text-xl"
              >
                {chip.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/35 via-black/10 to-transparent lg:hidden"
      />

      <div className="animate-in-down absolute inset-x-0 top-0 z-20 px-4 pt-8 md:px-6 lg:bg-white/5 lg:px-[3.89%] lg:py-4 lg:backdrop-blur-[8px]">
        <div className="lg:hidden">
          <Navbar variant="dark" activeHref="/fragrances" />
        </div>
        <div className="hidden lg:block">
          <Navbar variant="light" whiteLogo activeHref="/fragrances" />
        </div>
      </div>

      <div className="relative z-10 flex flex-1 items-start px-4 pt-[104px] md:px-6 lg:items-center lg:px-[8.333vw] lg:pt-[72px] lg:pb-0">
        <div className="flex max-w-[603px] flex-col items-start gap-6 md:max-w-[360px] lg:max-w-[603px] lg:gap-14">
          <div className="flex flex-col gap-3 lg:gap-6">
            <h1
              style={{ "--anim-delay": "300ms" }}
              className="animate-in-left font-(family-name:--font-cormorant) text-[40px] leading-none font-medium md:text-5xl lg:text-[84px]"
            >
              {titleTop}
              {titleBottom && (
                <>
                  <br />
                  <span className="font-normal italic">{titleBottom}</span>
                </>
              )}
            </h1>
            <p
              style={{ "--anim-delay": "550ms" }}
              className="animate-in-left max-w-[537px] text-sm leading-[normal] lg:text-base"
            >
              {data?.description ||
                "Explore a collection of unisex fragrances shaped by mood, character, and individuality. From luminous freshness to deep, sensual warmth, each scent offers a different way to express your presence."}
            </p>
          </div>

          <div style={{ "--anim-delay": "800ms" }} className="animate-in-up">
            <ExploreCollectionButton />
          </div>
        </div>
      </div>
    </section>
  );
}
