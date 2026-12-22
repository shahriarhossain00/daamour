"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import ExploreCollectionButton from "@/components/ui/ExploreCollectionButton";
import { mediaUrl } from "@/lib/api";

const capMask = "url('/images/homepage/hero-cap-mask.svg')";

const imageBox =
  "pointer-events-none absolute top-[8.917%] left-[-80.153%] h-[91.242%] w-[255.216%] md:top-0 md:left-[-14.04%] md:h-[115.222%] md:w-[136.298%] lg:top-[-10.595%] lg:left-1/2 lg:aspect-[2000/1143] lg:h-[136.071%] lg:w-auto lg:-translate-x-[47.7%]";

export default function HeroSection({ data }) {
  const background = mediaUrl(data?.hero_pic) || "/images/homepage/hero-background.png";
  const heroBackground = "url('" + background + "')";
  const video = mediaUrl(data?.hero_video);
  const videoText = data?.hero_video_description;
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);

  const toggleVideo = () => {
    const player = videoRef.current;
    if (!player) return;
    if (player.paused) {
      player.play();
      setPlaying(true);
    } else {
      player.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="relative aspect-[393/628] w-full overflow-hidden bg-[#07080b] text-white md:aspect-[768/519] lg:aspect-auto lg:h-svh">
      <div
        className={imageBox + " animate-hero-zoom bg-no-repeat"}
        style={{ backgroundImage: heroBackground, backgroundSize: "100% 100%" }}
      />

      <div className="absolute top-[-6.688%] left-1/2 h-[22.293%] w-[157%] -translate-x-1/2 bg-[#010101] blur-[25px] md:hidden" />

      <Image
        src="/images/homepage/hero-wordmark.svg"
        alt="d'Aamour"
        width={1328}
        height={231}
        loading="eager"
        style={{ "--anim-delay": "300ms" }}
        className="animate-in-down absolute top-[16.561%] left-[3.31%] h-auto w-[93.559%] md:top-[20.362%] md:left-[5.741%] md:w-[90.467%] lg:top-[13.452%] lg:left-[3.889%] lg:w-[92.222%]"
      />

      <div className={imageBox + " animate-hero-zoom"}>
        <div
          className="absolute top-[27.297%] left-[40%] h-[18.955%] w-[15.044%] bg-no-repeat"
          style={{
            backgroundImage: heroBackground,
            backgroundSize: "664.701% 527.555%",
            backgroundPosition: "47.083% 33.681%",
            maskImage: capMask,
            WebkitMaskImage: capMask,
            maskSize: "100% 100%",
            WebkitMaskSize: "100% 100%",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
        />
      </div>

      <div className="animate-in-down absolute inset-x-0 top-0 z-10 px-[4.071%] pt-8 md:px-[3.125%] lg:px-[3.89%] lg:pt-5">
        <Navbar variant="dark" activeHref="/" />
      </div>

      <div
        style={{ "--anim-delay": "700ms" }}
        className="animate-in-left absolute top-[79.777%] left-1/2 z-10 flex w-[190px] -translate-x-1/2 flex-col items-start gap-5 md:top-[51.445%] md:left-[5.599%] md:w-auto md:translate-x-0 lg:top-[53.69%] lg:left-[3.89%]"
      >
        <p className="hidden w-[277px] text-sm leading-[normal] font-normal text-white md:block lg:w-89 lg:text-base lg:text-[#B9B9B9]">
          {data?.hero_description ?? (
            <>
              The production process identifies and controls <br className="hidden lg:block" />
              biological, chemical, and physical
              <br />
              food-safety hazards.
            </>
          )}
        </p>

        <div className="flex w-full flex-col gap-2 md:flex-row md:items-center md:gap-4">
          <ExploreCollectionButton className="w-full md:w-auto" />

          <Link
            href="/story"
            className="hover-lift flex h-10 w-full cursor-pointer items-center justify-center rounded-[50px] border border-white/30 bg-white/10 hover:border-white/60 hover:bg-white/20 px-5 text-sm leading-[1.35] font-medium tracking-[-0.02em] whitespace-nowrap text-white md:h-auto md:w-auto md:px-6 md:py-3 md:text-base lg:px-8 lg:py-4 lg:font-normal lg:tracking-normal"
          >
            <span className="translate-y-px">About Us</span>
          </Link>
        </div>
      </div>

      <div
        style={{ "--anim-delay": "1000ms" }}
        className="animate-in-right absolute top-[48.555%] right-[3.063%] hidden h-62.5 w-67.5 origin-top-right scale-[0.624] md:block lg:top-[47.26%] lg:right-[6.81%] lg:scale-100 2xl:scale-[1.25] 2xl:top-[50%]"
      >
        {video ? (
          <video
            ref={videoRef}
            src={video}
            suppressHydrationWarning
            autoPlay
            muted
            loop
            playsInline
            className="h-62.5 w-37.5 rounded-[150px] object-cover"
          />
        ) : (
          <Image
            src="/images/homepage/hero-product-preview.png"
            alt="Perfume product preview"
            width={150}
            height={250}
            className="h-62.5 w-37.5 rounded-[150px] object-cover"
          />
        )}

        <div className="absolute top-14.25 left-26 inline-flex h-34 w-41.5 items-center -space-x-2.5">
          <button
            type="button"
            onClick={toggleVideo}
            aria-label={playing ? "Pause video" : "Play video"}
            className="relative z-10 flex size-10 shrink-0 cursor-pointer items-center rounded-full bg-white/30 p-1"
          >
            {video && playing ? (
              <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" fill="#202020" />
                <rect x="11" y="10" width="3.5" height="12" rx="1" fill="white" />
                <rect x="17.5" y="10" width="3.5" height="12" rx="1" fill="white" />
              </svg>
            ) : (
              <Image src="/icons/play-icon.svg" alt="" width={32} height={32} />
            )}
          </button>

          <div className="flex size-34 shrink-0 items-center justify-center rounded-full bg-white px-4">
            <p className="text-center text-sm leading-[normal] font-normal text-[#202020]">
              {videoText ?? (
                <>
                  Product Details
                  <br />
                  Wil Go there...
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
