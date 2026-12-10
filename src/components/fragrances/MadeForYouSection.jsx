import ExploreCollectionButton from "@/components/ui/ExploreCollectionButton";

export default function MadeForYouSection() {
  return (
    <section className="w-full bg-[#0B0D12] px-4 py-12 text-white md:px-6 md:py-12 lg:px-[120px] lg:py-[54px]">
      <div className="relative mx-auto grid w-full max-w-[1200px] gap-6 md:grid-cols-2 md:items-center md:gap-6 lg:min-h-[214px] lg:grid-cols-[1fr_569px] lg:items-center lg:gap-0">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 214"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-0 hidden size-full lg:block"
        >
          <g stroke="white" strokeOpacity="0.2" strokeWidth="1">
            <path d="M0 0.5 H438 M472 0.5 H1200" vectorEffect="non-scaling-stroke" />
            <path d="M0 213.5 H354 M384 213.5 H1200" vectorEffect="non-scaling-stroke" />
            <path d="M472 0.5 L354 213.5" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>

        <h2
          data-reveal="left"
          className="relative font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]"
        >
          Not made for him.
          <br />
          Not made for her.
          <br />
          <span className="font-normal italic">Made for you.</span>
        </h2>

        <div data-reveal="right" className="relative flex flex-col gap-6 lg:gap-8">
          <p className="text-sm leading-[normal] text-white/80 md:text-xs lg:text-base lg:text-white/60">
            We believe fragrance should be personal, not defined by labels. Every d&apos;Aamour
            composition is created to be worn freely chosen by the mood it creates, the character it
            carries, and the way it makes you feel.
          </p>

          <div className="flex items-center justify-between gap-6">
            <ExploreCollectionButton />

            <svg
              aria-hidden="true"
              width="150"
              height="44"
              viewBox="0 0 150 44"
              fill="none"
              className="hidden shrink-0 lg:block"
            >
              <g stroke="white" strokeOpacity="0.4">
                <path d="M1 22 H46 M1 22 L6 17 M1 22 L6 27" strokeLinecap="round" />
                <circle cx="68" cy="22" r="21.5" />
                <circle cx="98" cy="22" r="21.5" />
                <circle cx="128" cy="22" r="21.5" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
