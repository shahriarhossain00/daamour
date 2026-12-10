import Image from "next/image";

const MAP_IMAGE = "/images/contact/Map.png";
const PLACE_NAME = "The Beauty Science";
const ADDRESS =
  "Chardike Limited, Floor 11 (Lift 10), 163-164, Sonargaon Road, Hatirpool, Dhaka 1205";

const mapsQuery = encodeURIComponent(`${PLACE_NAME}, ${ADDRESS}`);
const VIEW_ON_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] shrink-0 fill-[#F4B400]">
      <path d="M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55L2.48 9.42l6.58-.96L12 2.5z" />
    </svg>
  );
}

function DirectionsIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current">
      <path d="M21.71 11.29l-9-9a.996.996 0 00-1.41 0l-9 9a.996.996 0 000 1.41l9 9c.39.39 1.02.39 1.41 0l9-9a.996.996 0 000-1.41zM14 14.5V12h-4v3H8v-4c0-.55.45-1 1-1h5V7.5l3.5 3.5-3.5 3.5z" />
    </svg>
  );
}

export default function ContactLocation() {
  return (
    <section className="w-full bg-white px-4 pb-8 md:px-6 md:pb-10 lg:px-[8.33vw] lg:pt-[2.78vw] lg:pb-[2.78vw]">
      <div data-reveal="up" className="relative flex flex-col gap-4 md:gap-6">
        <div className="relative aspect-[8/7] w-full overflow-hidden rounded-2xl md:aspect-[9/5] lg:aspect-auto lg:h-[38.19vw]">
          <Image
            src={MAP_IMAGE}
            alt="Map showing the location of The Beauty Science"
            fill
            sizes="(min-width: 1024px) 84vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl bg-[#fdf6f6] p-4 text-[#202020] lg:absolute lg:top-[2.22vw] lg:left-[2.22vw] lg:grid lg:grid-cols-[19.65vw_auto] lg:items-start lg:gap-x-[3.33vw] lg:bg-white lg:shadow-sm">
          <div className="flex basis-full flex-col gap-2 lg:col-start-1 lg:row-start-1 lg:basis-auto">
            <b className="font-['Manrope',sans-serif] text-base leading-[130%] tracking-[-0.02em] lg:text-[length:clamp(1rem,1.39vw,1.5rem)]">
              {PLACE_NAME}
            </b>
            <p className="font-['Manrope',sans-serif] text-xs leading-5 tracking-[-0.02em] lg:text-[length:clamp(0.75rem,0.97vw,1rem)]">
              {ADDRESS}
            </p>

            <div className="flex flex-wrap items-center gap-2 font-['Manrope',sans-serif]">
              <span className="text-base leading-[26px] font-medium tracking-[-0.02em]">4.8</span>
              <div className="flex items-center gap-1.5" aria-label="Rated 4.8 out of 5">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
              </div>
              <span className="text-xs leading-5 tracking-[-0.02em] lg:text-[length:clamp(0.75rem,0.97vw,1rem)]">
                123456 Reviews
              </span>
            </div>
          </div>

          <a
            href={VIEW_ON_MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-lg border border-[#6f7f3e] px-4 py-2 font-['Manrope',sans-serif] text-sm transition-colors hover:bg-[#6f7f3e] hover:text-white md:text-base lg:col-start-1 lg:row-start-2"
          >
            View On Map
          </a>

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-lift flex items-center gap-1.5 font-['Manrope',sans-serif] text-sm leading-[26px] tracking-[-0.02em] md:text-base lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-[75px] lg:flex-col lg:gap-1 lg:self-start"
          >
            <DirectionsIcon />
            Directions
          </a>
        </div>
      </div>
    </section>
  );
}
