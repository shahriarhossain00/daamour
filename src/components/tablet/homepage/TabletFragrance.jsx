import Image from "next/image";

const circles = [
  { label: "Woody", image: "/images/homepage/notes/note-woody.png", left: "37.37vw", top: "16.927vw" },
  { label: "Oriental", image: "/images/homepage/notes/note-oriental.png", left: "29.557vw", top: "37.63vw" },
  { label: "Amber", image: "/images/homepage/notes/note-amber.png", left: "37.37vw", top: "58.333vw" },
];

const lines = [
  { left: "43.099vw", top: "44.531vw", width: "12.109vw", rotate: 0 },
  { left: "48.329vw", top: "30.859vw", width: "7.769vw", rotate: 39.56 },
  { left: "50.069vw", top: "60.872vw", width: "7.285vw", rotate: -28.86 },
];

const chips = ["Bergamot", "Saffron", "Pink Pepper", "Sandalwood", "Musk"];

export default function TabletFragrance() {
  return (
    <section className="relative aspect-[768/600] w-full overflow-hidden text-white">
      <div className="absolute top-[-5.167%] left-[-56.901%] h-[149.167%] w-[206.901%]">
        <Image
          src="/images/homepage/tablet/tablet-fragrance-bg.png"
          alt=""
          fill
          sizes="207vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#141521]/20 mix-blend-multiply" />
      </div>

      <div className="absolute top-[6.25vw] left-[3.125vw] flex w-[28.646vw] flex-col gap-[2.083vw]">
        <h2 className="w-[29.297vw] font-(family-name:--font-cormorant) text-[5.208vw] leading-none font-medium">
          A fragrance <span className="font-normal italic">with a presence.</span>
        </h2>

        <p className="text-[1.563vw] leading-[1.5]">
          A refined composition created to represent the character, vision, and creative spirit of
          d’Aamour.
        </p>
      </div>

      <button
        type="button"
        className="absolute top-[6.25vw] left-[76.953vw] flex cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white bg-white px-[3.125vw] py-[1.563vw] text-[2.083vw] leading-[1.35] font-medium tracking-[-0.02em] whitespace-nowrap text-[#202020]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[4.6vw] -left-[4.1vw] size-[9.375vw] rounded-full bg-[#0B0D12]/40 blur-[4vw]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[1.5vw] -bottom-[5.5vw] size-[9.375vw] rounded-full bg-[#0B0D12]/40 blur-[4vw]"
        />
        <span className="relative z-10">Discover More</span>
      </button>

      {lines.map((line) => (
        <span
          key={line.top}
          aria-hidden="true"
          className="pointer-events-none absolute h-0 border-t border-dashed border-white"
          style={{
            left: line.left,
            top: line.top,
            width: line.width,
            transform: `rotate(${line.rotate}deg)`,
          }}
        />
      ))}

      {circles.map((circle) => (
        <div
          key={circle.label}
          className="absolute flex size-[13.542vw] items-center justify-center rounded-full bg-white/30 p-[1.042vw]"
          style={{ left: circle.left, top: circle.top }}
        >
          <div className="flex size-full flex-col items-center justify-center rounded-full bg-white">
            <Image
              src={circle.image}
              alt=""
              width={40}
              height={40}
              className="size-[4.167vw] object-contain"
            />
            <span className="text-[1.823vw] leading-[1.5] text-[#202020]">{circle.label}</span>
          </div>
        </div>
      ))}

      <div className="absolute top-[51.953vw] left-[3.125vw] flex w-[25.781vw] flex-col gap-[1.563vw]">
        <h3 className="font-(family-name:--font-cormorant) text-[3.125vw] leading-none font-medium">
          Noir Élixir
        </h3>

        <p className="text-[1.563vw] leading-[1.5]">
          A refined composition created to represent the character, vision and creative direction of
          the brand.
        </p>
      </div>

      <div className="absolute top-[51.953vw] left-[66.667vw] flex w-[30.208vw] flex-wrap gap-[0.521vw]">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-white/15 bg-white/5 px-[2.083vw] py-[1.042vw] text-[1.823vw] leading-[normal] font-light whitespace-nowrap backdrop-blur-[4px]"
          >
            {chip}
          </span>
        ))}
      </div>
    </section>
  );
}
