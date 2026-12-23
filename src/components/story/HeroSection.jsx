import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import ExploreCollectionButton from "@/components/ui/ExploreCollectionButton";
import { isRemote, mediaUrl, titleLines } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

export default function HeroSection({ data }) {
  const [titleTop, titleBottom] = titleLines(
    data?.title,
    "Born from emotion.\nCreated for expression.",
  );
  const image = mediaUrl(data?.background_image);
  return (
    <section className="relative flex h-[630px] w-full flex-col overflow-hidden bg-black text-white md:h-[520px] lg:h-svh lg:min-h-[640px]">
      {image ? (
        <Image
          src={image}
          unoptimized={isRemote(image)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-[83%_center] md:object-center"
        />
      ) : (
        <ComingSoon
          dark
          className="absolute inset-0"
          labelClassName="absolute right-[5%] bottom-8"
        />
      )}

      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-black/65 via-black/15 to-black/60 md:from-black/30 md:via-black/10 md:to-transparent lg:hidden"
      />

      <div className="animate-in-down absolute inset-x-0 top-0 z-20 px-4 pt-8 md:px-6 lg:bg-white/5 lg:px-[3.89%] lg:py-4 lg:backdrop-blur-[8px]">
        <Navbar variant="dark" activeHref="/story" />
      </div>

      <div className="relative z-10 flex flex-1 items-end px-4 pb-16 md:items-start md:px-6 md:pt-28 md:pb-0 lg:items-center lg:px-[3.89%] lg:pt-18">
        <div className="flex flex-col items-start gap-6 lg:gap-14">
          <div className="flex flex-col gap-3 lg:gap-6">
            <h1
              style={{ "--anim-delay": "300ms" }}
              className="animate-in-left max-w-[361px] font-(family-name:--font-cormorant) text-[40px] leading-none font-medium md:max-w-[520px] md:text-[40px] lg:max-w-[46.806vw] lg:text-[5.833vw]"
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
              className="animate-in-left max-w-[361px] text-sm leading-5 font-normal antialiased md:max-w-[420px] md:text-sm md:leading-[normal] lg:max-w-[46.806vw] lg:text-base"
            >
              {data?.description ||
                "d’Aamour began with a simple belief: fragrance should feel personal. A scent can hold a memory, reflect a mood, and become part of the way we express ourselves."}
            </p>
          </div>

          <div style={{ "--anim-delay": "800ms" }} className="animate-in-up">
            <ExploreCollectionButton label={data?.button_text || "Explore Collection"} />
          </div>
        </div>
      </div>
    </section>
  );
}
