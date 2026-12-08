import Image from "next/image";

const circles = [
  { label: "Woody", image: "/images/homepage/notes/note-woody.png", left: "16.031vw", top: "50.127vw" },
  { label: "Oriental", image: "/images/homepage/notes/note-oriental.png", left: "7.125vw", top: "80.153vw" },
  { label: "Amber", image: "/images/homepage/notes/note-amber.png", left: "19.593vw", top: "111.705vw" },
];

const lines = [
  { left: "31.552vw", top: "92.366vw", width: "23.664vw", rotate: 0 },
  { left: "39.493vw", top: "68.702vw", width: "15.925vw", rotate: 12.93 },
  { left: "43.2vw", top: "118.575vw", width: "13.601vw", rotate: -17.42 },
];

const chips = ["Sandalwood", "Pink Pepper", "Bergamot", "Musk", "Saffron"];

export default function MobileFragrance() {
  return (
    <section className="relative aspect-[393/753] w-full overflow-hidden text-white">
      <div className="absolute top-[0.398%] left-[-157.761%] h-[114.874%] w-[391.094%]">
        <Image
          src="/images/homepage/mobile/mobile-fragrance-bg.png"
          alt=""
          fill
          sizes="392vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#141521]/20 mix-blend-multiply" />
      </div>

      <div className="absolute top-[8.142vw] left-[5.089vw] flex w-[54.198vw] flex-col gap-[4.071vw]">
        <h2 className="w-[57.252vw] font-(family-name:--font-cormorant) text-[8.142vw] leading-none font-medium">
          A fragrance <span className="font-normal italic">with a presence.</span>
        </h2>

        <p className="text-[3.053vw] leading-[1.5]">
          A refined composition created to represent the character, vision, and creative spirit of
          d’Aamour.
        </p>
      </div>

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
          className="absolute flex size-[24.427vw] items-center justify-center rounded-full bg-white/30 p-[2.036vw]"
          style={{ left: circle.left, top: circle.top }}
        >
          <div className="flex size-full flex-col items-center justify-center rounded-full bg-white">
            <Image
              src={circle.image}
              alt=""
              width={32}
              height={32}
              className="size-[6.361vw] object-contain"
            />
            <span className="text-[3.053vw] leading-[1.5] text-[#202020]">{circle.label}</span>
          </div>
        </div>
      ))}

      <div className="absolute top-[144.275vw] left-1/2 flex w-[76.59vw] -translate-x-1/2 flex-wrap justify-center gap-[1.018vw]">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-white/15 bg-white/5 px-[4.071vw] py-[2.036vw] text-[3.562vw] leading-[normal] font-light whitespace-nowrap backdrop-blur-[4px]"
          >
            {chip}
          </span>
        ))}
      </div>

      <button
        type="button"
        className="absolute top-[173.028vw] left-1/2 flex h-[10.178vw] w-[48.346vw] -translate-x-1/2 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white bg-white text-[3.562vw] leading-[1.35] font-medium tracking-[-0.02em] text-[#202020]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[9vw] -left-[8vw] size-[18.32vw] rounded-full bg-[#0B0D12]/40 blur-[8vw]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[3vw] -bottom-[11vw] size-[18.32vw] rounded-full bg-[#0B0D12]/40 blur-[8vw]"
        />
        <span className="relative z-10">Discover More</span>
      </button>
    </section>
  );
}
