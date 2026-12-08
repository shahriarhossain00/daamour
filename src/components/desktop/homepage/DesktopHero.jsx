import Image from "next/image";
import DesktopNavbar from "@/components/desktop/homepage/DesktopNavbar";

const heroBackground = "url('/images/homepage/hero/hero-background-original.png')";
const capMask = "url('/logos/hero-cap-mask.svg')";
const imageBox =
  "pointer-events-none absolute top-[-10.595%] left-1/2 aspect-[2000/1143] h-[136.071%] -translate-x-[47.7%]";

export default function DesktopHero() {
  return (
    <section className="relative h-svh w-full overflow-hidden bg-[#07080b] text-white">
      <div
        className={`${imageBox} bg-no-repeat`}
        style={{ backgroundImage: heroBackground, backgroundSize: "100% 100%" }}
      />

      <Image
        src="/logos/hero-wordmark-full.svg"
        alt="d'Aamour"
        width={1328}
        height={231}
        loading="eager"
        className="absolute top-[13.452%] left-[3.889%] h-auto w-[92.222%]"
      />

      <div className={imageBox}>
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

      <div className="absolute inset-x-0 top-0 z-10 px-[3.89%] pt-5">
        <DesktopNavbar />
      </div>

      <div className="absolute top-[53.69%] left-[3.89%] inline-flex flex-col items-start gap-5">
        <p className="w-89 text-base leading-[normal] font-normal text-[#B9B9B9]">
          The production process identifies and controls
          <br />
          biological, chemical, and physical
          <br />
          food-safety hazards.
        </p>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="relative flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[50px] border border-white bg-white px-8 py-4 text-base leading-[1.35] font-medium whitespace-nowrap text-[#202020]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 -left-7.75 size-18 rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12_0%,transparent_100%)] blur-[40px]"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-13 size-18 rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12_0%,transparent_100%)] blur-[40px]"
            />

            <span className="relative z-10 translate-y-px">Explore Collection</span>
          </button>

          <button
            type="button"
            className="flex cursor-pointer items-center justify-center gap-2.5 rounded-[50px] border border-white/30 bg-white/10 px-8 py-4 text-base leading-[1.35] font-normal whitespace-nowrap text-white"
          >
            <span className="translate-y-px">About Us</span>
          </button>
        </div>
      </div>

      <div className="absolute top-[47.26%] right-[6.81%] h-62.5 w-67.5">
        <Image
          src="/images/homepage/hero/hero-product-preview.png"
          alt="Perfume product preview"
          width={150}
          height={250}
          className="h-62.5 w-37.5 rounded-[150px] object-cover"
        />

        <div className="absolute top-14.25 left-26 inline-flex h-34 w-41.5 items-center -space-x-2.5">
          <div className="relative z-10 flex size-10 shrink-0 items-center rounded-full bg-white/30 p-1">
            <Image src="/icons/play-icon.svg" alt="" width={32} height={32} />
          </div>

          <div className="flex size-34 shrink-0 items-center justify-center rounded-full bg-white px-4">
            <p className="text-center text-sm leading-[normal] font-normal text-[#202020]">
              Product Details
              <br />
              Wil Go there...
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
