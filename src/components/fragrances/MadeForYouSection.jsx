import ExploreCollectionButton from "@/components/ui/ExploreCollectionButton";

const fallbackTitle = "Not made for him.\nNot made for her.\nMade for you.";
const fallbackText =
  "We believe fragrance should be personal, not defined by labels. Every d’Aamour composition is created to be worn freely chosen by the mood it creates, the character it carries, and the way it makes you feel.";

export default function MadeForYouSection({ data }) {
  const lines = String(data?.title || fallbackTitle)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const italic = lines.length > 1 ? lines.pop() : "";
  const description = data?.description || fallbackText;

  return (
    <section className="section-x w-full bg-[#0B0D12] py-12 text-white md:py-12 lg:py-[54px]">
      <div className="relative grid w-full gap-6 md:grid-cols-2 md:items-center md:gap-6 lg:min-h-[214px] lg:grid-cols-[1fr_569px] lg:items-center lg:gap-0">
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
          {lines.map((line, index) => (
            <span key={index}>
              {line}
              <br />
            </span>
          ))}
          {italic && <span className="font-normal italic">{italic}</span>}
        </h2>

        <div data-reveal="right" className="relative flex flex-col gap-6 lg:gap-8">
          <p className="text-sm leading-[normal] text-white/80 lg:text-base lg:text-white/60">
            {description}
          </p>

          <div className="flex items-center justify-between gap-6">
            <ExploreCollectionButton />

            <svg
              aria-hidden="true"
              width="164"
              height="41"
              viewBox="0 0 164 41"
              fill="none"
              className="group hidden shrink-0 lg:block"
            >
              <g stroke="white" strokeOpacity="0.4" strokeLinecap="round">
                <path
                  d="M1 20.5 H30 M1 20.5 L6 15.5 M1 20.5 L6 25.5"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
                <circle cx="52" cy="20.5" r="20" />
                <circle cx="82" cy="20.5" r="20" />
                <circle cx="112" cy="20.5" r="20" />
                <path
                  d="M134 20.5 H163 M163 20.5 L158 15.5 M163 20.5 L158 25.5"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
